import Link from "next/link";
import type { ReactNode } from "react";

type CtaBandProps = {
  title: string;
  actions: ReactNode;
};

export function CtaBand({ title, actions }: CtaBandProps) {
  return (
    <div className="cta-section">
      <div className="container">
        <div className="cta-box">
          <h2>{title}</h2>
          <div className="cta-actions">{actions}</div>
        </div>
      </div>
    </div>
  );
}

export function CtaLink({
  href,
  variant = "outline",
  children,
}: {
  href: string;
  variant?: "red" | "outline" | "blue";
  children: ReactNode;
}) {
  return (
    <Link className={`btn btn-${variant}`} href={href}>
      {children}
    </Link>
  );
}
