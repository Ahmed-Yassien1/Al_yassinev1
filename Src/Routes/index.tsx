import { createFileRoute, Link } from "@tanstack/react-router";
import { SitePage, Section, SITE_URL } from "@/components/SitePage";

const TITLE = "آل ياسين | القرآن الكريم والأذكار ومواقيت الصلاة";
const DESCRIPTION =
  "موقع آل ياسين الإسلامي: استماع وتحميل القرآن الكريم، دليل قراء القرآن وتلاواتهم، الأذكار والرقية الشرعية، مواقيت الصلاة، الزكاة، وخطة حفظ القرآن.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "application-name", content: "آل ياسين" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: "آل ياسين",
              url: `${SITE_URL}/`,
              inLanguage: "ar",
              description: DESCRIPTION,
            },
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#org`,
              name: "آل ياسين",
              url: `${SITE_URL}/`,
              logo: `${SITE_URL}/alyaseen-logo.png`,
              founder: { "@type": "Person", name: "أحمد ياسين" },
            },
            {
              "@type": "WebApplication",
              name: "آل ياسين",
              url: `${SITE_URL}/app.html`,
              applicationCategory: "LifestyleApplication",
              operatingSystem: "Android, iOS, Web",
              inLanguage: "ar",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

const CARDS = [
  {
    to: "/quran" as const,
    title: "القرآن الكريم صوت وتحميل",
    text: "استمع إلى التلاوات المتاحة واختر السورة والقارئ المناسب من مكتبة القرآن.",
  },
  {
    to: "/reciters" as const,
    title: "دليل قراء القرآن الكريم",
    text: "تعرّف على القراء المتاحين وافتح صفحة مستقلة لكل قارئ للوصول إلى تلاواته.",
  },
  {
    to: "/athkar" as const,
    title: "الأذكار والرقية الشرعية",
    text: "أذكار الصباح والمساء والنوم والسفر من حصن المسلم، مكتوبة ومسموعة مع عدّاد لكل ذكر.",
  },
  {
    to: "/prayer-times" as const,
    title: "مواقيت الصلاة والأذان",
    text: "مواقيت دقيقة حسب موقعك مع أذان تلقائي بعدة أصوات وتنبيهات ذكية بالصيام والمواسم.",
  },
  {
    to: "/zakat" as const,
    title: "حاسبة الزكاة",
    text: "احسب زكاة المال والذهب والفضة وعروض التجارة والزروع والأنعام وزكاة الفطر.",
  },
  {
    to: "/hifz" as const,
    title: "حفظ القرآن والتلقين",
    text: "خطة حفظ يومية، تلقين آية آية، تسميع بالصوت مع تصحيح الخطأ، وتقرير متابعة.",
  },
];

function Index() {
  return (
    <SitePage>
      <h1 className="text-3xl font-extrabold text-primary">
        آل ياسين — الموسوعة الإسلامية المتكاملة
      </h1>
      <p className="mt-4 text-lg">
        منصة إسلامية مجانية تجمع كل ما يحتاجه المسلم في مكان واحد: القرآن الكريم بأصوات كبار القراء
        قديماً وحديثاً مع إمكانية التحميل المباشر، الأذكار والرقية الشرعية، مواقيت الصلاة مع الأذان
        التلقائي، حاسبة الزكاة بكل أنواعها، وبرنامج متكامل لحفظ القرآن وتلقينه وتسميعه.
      </p>
      <p className="mt-4">
        <a
          href="/app.html"
          className="inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          ادخل إلى التطبيق الآن
        </a>
      </p>

      <Section title="أقسام الموقع">
        <ul className="grid gap-4 sm:grid-cols-2">
          {CARDS.map((c) => (
            <li key={c.to} className="rounded-lg border border-border bg-card p-4">
              <h3 className="mb-1 font-bold">
                <Link to={c.to} className="text-primary hover:underline">
                  {c.title}
                </Link>
              </h3>
              <p className="text-sm text-muted-foreground">{c.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="لماذا آل ياسين؟">
        <ul className="list-disc space-y-2 pr-5">
          <li>مجاني بالكامل وبدون إعلانات، ويعمل بدون إنترنت بعد التحميل الأول.</li>
          <li>تحميل مباشر للتلاوات والأذكار باسم وشعار آل ياسين.</li>
          <li>يعمل كتطبيق على الهاتف (PWA) بعد التثبيت من المتصفح.</li>
          <li>مساعد ذكي يجيب عن أسئلتك في العبادات والسيرة والتفسير.</li>
        </ul>
      </Section>
    </SitePage>
  );
}
