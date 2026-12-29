import { createFileRoute, Link } from "@tanstack/react-router";
import { SitePage, Section, meta, breadcrumbJsonLd, SITE_URL } from "@/components/SitePage";
import { RECITER_CATALOG } from "@/lib/reciter-catalog";

const TITLE = "قراء القرآن الكريم وتلاواتهم | دليل قراء آل ياسين";
const DESCRIPTION =
  "تصفّح دليل قراء القرآن الكريم في آل ياسين، تعرّف على التلاوات المتاحة لكل قارئ، وانتقل إلى صفحة مستقلة للاستماع إلى السور داخل التطبيق.";

export const Route = createFileRoute("/reciters/")({
  head: () => {
    const routeMeta = meta({ title: TITLE, description: DESCRIPTION, path: "/reciters" });
    return {
      ...routeMeta,
      meta: [...routeMeta.meta, { property: "og:type", content: "website" }],
      scripts: [
        breadcrumbJsonLd("القراء", "/reciters"),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: TITLE,
            itemListElement: RECITER_CATALOG.map((reciter, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: reciter.name,
              url: `${SITE_URL}/reciters/${reciter.slug}`,
            })),
          }),
        },
      ],
    };
  },
  component: RecitersPage,
});

function RecitersPage() {
  return (
    <SitePage>
      <h1 className="text-3xl font-extrabold text-primary">قراء القرآن الكريم وتلاواتهم</h1>
      <p className="mt-4">
        يجمع هذا الدليل صفحات القراء المتاحة في مكتبة آل ياسين. افتح صفحة القارئ لمعرفة نوع التلاوات
        المتاحة، ثم انتقل إلى قسم القرآن لاختيار السورة والاستماع.
      </p>

      <Section title="اختر القارئ">
        <ul className="grid gap-3 sm:grid-cols-2">
          {RECITER_CATALOG.map((reciter) => (
            <li key={reciter.id} className="rounded-md border border-border bg-card p-4">
              <h2 className="font-bold">
                <Link
                  to="/reciters/$slug"
                  params={{ slug: reciter.slug }}
                  className="text-primary hover:underline"
                >
                  {reciter.name}
                </Link>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{reciter.focus}</p>
            </li>
          ))}
        </ul>
      </Section>

      <p className="mt-8">
        <a
          href="/app.html#quran"
          className="inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          استمع إلى القرآن في التطبيق
        </a>
      </p>
    </SitePage>
  );
}