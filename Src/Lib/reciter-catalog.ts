export const RECITER_CATALOG = [
  {
    id: 2,
    slug: "abdul-basit-abdulsamad",
    name: "عبد الباسط عبد الصمد",
    focus: "تلاوات مرتلة للقرآن الكريم بصوت عبد الباسط عبد الصمد.",
  },
  {
    id: 1,
    slug: "abdul-basit-mujawwad",
    name: "عبد الباسط عبد الصمد — مجوّد",
    focus: "تلاوات مجوّدة لعبد الباسط عبد الصمد، مع صفحة مستقلة لهذا اللون من التسجيلات.",
  },
  {
    id: 6,
    slug: "mahmoud-khalil-al-husary",
    name: "محمود خليل الحصري",
    focus: "تلاوات محمود خليل الحصري للاستماع ومتابعة آيات القرآن الكريم.",
  },
  {
    id: 12,
    slug: "mahmoud-khalil-al-husary-muallim",
    name: "محمود خليل الحصري — المصحف المعلم",
    focus: "المصحف المعلم بصوت محمود خليل الحصري لمتابعة الآيات والترديد معها.",
  },
  {
    id: 9,
    slug: "muhammad-siddiq-al-minshawi",
    name: "محمد صديق المنشاوي",
    focus: "تلاوات القرآن الكريم بصوت محمد صديق المنشاوي، مع اختيار السورة من داخل التطبيق.",
  },
  {
    id: 168,
    slug: "muhammad-siddiq-al-minshawi-repeat",
    name: "محمد صديق المنشاوي — ترديد للأطفال",
    focus: "تسجيلات الترديد للأطفال بصوت محمد صديق المنشاوي لمتابعة الآيات والتكرار معها.",
  },
  {
    id: 7,
    slug: "mishary-rashid-alafasy",
    name: "مشاري راشد العفاسي",
    focus: "تلاوات مشاري راشد العفاسي المتاحة للاستماع عبر مكتبة القرآن في آل ياسين.",
  },
  {
    id: 173,
    slug: "mishary-rashid-alafasy-sequential",
    name: "مشاري راشد العفاسي — تلاوات متتابعة",
    focus: "تلاوات متتابعة لمشاري راشد العفاسي، مع متابعة السورة من مشغل التطبيق.",
  },
  {
    id: 97,
    slug: "yasser-al-dosari",
    name: "ياسر الدوسري",
    focus: "تلاوات القرآن الكريم بصوت ياسر الدوسري، ويمكن اختيار السورة من مكتبة الصوت.",
  },
  {
    id: 161,
    slug: "khalifa-al-tunaiji",
    name: "خليفة الطنيجي",
    focus: "تلاوات خليفة الطنيجي المتاحة في مكتبة القرآن الكريم للاستماع ومتابعة القراءة.",
  },
  {
    id: 10,
    slug: "saud-al-shuraim",
    name: "سعود الشريم",
    focus: "استمع إلى تلاوات سعود الشريم المتاحة واختر السورة من داخل التطبيق.",
  },
  {
    id: 4,
    slug: "abu-bakr-al-shatri",
    name: "أبو بكر الشاطري",
    focus: "تلاوات القرآن الكريم بصوت أبي بكر الشاطري من خلال مكتبة آل ياسين.",
  },
  {
    id: 5,
    slug: "hani-al-rifai",
    name: "هاني الرفاعي",
    focus: "تلاوات هاني الرفاعي المتاحة للاستماع، مع انتقال مباشر إلى قسم القرآن.",
  },
  {
    id: 3,
    slug: "abdul-rahman-al-sudais",
    name: "عبد الرحمن السديس",
    focus: "تلاوات عبد الرحمن السديس المتاحة في مكتبة القرآن الكريم بصوت القارئ.",
  },
] as const;

export type QuranReciter = (typeof RECITER_CATALOG)[number];

export const RECITER_BY_ID = new Map<number, QuranReciter>(
  RECITER_CATALOG.map((reciter) => [reciter.id, reciter]),
);

export const RECITER_BY_SLUG = new Map<string, QuranReciter>(
  RECITER_CATALOG.map((reciter) => [reciter.slug, reciter]),
);