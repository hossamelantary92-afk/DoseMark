"use strict";

const main = document.querySelector("#main");
const homeMarkup = main.innerHTML.trim();
const status = document.querySelector("#status");
const logoPath = "./assets/logo.png";
const navigation = [
  ["children", "جرعات الأطفال", "calculator"],
  ["maternal", "الحمل والرضاعة", "shield"],
  ["saved", "المحفوظات", "bookmark"]
];
const shapes = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8m-8 5h2m4 0h2m-8 4h2m4 0h2"/>',
  shield: '<path d="M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  bookmark: '<path d="M6 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4Z"/>',
  book: '<path d="M12 20c-3-2-6-2-9-1V5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1Zm0 0V6"/>',
  flask: '<path d="M9 3h6m-5 0v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3m-7 12h10"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  warning: '<path d="M10.4 4.4a1.8 1.8 0 0 1 3.2 0l7.4 13a1.7 1.7 0 0 1-1.5 2.6h-15A1.7 1.7 0 0 1 3 17.4Z"/><path d="M12 9v4m0 3h.01"/>'
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`;
}

function getSaved() {
  try {
    const stored = JSON.parse(localStorage.getItem("dosemark-favorites") ?? "[]");
    return Array.isArray(stored) ? stored.filter(id => medicines.some(item => item.id === id)) : [];
  } catch {
    return [];
  }
}

let saved = getSaved();
const screenQueries = { children: "", maternal: "" };
let screen = "";
let previousHash = "";

function saveButton(med) {
  const selected = saved.includes(med.id);
  const title = selected ? "إزالة من المحفوظات" : "حفظ الدواء";
  return `<button type="button" class="save-button ${selected ? "marked" : ""}" data-save="${med.id}" aria-label="${title}، ${med.en}" title="${title}" aria-pressed="${selected}">${icon("bookmark")}</button>`;
}

function sourceLinks(ids) {
  return `<ul class="source-list">${ids.map(id => {
    const source = references[id];
    return `<li><a href="${source.url}" target="_blank" rel="noopener noreferrer">${icon("book")}<span>${source.title}</span></a></li>`;
  }).join("")}</ul>`;
}

function sources(ids, title = "المصادر") {
  return `<details class="sources"><summary>${title}</summary>${sourceLinks(ids)}</details>`;
}

function alertBox(level, title, description) {
  return `<div class="notice ${level}">${icon(level === "warning" ? "warning" : "info")}<div><strong>${title}</strong><p>${description}</p></div></div>`;
}

function navState(route) {
  for (const id of ["desktop-nav", "mobile-nav"]) {
    document.getElementById(id).innerHTML = navigation.map(([key, title, symbol]) =>
      `<a href="#${key}" ${key === route ? 'aria-current="page"' : ""}>${icon(symbol)}<span>${title}</span></a>`
    ).join("");
  }
}

function normalized(value) {
  return String(value).normalize("NFKC").toLowerCase().trim()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/\s+/g, " ");
}

function drugRoute(med, route) {
  const section = route ?? (med.pediatric ? "children" : "maternal");
  return `#${section}/${med.id}`;
}

function matchedBrand(med, term) {
  return (med.brands ?? []).find(brand => [brand.name, ...brand.aliases].some(name => normalized(name) === term));
}

function displayDrugName(med, brand, heading) {
  return `<div class="drug-names">
    <${heading} lang="en" dir="ltr">${brand?.name ?? med.en}</${heading}>
    ${brand ? `<small lang="en" dir="ltr">${med.en}</small>` : ""}
  </div>`;
}

function drugCard(med, route, brand) {
  return `<article class="drug-card">
    <a class="drug-open" href="${drugRoute(med, route)}">
      <span class="icon-tile">${icon("flask")}</span>
      ${displayDrugName(med, brand, "strong")}
    </a>
    ${saveButton(med)}
  </article>`;
}

