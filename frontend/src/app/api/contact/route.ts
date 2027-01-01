import { isIP } from "node:net";
import { NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/contact";
import { sendContactLead } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";
import { isAllowedRequestOrigin } from "@/lib/request-origin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200, headers?: Record<string, string>) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

const maxBodyBytes = 25_000;

function getClientIp(request: Request) {
  const ip = request.headers.get("x-vercel-forwarded-for")?.trim();
  return process.env.VERCEL === "1" && ip && isIP(ip) ? ip : "local";
}

async function readJsonBody(body: ReadableStream<Uint8Array> | null) {
  if (!body) throw new Error("Missing request body");

  const reader = body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let json = "";

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return { tooLarge: false, value: JSON.parse(json + decoder.decode()) } as const;

      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        void reader.cancel().catch(() => undefined);
        return { tooLarge: true } as const;
      }
      json += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (process.env.CONTACT_API_ENABLED !== "true") {
    return json({ message: "Ressource introuvable." }, 404);
  }

  if (!isAllowedRequestOrigin(request)) {
    return json({ message: "Origine de la demande refusée." }, 403);
  }

  const contentType = request.headers.get("content-type") || "";
  if (contentType.split(";", 1)[0].trim().toLowerCase() !== "application/json") {
    return json({ message: "Format de requête non pris en charge." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > maxBodyBytes) {
    return json({ message: "La demande est trop volumineuse." }, 413);
  }

  const limit = checkRateLimit(getClientIp(request));
  if (!limit.allowed) {
    return json(
      { message: "Trop de demandes ont été envoyées. Réessayez dans quelques minutes." },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  let body: unknown;
  try {
    const parsed = await readJsonBody(request.body);
    if (parsed.tooLarge) return json({ message: "La demande est trop volumineuse." }, 413);
    body = parsed.value;
  } catch {
    return json({ message: "Le formulaire transmis est invalide." }, 400);
  }

  const result = validateContactPayload(body);
  if (!result.valid) {
    return json({ message: "Certains champs nécessitent votre attention.", errors: result.errors }, 422);
  }

  // Honeypot: return a neutral success response without sending anything.
  if (result.data.website) {
    return json({ message: "Votre demande a bien été reçue." });
  }

  // A real visitor cannot complete this form in under three seconds.
  if (!Number.isFinite(result.data.startedAt) || result.data.startedAt <= 0 || Date.now() - result.data.startedAt < 3_000) {
    return json({ message: "La demande a été envoyée trop rapidement." }, 400);
  }

  try {
    const delivery = await sendContactLead(result.data);
    return json({ message: "Votre demande a bien été envoyée.", id: delivery.id });
  } catch {
    console.error("[KORIX contact] delivery failed");
    return json({ message: "L’envoi n’a pas abouti. Réessayez dans quelques instants." }, 503);
  }
}
