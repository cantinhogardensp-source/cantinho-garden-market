import type { ReactNode } from "react";

/** Top band used by the inner pages (Sobre, Produtos, Contato, legal pages). */
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-garden border-b border-gold/30">
      <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-20">
        <p className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both font-script text-2xl text-accent duration-700">
          {eyebrow}
        </p>
        <h1 className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both mt-1 text-4xl font-semibold text-primary delay-100 duration-700 sm:text-5xl">
          {title}
        </h1>
        {children ? (
          <div className="animate-in fade-in slide-in-from-bottom-3 fill-mode-both mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground delay-200 duration-700">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