function home() {
  main.innerHTML = homeMarkup || `<h1 class="home-title">اختار القسم</h1>
    <div class="section-choices">
      <a href="#children">
        <img class="section-image" src="./DoseMark-Children.webp" width="768" height="1024" alt="">
        <strong>جرعات الأطفال</strong>
      </a>
      <a href="#maternal">
        <img class="section-image" src="./DoseMark-Pregnancy.webp" width="768" height="1024" alt="">
        <strong>الحمل والرضاعة</strong>
      </a>
    </div>`;
}

function picker(route) {
  const children = route === "children";
  const title = children ? "جرعات الأطفال" : "الحمل والرضاعة";
  const drugs = medicines.filter(med => children ? med.pediatric : med.pregnancy || med.lactation);
  main.innerHTML = `<section class="search-hero">
    <h1>${title}</h1>
    <div class="search-input">${icon("search")}
      <label class="sr-only" for="drug-search">اسم الدواء أو المادة الفعالة</label>
      <input id="drug-search" type="search" placeholder="الاسم التجاري أو المادة الفعالة" autocomplete="off">
    </div>
  </section>
  <section aria-label="نتائج البحث"><div class="cards" id="matches" aria-live="polite"></div></section>`;

  const search = document.querySelector("#drug-search");
  const results = document.querySelector("#matches");
  search.value = screenQueries[route];

  function matches() {
    const term = normalized(search.value);
    const hits = [];
    for (const med of drugs) {
      const brand = matchedBrand(med, term);
      const brandNames = (med.brands ?? []).flatMap(item => [item.name, ...item.aliases]);
      if ([med.ar, med.en, ...med.aliases, ...brandNames].some(name => normalized(name).includes(term))) {
        hits.push({ med, brand });
      }
    }
    return hits.sort((a, b) => Number(Boolean(b.brand)) - Number(Boolean(a.brand)));
  }

  function showResults() {
    const list = matches();
    results.innerHTML = list.length ? list.map(({ med, brand }) => drugCard(med, route, brand)).join("")
      : '<p class="panel empty">الدواء مش موجود في القسم ده. جرّب اسم تاني أو المادة الفعالة.</p>';
  }

  search.addEventListener("input", () => {
    screenQueries[route] = search.value;
    showResults();
  });
  search.addEventListener("keydown", event => {
    if (event.key !== "Enter") return;
    const list = matches();
    if (list.length === 1) location.hash = drugRoute(list[0].med, route).slice(1);
  });
  showResults();
}

function pageHeading(title, description, symbol) {
  return `<div class="page-heading"><span class="icon-tile">${icon(symbol)}</span><div><h1>${title}</h1><p>${description}</p></div></div>`;
}

function medicineHeading(med, route) {
  const brand = matchedBrand(med, normalized(screenQueries[route] ?? ""));
  return `<div class="medicine-heading">
    <a class="change-drug" href="#${route}" data-new-search="${route}">${icon("search")} دواء آخر</a>
    <div class="panel-title">${displayDrugName(med, brand, "h1")}${saveButton(med)}</div>
  </div>`;
}

const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2, useGrouping: false });
const detailFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 3, useGrouping: false });
const amount = value => `<bdi dir="ltr">${format.format(value)}</bdi>`;
const latin = value => `<bdi dir="ltr" class="numeric-unit">${value}</bdi>`;
const strengthText = ({ mg, ml }) => `${mg} mg / ${ml} mL`;

