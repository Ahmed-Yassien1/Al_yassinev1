import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const SITE_URL = (import.meta.env.VITE_SITE_URL || "").replace(/\/$/, "");

const NAV = [
  { to: "/", label: "الرئيسية" },
  { to: "/quran", label: "القرآن الكريم" },
  { to: "/reciters", label: "القراء" },
  { to: "/athkar", label: "الأذكار" },
  { to: "/prayer-times", label: "مواقيت الصلاة" },
  { to: "/zakat", label: "الزكاة" },
  { to: "/hifz", label: "حفظ القرآن" },
] as const;

export function SitePage({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="flex items-center gap-2 font-bold text-primary">
              <img src="/alyaseen-logo-192.png" alt="شعار آل ياسين" className="size-9 rounded-full" width={36} height={36} />
              <span>آل ياسين</span>
            </Link>
            <a
              href="/app.html"
              className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              افتح التطبيق
            </a>
          </div>
          <nav aria-label="التنقل الرئيسي" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-muted-foreground hover:text-primary"
                activeProps={{ className: "text-primary font-semibold" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 leading-8">{children}</main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-4xl px-4 py-8 text-sm text-muted-foreground">
          <h2 className="mb-2 text-base font-semibold text-foreground">من نحن</h2>
          <p className="mb-4">
            آل ياسين موقع وتطبيق إسلامي شامل يجمع القرآن الكريم بأصوات كبار القراء، والأذكار والرقية الشرعية،
            ومواقيت الصلاة والأذان التلقائي، وحاسبة الزكاة، وبرنامج الحفظ والتلقين — بمصادر مفتوحة ومجاناً.
          </p>
          <p>تم التطوير بواسطة أحمد ياسين</p>
        </div>
      </footer>
    </div>
  );
}

export function meta(opts: {
  title: string;
  description: string;
  path: string;
}) {
  const url = `${SITE_URL}${opts.path}`;
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:url", content: url },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: items.map((i) => ({
        "@type": "Question",
        name: i.q,
        acceptedAnswer: { "@type": "Answer", text: i.a },
      })),
    }),
  };
}

export function breadcrumbJsonLd(name: string, path: string) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
      ],
    }),
  };
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-bold text-primary">{title}</h2>
      <div className="space-y-3 text-foreground/90">{children}</div>
    </section>
  );
}
