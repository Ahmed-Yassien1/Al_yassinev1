import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SitePage, Section, SITE_URL } from "@/components/SitePage";
import { RECITER_BY_SLUG } from "@/lib/reciter-catalog";

export const Route = createFileRoute("/reciters/$slug")({
  loader: ({ params }) => {
    const reciter = RECITER_BY_SLUG.get(params.slug);
    if (!reciter) throw notFound();
    return reciter;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "صفحة القارئ غير متاحة | آل ياسين" },
          { name: "robots", content: "noindex,follow" },
        ],
      };
    }

    const title = `القرآن الكريم بصوت ${loaderData.name} | آل ياسين`;
    const description = `${loaderData.focus} اختر السورة من مكتبة القرآن واستمع إلى التسجيلات المتاحة داخل تطبيق آل ياسين.`;
    const url = `${SITE_URL}/reciters/${loaderData.slug}`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "profile" },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "القراء", item: `${SITE_URL}/reciters` },
              { "@type": "ListItem", position: 3, name: loaderData.name, item: url },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            name: title,
            url,
            inLanguage: "ar",
            mainEntity: {
              "@type": "Person",
              name: loaderData.name,
              description: loaderData.focus,
              url,
            },
          }),
        },
      ],
    };
  },
  component: ReciterPage,
});

function ReciterPage() {
  const reciter = Route.useLoaderData();

  return (
    <SitePage>
      <nav aria-label="مسار الصفحة" className="mb-4 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-primary hover:underline">الرئيسية</Link>
        <span aria-hidden="true"> / </span>
        <Link to="/reciters" className="hover:text-primary hover:underline">القراء</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{reciter.name}</span>
      </nav>

      <h1 className="text-3xl font-extrabold text-primary">القرآن الكريم بصوت {reciter.name}</h1>
      <p className="mt-4">{reciter.focus}</p>

      <Section title="الاستماع إلى تلاوات القارئ">
        <p>
          افتح مكتبة القرآن في التطبيق، وابحث عن اسم القارئ، ثم اختر السورة التي تريد الاستماع إليها.
          قد يختلف توفر التسجيلات من سورة إلى أخرى بحسب مصدر الصوت.
        </p>
        <a
          href="/app.html#quran"
          className="inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          استمع إلى تلاوات {reciter.name}
        </a>
      </Section>

      <Section title="قرّاء آخرون">
        <p>
          تصفّح <Link to="/reciters" className="text-primary hover:underline">دليل قراء القرآن الكريم</Link>
          للوصول إلى صفحات القراء الآخرين والتسجيلات المتاحة في مكتبة آل ياسين.
        </p>
      </Section>
    </SitePage>
  );
}