function children(med) {
  if (!med) return picker("children");
  const rule = med.pediatric;
  main.innerHTML = `${medicineHeading(med, "children")}
    <div class="workspace clinical-workspace">
      <section class="panel entry-panel" aria-label="بيانات الجرعة">
        <form id="child-form" autocomplete="off">
          <div class="form-grid">
            <fieldset class="age-fields"><legend>العمر</legend><div>
              <input name="age" aria-label="العمر" inputmode="numeric" placeholder="مثال 4">
              <select name="ageUnit" aria-label="وحدة العمر"><option value="years">سنة</option><option value="months">شهر</option></select>
            </div></fieldset>
            <label>وزن مقاس (كجم)<input name="weight" inputmode="decimal" placeholder="لو متاح"></label>
            <label class="wide">التركيز على العبوة<select name="strength" dir="ltr" required>
              <option value="" dir="rtl">اختار التركيز</option>${rule.strengths.map((item, i) =>
                `<option value="${i}" dir="ltr">⁦${strengthText(item)}⁩</option>`).join("")}
            </select></label>
          </div>
          <div id="estimate" class="estimate" aria-live="polite" hidden></div>
          <button type="submit" class="primary-button">احسب</button>
        </form>
      </section>
      <section class="result-panel" id="dose-result" aria-labelledby="dose-heading" hidden>
        <div class="panel dose-card">
          <h2 id="dose-heading">النتيجة</h2>
          <div id="dose-output" aria-live="polite"></div>
        </div>
        <details class="panel dose-details" id="dose-details" hidden>
          <summary>التفاصيل</summary>
          <div id="dose-details-body"></div>
        </details>
      </section>
    </div>`;
  bindCalculator(rule);
}

function bindCalculator(rule) {
  const form = document.querySelector("#child-form");
  const fields = form.elements;
  const estimate = document.querySelector("#estimate");
  const resultPanel = document.querySelector("#dose-result");
  const output = document.querySelector("#dose-output");
  const details = document.querySelector("#dose-details");
  const detailsBody = document.querySelector("#dose-details-body");

  function ageMonths() {
    const value = readNumber(fields.age.value);
    return Number.isInteger(value) ? value * (fields.ageUnit.value === "years" ? 12 : 1) : NaN;
  }

  function refresh() {
    const value = estimatedWeight(ageMonths());
    const hasMeasured = fields.weight.value.trim() !== "";
    estimate.hidden = value === null || hasMeasured;
    estimate.innerHTML = estimate.hidden ? "" : `<span>وزن تقديري</span><strong>${amount(value)} كجم</strong>`;
    resultPanel.hidden = true;
    output.innerHTML = "";
  }

  function present(content, extra = "") {
    output.innerHTML = content;
    detailsBody.innerHTML = extra;
    details.hidden = !extra;
    details.open = false;
    resultPanel.hidden = false;
    if (window.matchMedia("(max-width: 730px)").matches) {
      resultPanel.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
      });
    }
  }

  form.addEventListener("input", refresh);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const age = ageMonths();
    const usesEstimatedWeight = fields.weight.value.trim() === "";
    const weight = usesEstimatedWeight ? estimatedWeight(age) : readNumber(fields.weight.value);
    const selectedStrength = fields.strength.value;
    const strength = selectedStrength === "" ? null : rule.strengths[Number(selectedStrength)];
    if (!Number.isInteger(age) || age < rule.minAgeMonths || age > rule.maxAgeMonths) {
      present(alertBox("warning", "تأكّد من العمر", "الحاسبة الحالية من سنتين لحد نهاية عمر 12 سنة."));
      return;
    }
    if (!strength) {
      present(alertBox("warning", "اختار التركيز", "راجع التركيز المكتوب على العبوة."));
      return;
    }
    if (!Number.isFinite(weight) || weight <= 0 || weight > 150) {
      present(alertBox("warning", "تأكّد من الوزن", "اكتب الوزن المقاس بالكيلو."));
      return;
    }
    const result = pediatricDose(rule, weight, strength);
    const volume = measurableVolume(result.ml, rule.volumeIncrementMl);
    const rounded = volume < result.ml - Number.EPSILON * Math.max(1, result.ml);
    const doseMg = rounded ? volume * (strength.mg / strength.ml) : result.mg;
    present(`<div class="dose-summary">
        <span>تركيز العبوة ${latin(strengthText(strength))}</span>
        <span class="pill ${usesEstimatedWeight ? "estimate-pill" : ""}">وزن ${usesEstimatedWeight ? "تقديري" : "مقاس"} ${amount(weight)} كجم</span>
      </div>
      <div class="dose-metrics">
        <div class="dose-volume" dir="ltr">${amount(volume)} <span>mL</span></div>
        <p class="dose-equivalent">لكل جرعة <span aria-hidden="true">·</span> ${latin(format.format(doseMg) + " mg")}</p>
        ${rounded ? '<p class="dose-rounding">مقرّبة للقياس</p>' : ""}
      </div>
      <div class="dose-schedule">
        <p class="dose-interval">كل <strong>${latin(rule.intervalHours.join("–"))} ساعات</strong> عند الحاجة</p>
        <dl class="dose-facts">
          <div><dt>قاعدة الجرعة</dt><dd>${latin(format.format(rule.mgPerKg) + " mg/kg/dose")}</dd></div>
          <div><dt>الحد اليومي</dt><dd>${latin(format.format(rule.maxMgPerKgPerDay) + " mg/kg/day")}</dd>
          <dd class="dose-cap">${amount(rule.maxDoses)} جرعات · ${latin(format.format(result.dailyMg) + " mg")}</dd></div>
        </dl>
      </div>`, `${rounded ? `<p class="result-note">قبل التقريب ${latin(detailFormat.format(result.ml) + " mL")} · ${latin(format.format(result.mg) + " mg")}.</p>` : ""}
      <p class="result-note">${rule.form} · ${rule.indications.join(" أو ")}.</p>
      ${usesEstimatedWeight ? '<p class="result-note">أكّد وزن الطفل المقاس قبل الصرف.</p>' : ""}
      <p class="result-note">أكّد التركيز وأداة القياس، وراجع أي دواء تاني فيه <bdi lang="en" dir="ltr">${rule.activeIngredient}</bdi>.</p>
      <p class="result-note">الوزن غير المعتاد أو وجود مشكلة في الكُلى أو الكبد يحتاج مراجعة فردية للجرعة.</p>
      ${sourceLinks([...rule.references, "apls", "weight"])}`);
  });
}

