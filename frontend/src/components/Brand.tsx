import Image from "next/image";
import Link from "next/link";

type BrandVariant = "header" | "menu" | "footer";

export function Brand({ variant = "header" }: { variant?: BrandVariant }) {
  return (
    <Link className={`brand brand--${variant}`} href="/" aria-label="Retour à l’accueil KORIX">
      <Image
        className="brand-logo"
        src="/assets/brand/korix-wordmark-contours-lisses.webp"
        alt="Logo KORIX"
        width={2262}
        height={618}
        priority={variant === "header"}
        unoptimized
      />
    </Link>
  );
}
