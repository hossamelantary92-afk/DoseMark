"use strict";

const references = {
  apls: { title: "NSW • معادلات APLS لتقدير الوزن", url: "https://www.connectivity.org.au/wp-content/uploads/2021/09/NSW-Rural-Paediatric-Emergency-Clinical-Guidelines-Third-Edition-GL2021_011.pdf#page=16" },
  weight: { title: "NSW Health • استخدام الوزن المقاس", url: "https://cec.health.nsw.gov.au/therapeutics-safety/resources/weight-based-medicine-dosing" },
  paed: { title: "bpacnz • جرعات Paracetamol للأطفال", url: "https://bpac.org.nz/2018/paracetamol.aspx" },
  sfda: { title: "الهيئة السعودية للغذاء والدواء • التحقق من التركيز", url: "https://www.sfda.gov.sa/sites/default/files/2025-10/Paracetamol%20SFDA%20Drug%20Safety%20Communication.pdf" },
  tga: { title: "TGA • معنى فئات الحمل", url: "https://www.tga.gov.au/resources/health-professional-information-and-resources/australian-categorisation-system-prescribing-medicines-pregnancy" },
  panadol: { title: "النشرة الأسترالية لـPanadol Tablets", url: "https://apps.medicines.org.au/files/gcppbase.pdf" },
  tgaPara: { title: "TGA • Paracetamol في الحمل", url: "https://www.tga.gov.au/news/media-releases/paracetamol-use-pregnancy" },
  brufen: { title: "النشرة الأسترالية لـBrufen الفموي", url: "https://apps.medicines.org.au/files/gopbrufe.pdf" },
  fdaNsaid: { title: "FDA • مضادات الالتهاب والحمل", url: "https://www.fda.gov/drugs/drug-safety-and-availability/fda-recommends-avoiding-use-nsaids-pregnancy-20-weeks-or-later-because-they-can-result-low-amniotic" },
  bumpsIbu: { title: "BUMPS • Ibuprofen في الحمل", url: "https://www.medicinesinpregnancy.org/leaflets-a-z/ibuprofen/" },
  lactPara: { title: "LactMed • Paracetamol والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501194/" },
  lactIbu: { title: "LactMed • Ibuprofen والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK500986/" },
  spsIbu: { title: "NHS SPS • مضادات الالتهاب والرضاعة", url: "https://www.sps.nhs.uk/articles/using-nsaids-during-breastfeeding/" }
};

const medicines = [
  {
    id: "paracetamol",
    ar: "باراسيتامول",
    en: "Paracetamol",
    aliases: ["acetaminophen", "أسيتامينوفين"],
    brands: [
      { name: "Panadol", aliases: ["بنادول", "بانادول"] },
      { name: "Fevadol", aliases: ["فيفادول"] },
      { name: "Tylenol", aliases: [] },
      { name: "Calpol", aliases: [] },
      { name: "Adol", aliases: ["أدول"] }
    ],
    pediatric: {
      form: "سائل فموي، مادة فعالة واحدة",
      activeIngredient: "Paracetamol",
      volumeIncrementMl: 0.5,
      indications: ["حرارة", "ألم"],
      strengths: [{ mg: 120, ml: 5 }, { mg: 160, ml: 5 }, { mg: 250, ml: 5 }, { mg: 100, ml: 1 }],
      minAgeMonths: 24,
      maxAgeMonths: 155,
      mgPerKg: 15,
      maxMgPerDose: 1000,
      maxMgPerKgPerDay: 60,
      maxMgPerDay: 4000,
      maxDoses: 4,
      intervalHours: [4, 6],
      references: ["paed", "sfda"]
    },
    pregnancy: {
      category: "A",
      categoryProduct: "Panadol Tablets",
      requiresWeek: false,
      sources: ["tgaPara", "panadol", "tga"],
      review() {
        return { level: "info", title: "خيار معتاد للألم والحرارة عند الحاجة",
          description: "توصي الهيئة الأسترالية بالالتزام بتوجيهات الاستخدام. تُستخدم أقل جرعة فعّالة لأقصر مدة لازمة." };
      }
    },
    lactation: {
      title: "خيار مناسب عادةً للألم والحرارة",
      milk: "الكمية اللي بتوصل للبن أقل بكتير من الجرعات العلاجية المستخدمة للرضّع، والأعراض الجانبية المبلّغ عنها نادرة.",
      sources: ["lactPara"]
    }
  },
  {
    id: "ibuprofen",
    ar: "إيبوبروفين",
    en: "Ibuprofen",
    aliases: ["ايبوبروفن"],
    brands: [
      { name: "Brufen", aliases: ["بروفين", "بروفن"] },
      { name: "Nurofen", aliases: ["نوروفين"] },
      { name: "Advil", aliases: ["ادفيل"] }
    ],
    pregnancy: {
      category: "C",
      categoryProduct: "Brufen",
      requiresWeek: true,
      sources: ["fdaNsaid", "bumpsIbu", "brufen", "tga"],
      review(week) {
        if (week >= 28) {
          return { level: "warning", title: "يُتجنّب في الثلث الأخير",
            description: "نشرة Brufen توصي بتجنّبه في الثلث الأخير بسبب مخاطر على الجنين. ارجع للطبيب لاختيار بديل مناسب." };
        }
        if (week >= 20) {
          return { level: "warning", title: "يُتجنّب ابتداءً من الأسبوع 20",
            description: "الاستخدام من الأسبوع 20 يحتاج توجيهًا طبيًا بسبب خطر التأثير على كُلى الجنين وقلة السائل الأمنيوسي." };
        }
        return { level: "warning", title: "راجِع الطبيب قبل الاستخدام",
          description: "راجع الطبيب قبل استعمال الدواء أثناء الحمل. من الأسبوع 20 يزيد القلق على كُلى الجنين والسائل الأمنيوسي." };
      }
    },
    lactation: {
      title: "من الخيارات المفضّلة عند الحاجة",
      milk: "انتقاله للبن قليل جدًا. التوصية العامة هنا تخص الرضيع السليم مكتمل الحمل.",
      sources: ["lactIbu", "spsIbu"]
    }
  }
];

function readNumber(value) {
  const normalized = String(value ?? "").trim()
    .replace(/[٠-٩۰-۹]/g, digit => "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹".indexOf(digit) % 10)
    .replace(/[٫,]/g, ".");
  return /^\d+(?:\.\d+)?$/.test(normalized) ? Number(normalized) : NaN;
}

function estimatedWeight(months) {
  if (!Number.isInteger(months) || months < 1 || months > 155) return null;
  if (months < 12) return 4 + months * 0.5;
  const years = Math.floor(months / 12);
  return years <= 5 ? 8 + 2 * years : 7 + 3 * years;
}

function pediatricDose(rule, weight, strength) {
  const mg = Math.min(weight * rule.mgPerKg, rule.maxMgPerDose);
  return {
    mg,
    ml: mg / (strength.mg / strength.ml),
    dailyMg: Math.min(weight * rule.maxMgPerKgPerDay, rule.maxMgPerDay)
  };
}

function measurableVolume(ml, increment) {
  if (!increment) return ml;
  // Use a marked graduation without increasing the calculated dose.
  const tolerance = Number.EPSILON * Math.max(1, ml);
  const nearest = Math.round(ml / increment) * increment;
  if (nearest > 0 && nearest <= ml + tolerance) return nearest;

  // Preserve precision when rounding to the wider graduation would increase the dose.
  const finer = Math.floor((ml + tolerance) * 10) / 10;
  return finer > 0 ? finer : ml;
}