function pregnancyCard(med) {
  const record = med.pregnancy;
  const first = record.requiresWeek ? "" : record.review();
  return `<section class="panel maternal-card" id="pregnancy-card" aria-labelledby="pregnancy-title">
    <h2 id="pregnancy-title">الحمل</h2>
    ${record.requiresWeek ? '<label>أسبوع الحمل<input id="pregnancy-week" inputmode="numeric" placeholder="مثال 22" autocomplete="off"></label>' : ""}
    <div id="pregnancy-output" aria-live="polite">
      ${first ? alertBox(first.level, first.title, first.description) : ""}
    </div>
    <div class="category"><span>التصنيف الأسترالي <bdi dir="ltr">(TGA)</bdi></span><strong>${record.category}</strong></div>
    <details class="sources"><summary>التفاصيل</summary>
      <p class="result-note">التصنيف من نشرة <bdi lang="en" dir="ltr">${record.categoryProduct}</bdi> الفموي.</p>
      ${sourceLinks(record.sources)}
    </details>
  </section>`;
}

function lactationCard(med) {
  const record = med.lactation;
  return `<section class="panel maternal-card" id="lactation-card" aria-labelledby="lactation-title">
    <h2 id="lactation-title">الرضاعة</h2>
    ${alertBox("info", record.title, record.milk)}
    <details class="sources"><summary>لو الرضيع خديج أو عنده مشكلة صحية</summary>
      <p class="result-note">الحالة تحتاج مراجعة فردية قبل اختيار الدواء.</p>
    </details>
    ${sources(record.sources)}
  </section>`;
}

