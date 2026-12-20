"use client";;
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const defaultProps = {
  heading: "Privacy Policy",
  updated: "November 18, 2026",
  intro:
    "This policy explains what personal data we collect when you use our product and website, why we collect it, and the choices you have. We keep it as short as we can.",
  contactEmail: "privacy@example.com",
  sections: [
    {
      id: "information-we-collect",
      title: "Information we collect",
      paragraphs: [
        "We collect the information you give us when you create an account, such as your name, email address and password, and the content you add to your workspace.",
        "We also collect some information automatically when you use the product:",
      ],
      list: [
        "Device and browser details, such as operating system and language",
        "Log data, such as IP address, pages visited and the time of each request",
        "Usage events, such as which features you open, used to improve the product",
      ],
    },
    {
      id: "how-we-use-information",
      title: "How we use information",
      paragraphs: [
        "We use your information to run and secure your account, provide support, send service messages such as receipts and security alerts, and understand how the product is used so we can improve it.",
        "We only send product news or marketing emails if you have opted in, and every one includes a link to unsubscribe.",
      ],
    },
    {
      id: "sharing",
      title: "Sharing and subprocessors",
      paragraphs: [
        "We do not sell your personal data. We share it only with service providers who help us run the product, such as hosting, payments and email delivery, and only as much as they need to do that work.",
        "Each provider is bound by a data processing agreement. We keep an up-to-date list of subprocessors and give notice before adding a new one.",
      ],
    },
    {
      id: "retention",
      title: "Data retention",
      paragraphs: [
        "We keep your account data for as long as your account is open. When you delete your account, we remove your workspace content within 30 days and remove backups within 90 days.",
        "We may keep billing records for longer where the law requires it.",
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      paragraphs: [
        "Depending on where you live, you may have the right to access, correct, export or delete your personal data, and to object to or restrict certain processing.",
        "You can do most of this from your account settings. For anything else, email us and we will reply within 30 days.",
      ],
    },
    {
      id: "security",
      title: "Security",
      paragraphs: [
        "Data is encrypted in transit and at rest. Access to production systems is limited to a small group of staff, protected by single sign-on and two-factor authentication, and logged.",
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      paragraphs: [
        "If we make a material change, we will email account owners and post a notice in the product at least 14 days before it takes effect. The date at the top of this page shows when it was last updated.",
      ],
    },
  ],
};

const Legal1 = (props) => {
  const { heading, updated, intro, contactEmail, sections, className, navigationLabel = "On this page" } = {
    ...defaultProps,
    ...props,
  };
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
              Last updated {updated}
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

export { Legal1 };
