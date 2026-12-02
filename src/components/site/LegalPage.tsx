import type { ReactNode } from "react";

import { PageIntro } from "./PageIntro";

export type LegalSection = { title: string; body: ReactNode };

export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageIntro eyebrow="Informações" title={title}>
        <p>{intro}</p>
      </PageIntro>
      <article className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6 sm:py-20">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-semibold text-primary">{section.title}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
              {section.body}
            </div>
          </section>
        ))}
      </article>
    </>
  );
}
