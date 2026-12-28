"use client";

import { useRef, useState } from "react";
import s from "./Basket.module.css";

type Line = { label: string; price: number; qty: number };
export function useBasket() {
  const [lines, setLines] = useState<Line[]>([]);
  const [stage, setStage] = useState<"cart" | "order" | "done">("cart");
  const modal = useRef<HTMLDialogElement>(null);
  const total = lines.reduce((n, item) => n + item.price * item.qty, 0);
  function open() {
    setStage("cart");
    modal.current?.showModal();
  }
  function change(label: string, delta: number) {
    setLines(items => items.map(item => item.label === label ? { ...item, qty: item.qty + delta } : item).filter(item => item.qty > 0));
  }
  function add(label: string, price: number) {
    if (lines.some(item => item.label === label)) change(label, 1);
    else setLines(items => [...items, { label, price, qty: 1 }]);
    open();
  }
  const panel = <dialog className={s.panel} aria-label="Panier" ref={modal}>
    <button className={s.close} onClick={() => modal.current?.close()}>Fermer ×</button>
    <h2>{stage === "cart" ? "Votre panier" : stage === "order" ? "Récapitulatif" : "Commande simulée"}</h2>
    <p>Aucune expédition et aucun paiement réel.</p>
    {stage === "done" ? <p role="status">Simulation terminée. Aucun achat enregistré.</p> : lines.length === 0 ? <p>Votre panier est vide.</p> : <>
      {lines.map(item => <div key={item.label} className={s.line}>
        <strong>{item.label}</strong><span className={s.lineAmount}>{item.qty} × {item.price} €</span>
        {stage === "cart" && <div className={s.lineActions}>
          <button onClick={() => change(item.label, -1)} aria-label={"Retirer une unité de "+item.label}>−</button>
          <button onClick={() => change(item.label, 1)} aria-label={"Ajouter une unité de "+item.label}>+</button>
        </div>}
      </div>)}
      <p className={s.total} aria-live="polite">Total · {total} €</p>
      {stage === "cart" ? <button className={s.pay} onClick={() => setStage("order")}>Passer commande</button> : <>
        <label>Livraison fictive<select><option>Point relais · offert</option><option>À domicile · offert</option></select></label>
        <button className={s.pay} onClick={() => {setStage("done"); setLines([]);}}>Confirmer la simulation</button>
        <button onClick={() => setStage("cart")}>Modifier le panier</button>
      </>}
    </>}
  </dialog>;
  return { add, open, panel, count: lines.reduce((n, item) => n + item.qty, 0) };
}
