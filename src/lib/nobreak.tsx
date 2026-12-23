import { Children, type ReactNode } from "react";

// Empêche la coupure au trait d'union (Clash et General Sans n'ont pas de glyphe U+2011).
export function nobreak(node: ReactNode): ReactNode {
  return Children.map(node, (child) =>
    typeof child === "string"
      ? child.split(/(e-commerce|mono-produit|single-product)/i).map((part, i) =>
          i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part
        )
      : child
  );
}
