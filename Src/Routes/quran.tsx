import { createFileRoute, Link } from "@tanstack/react-router";
import { SitePage, Section, meta, faqJsonLd, breadcrumbJsonLd } from "@/components/SitePage";
import { RECITER_CATALOG } from "@/lib/reciter-catalog";

const TITLE = "استماع وتحميل القرآن الكريم بصوت كبار القراء | آل ياسين";
const DESCRIPTION =
  "استمع إلى القرآن الكريم كاملاً بصوت كبار القراء وحمّل السور مباشرة بجودة عالية، مع المصحف المرتل والمجود وتلاوات القراء المصريين المعاصرين.";

export const Route = createFileRoute("/quran")({
  head: () => ({
    ...meta({ title: TITLE, description: DESCRIPTION, path: "/quran" }),
    scripts: [
      breadcrumbJsonLd("القرآن الكريم", "/quran"),
      faqJsonLd([
        {
          q: "كيف أحمّل سورة من القرآن الكريم؟",
          a: "افتح قسم القرآن الكريم في تطبيق آل ياسين، اختر القارئ ثم اضغط زر التحميل بجوار السورة ليتم حفظ الملف الصوتي على جهازك مباشرة.",
        },
        {
          q: "هل يمكن سماع القرآن بدون إنترنت؟",
          a: "نعم، بعد تحميل السور تعمل في وضع عدم الاتصال، كما يعمل التطبيق نفسه بدون إنترنت بعد أول فتح له.",
        },
        {
          q: "ما الفرق بين المصحف المرتل والمجود؟",
          a: "المرتل تلاوة متأنية بأحكام التجويد على وتيرة واحدة تناسب الحفظ والمتابعة، أما المجود فتلاوة بمقامات وتنويع صوتي أوسع تناسب الاستماع والتدبر.",
        },
      ]),
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SitePage>
      <h1 className="text-3xl font-extrabold text-primary">القرآن الكريم: استماع وتحميل بصوت كبار القراء</h1>
      <p className="mt-4">
        يوفر آل ياسين مكتبة صوتية واسعة للقرآن الكريم كاملاً من مصادر مفتوحة، تضم كبار القراء
        القدامى وأصوات القراء المعاصرين، مع إمكانية الاستماع المباشر أو تحميل السورة إلى جهازك
        للاستماع بدون إنترنت.
      </p>

      <Section title="ماذا تجد في قسم القرآن؟">
        <ul className="list-disc space-y-2 pr-5">
          <li>المصحف كاملاً بالنص العثماني مع التنقل بين السور والآيات.</li>
          <li>تلاوات مرتلة ومجودة لعدد كبير من القراء من مصادر مفتوحة.</li>
          <li>تحميل مباشر لأي سورة باسم وشعار آل ياسين.</li>
          <li>مشغل صوتي بالتقديم والتأخير وتكرار الآية والمؤقت الليلي.</li>
        </ul>
      </Section>

      <Section title="أشهر القراء المتاحين">
        <p>تصفّح صفحات القراء المتاحة في مكتبة آل ياسين، ثم افتح القارئ واختر السورة التي تريد سماعها.</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {RECITER_CATALOG.map((reciter) => (
            <li key={reciter.id}>
              <Link
                to="/reciters/$slug"
                params={{ slug: reciter.slug }}
                className="text-primary hover:underline"
              >
                القرآن الكريم بصوت {reciter.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/reciters" className="inline-block text-primary hover:underline">
          عرض دليل قراء القرآن كاملاً
        </Link>
      </Section>

      <Section title="نصائح للاستماع النافع">
        <ul className="list-disc space-y-2 pr-5">
          <li>اربط الاستماع بالمتابعة في المصحف لتثبيت الحفظ.</li>
          <li>كرر الآية أكثر من مرة قبل الانتقال إذا كنت في مرحلة الحفظ — راجع <Link to="/hifz" className="text-primary hover:underline">دليل حفظ القرآن</Link>.</li>
          <li>خصص ورداً يومياً ثابتاً ولو كان قصيراً، فالمداومة أهم من الكثرة.</li>
        </ul>
      </Section>

      <p className="mt-8">
        <a href="/app.html#quran" className="inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground">
          افتح قسم القرآن الكريم
        </a>
      </p>
    </SitePage>
  );
}
