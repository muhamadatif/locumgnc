import type { ReactNode } from "react";

type PageHeroProps = {
  kicker: string;
  title: string;
  intro: string;
  children?: ReactNode;
};

export function PageHero({ kicker, title, intro, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="section-kicker">{kicker}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
        {children}
      </div>
    </section>
  );
}
