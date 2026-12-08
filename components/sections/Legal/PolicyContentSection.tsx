import { useId } from "react";
import type { LegalVariant, LegalTerm } from "@/type/section";
import { Reveal } from "../Home/HomeMotion";

export default function PolicyContentSection({
  policyData,
  terms,
  introText,
}: {
  policyData: LegalVariant;
  terms: LegalTerm[];
  introText?: string;
}) {
  const id = useId();

  return (
    <div className="policy-layout">
      {!policyData.content && terms.length > 0 && (
        <nav
          className="policy-nav border border-border bg-bg-alt p-4 lg:p-5"
          aria-label={policyData.contentsLabel}
        >
          <ul className="grid gap-2">
            {terms.map((term, index) => (
              <li key={term.title}>
                <a
                  href={`#${id}-${index}`}
                  className="button-motion block border border-border px-3 py-2 text-xs font-bold hover:border-accent hover:text-accent"
                >
                  {term.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <article
        className={`policy-copy min-w-0 border border-border bg-surface p-5 sm:p-8 lg:p-12 ${policyData.content || !terms.length ? "lg:col-span-2" : ""}`}
      >
        {introText && (
          <p className="mb-6 border-l-2 border-accent bg-bg-alt p-4 leading-relaxed text-text-light">
            {introText}
          </p>
        )}
        {policyData.content ? (
          <div dangerouslySetInnerHTML={{ __html: policyData.content }} />
        ) : (
          <div className="divide-y divide-border">
            {terms.map((term, index) => (
              <Reveal key={term.title} className="py-5 first:pt-0 last:pb-0">
                <section id={`${id}-${index}`} className="scroll-mt-36">
                  <h2 className="mb-2 !text-xl sm:!text-2xl">{term.title}</h2>
                  <p className="max-w-prose text-sm leading-relaxed text-text-light">
                    {term.desc}
                  </p>
                </section>
              </Reveal>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