function maternal(med) {
  if (!med) return picker("maternal");
  main.innerHTML = medicineHeading(med, "maternal") + `<div class="workspace maternal-workspace">
    ${med.pregnancy ? pregnancyCard(med) : ""}
    ${med.lactation ? lactationCard(med) : ""}
  </div>`;
  const week = document.querySelector("#pregnancy-week");
  if (week) {
    week.addEventListener("input", () => {
      const out = document.querySelector("#pregnancy-output");
      if (week.value.trim() === "") {
        out.innerHTML = "";
        return;
      }
      const value = readNumber(week.value);
      if (!Number.isInteger(value) || value < 0 || value > 42) {
        out.innerHTML = alertBox("info", "تأكّدي من الأسبوع", "أدخل رقم من 0 إلى 42.");
        return;
      }
      const finding = med.pregnancy.review(value);
      out.innerHTML = alertBox(finding.level, finding.title, finding.description);
    });
  }
}

function savedDrugs() {
  const list = medicines.filter(item => saved.includes(item.id));
  main.innerHTML = `${pageHeading("المحفوظات", "الأدوية اللي اخترت ترجع لها بسرعة على الجهاز ده.", "bookmark")}
    ${list.length ? `<div class="cards">${list.map(med => drugCard(med)).join("")}</div>`
    : '<section class="panel empty"><p>لسه مفيش أدوية محفوظة.</p><a class="action-link" href="#home">اختار القسم</a></section>'}`;
}

function referencesPage() {
  main.innerHTML = `${pageHeading("المصادر", "مصادر توصيات بطاقات الأدوية.", "book")}
    <div class="workspace"><section class="panel"><h2>جرعات الأطفال</h2>${sourceLinks(["paed", "sfda", "apls", "weight"])}</section>
    <section class="panel"><h2>الحمل والرضاعة</h2>${sourceLinks(["tgaPara", "tga", "panadol", "brufen", "fdaNsaid", "bumpsIbu", "lactPara", "lactIbu", "spsIbu"])}</section></div>`;
}

function render() {
  const [requested, id, mode] = location.hash.slice(1).split("/");
  screen = ["children", "maternal", "saved", "references"].includes(requested) ? requested : "home";
  let med = medicines.find(item => item.id === id);
  if (screen === "children" && !med?.pediatric) med = undefined;
  if (screen === "maternal" && !med?.pregnancy && !med?.lactation) med = undefined;
  navState(screen);
  if (screen === "children") children(med);
  else if (screen === "maternal") maternal(med);
  else if (screen === "saved") savedDrugs();
  else if (screen === "references") referencesPage();
  else home();
  main.dataset.screen = screen;
  if (previousHash && previousHash !== location.hash) {
    window.scrollTo({ top: 0, behavior: "instant" });
    main.focus({ preventScroll: true });
  }
  if (screen === "maternal" && mode === "lactation") {
    document.querySelector("#lactation-card")?.scrollIntoView({ block: "start" });
  }
  previousHash = location.hash || "#home";
}

main.addEventListener("click", event => {
  const newSearch = event.target.closest("[data-new-search]");
  if (newSearch) screenQueries[newSearch.dataset.newSearch] = "";
  const button = event.target.closest("[data-save]");
  if (!button) return;
  const med = medicines.find(item => item.id === button.dataset.save);
  if (!med) return;
  const wasSaved = saved.includes(med.id);
  saved = wasSaved ? saved.filter(id => id !== med.id) : [...saved, med.id];
  let persisted = true;
  try { localStorage.setItem("dosemark-favorites", JSON.stringify(saved)); }
  catch { persisted = false; }
  status.textContent = persisted
    ? (wasSaved ? "اتشال الدواء من المحفوظات." : "اتحفظ الدواء.")
    : "الحفظ متاح لحد إغلاق الصفحة فقط.";
  if (screen === "saved") {
    savedDrugs();
    main.focus({ preventScroll: true });
  } else {
    const template = document.createElement("template");
    template.innerHTML = saveButton(med);
    const replacement = template.content.firstElementChild;
    button.replaceWith(replacement);
    replacement.focus({ preventScroll: true });
  }
});

document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  main.focus({ preventScroll: true });
  main.scrollIntoView({ block: "start" });
});

window.addEventListener("hashchange", render);
render();
