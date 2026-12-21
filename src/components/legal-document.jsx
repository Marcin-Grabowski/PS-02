"use client";;
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const LegalDocument = ({ heading, updated, intro, contactEmail, sections, className, navigationLabel = "Spis treści" }) => {
  const [activeId, setActiveId] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    sections.forEach((section) => {
      const node = document.getElementById(section.id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <section className={cn("py-24 md:py-32", className)}>
      <div className="container mx-auto">
        <div className="mx-auto max-w-5xl">
          <header className="border-b pb-10">
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              {heading}
            </h1>
            {updated && <p className="mt-4 text-sm text-muted-foreground">
              Ostatnia aktualizacja: {updated}
            </p>}
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
              {intro}
            </p>
          </header>

          <div className="mt-12 grid gap-12 md:grid-cols-[13rem_1fr] lg:gap-16">
            <nav aria-label={navigationLabel} className="hidden md:block">
              <div className="sticky top-24">
                <p className="mb-3 text-sm font-medium">{navigationLabel}</p>
                <ul className="flex flex-col border-l">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={cn(
                          "-ml-px block border-l py-1.5 pl-4 text-sm transition-colors",
                          activeId === section.id
                            ? "border-foreground text-foreground"
                            : "border-transparent text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="flex max-w-[60ch] flex-col gap-12">
              {sections.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24"
                >
                  <h2 className="text-xl font-semibold tracking-tight">
                    {section.title}
                  </h2>
                  <div className="mt-4 flex flex-col gap-4 leading-7 text-muted-foreground">
                    {section.paragraphs.map((paragraph, index) => (
                      <p key={section.id + index}>{paragraph}</p>
                    ))}
                    {section.list && (
                      <ul className="ml-5 flex list-disc flex-col gap-2">
                        {section.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}

              {contactEmail && <div className="rounded-lg border bg-muted/50 p-6">
                <h2 className="font-semibold">Questions about privacy?</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Email{" "}
                  <a
                    href={`mailto:${contactEmail}`}
                    className="font-medium text-foreground underline underline-offset-4"
                  >
                    {contactEmail}
                  </a>{" "}
                  and a member of our team will get back to you.
                </p>
              </div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { LegalDocument };
