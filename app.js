"use strict";

const main = document.querySelector("#main");
const homeMarkup = main.innerHTML.trim();
const status = document.querySelector("#status");
const settingsLink = document.querySelector("#settings-link");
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

const legacySuppositories = new Map([
  ["paracetamol-suppositories", "paracetamol"],
  ["ibuprofen-suppositories", "ibuprofen"]
]);

function getSaved() {
  try {
    const stored = JSON.parse(localStorage.getItem("dosemark-favorites") ?? "[]");
    return Array.isArray(stored) ? [...new Set(stored.map(id => legacySuppositories.get(id) ?? id)
      .filter(id => medicines.some(item => item.id === id)))] : [];
  } catch {
    return [];
  }
}

let saved = getSaved();
const screenQueries = { children: "", maternal: "" };
const screenGroups = { children: "all", maternal: "all" };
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

function displayDrugName(med, brand, heading, route) {
  const pediatric = route === "maternal" ? undefined : med.pediatric;
  return `<div class="drug-names">
    <${heading} lang="en" dir="ltr">${brand?.name ?? med.en}</${heading}>
    ${brand ? `<small lang="en" dir="ltr">${med.en}</small>` : ""}
    ${pediatric?.route === "IV" ? `<small class="drug-route">${pediatric.routeLabel ?? "وريدي"} · <bdi>IV</bdi></small>` : ""}
    ${pediatric?.route === "oral" ? `<small class="drug-route">معلّق فموي</small>` : ""}
    ${pediatric?.reference ? `<small class="drug-route">بطاقة مرجعية</small>` : ""}
  </div>`;
}

function drugCard(med, route, brand) {
  return `<article class="drug-card">
    <a class="drug-open" href="${drugRoute(med, route)}">
      <span class="icon-tile">${icon("flask")}</span>
      ${displayDrugName(med, brand, "strong", route)}
    </a>
    ${saveButton(med)}
  </article>`;
}

function home() {
  main.innerHTML = homeMarkup || `<h1 class="home-title">اختار القسم</h1>
    <div class="section-choices">
      <a href="#children">
        <img class="section-image" src="./DoseMark-Children.webp" width="768" height="1024" alt="">
        <div class="section-copy"><strong>جرعات الأطفال</strong><small>احسب الجرعة حسب الدواء والتركيز</small></div>
      </a>
      <a href="#maternal">
        <img class="section-image" src="./DoseMark-Pregnancy.webp" width="768" height="1024" alt="">
        <div class="section-copy"><strong>الحمل والرضاعة</strong><small>راجع استخدام الدواء في الحمل والرضاعة</small></div>
      </a>
    </div>`;
}

function picker(route) {
  const children = route === "children";
  const title = children ? "جرعات الأطفال" : "الحمل والرضاعة";
  const drugs = medicines.filter(med => children ? med.pediatric : med.pregnancy || med.lactation);
  const availableGroups = therapeuticGroups.map(group => ({
    ...group, count: drugs.filter(med => med.group === group.id).length
  })).filter(group => group.count);

  function filterButton(group) {
    return `<button type="button" data-group="${group.id}" aria-pressed="${screenGroups[route] === group.id}" aria-controls="matches">
      <span>${group.label}</span><span class="filter-count" aria-hidden="true">${group.count}</span>
    </button>`;
  }
  main.innerHTML = `<section class="search-hero">
    <h1>${title}</h1>
    <div class="search-input">${icon("search")}
      <label class="sr-only" for="drug-search">اسم الدواء أو المادة الفعالة</label>
      <input id="drug-search" type="search" placeholder="الاسم التجاري أو المادة الفعالة" autocomplete="off">
    </div>
  </section>
  <div class="group-filters" id="drug-filters" role="group" aria-label="المجموعات العلاجية">
    <div class="filters-header">
      <p>المجموعات العلاجية</p>
      ${filterButton({ id: "all", label: "الكل", count: drugs.length })}
    </div>
    <div class="filter-tiles">${availableGroups.map(filterButton).join("")}</div>
  </div>
  <section class="catalog-results" id="matches" aria-label="نتائج البحث" aria-live="polite"></section>`;

  const search = document.querySelector("#drug-search");
  const results = document.querySelector("#matches");
  const filterBar = document.querySelector("#drug-filters");
  search.value = screenQueries[route];

  function matches() {
    const term = normalized(search.value);
    const selection = screenGroups[route];
    const hits = [];
    for (const med of drugs) {
      if (selection !== "all" && med.group !== selection) continue;
      const brand = matchedBrand(med, term);
      const brandNames = (med.brands ?? []).flatMap(item => [item.name, ...item.aliases]);
      if ([med.ar, med.en, ...med.aliases, ...brandNames].some(name => normalized(name).includes(term))) {
        hits.push({ med, brand });
      }
    }
    return hits.sort((a, b) =>
      Number(Boolean(b.brand)) - Number(Boolean(a.brand)) || a.med.groupOrder - b.med.groupOrder);
  }

  function showResults() {
    const list = matches();
    if (!list.length) {
      results.innerHTML = '<p class="panel empty">مفيش نتائج. جرّب اسم تاني أو اختار «الكل».</p>';
      return;
    }
    results.innerHTML = availableGroups.map(group => {
      const hits = list.filter(({ med }) => med.group === group.id);
      if (!hits.length) return "";
      return `<section class="drug-group" aria-labelledby="group-${group.id}">
        <h2 id="group-${group.id}">${group.label}</h2>
        <div class="cards">${hits.map(({ med, brand }) => drugCard(med, route, brand)).join("")}</div>
      </section>`;
    }).join("");
  }

  filterBar.addEventListener("click", event => {
    const button = event.target.closest("button[data-group]");
    if (!button) return;
    screenGroups[route] = button.dataset.group;
    for (const filter of filterBar.querySelectorAll("button")) {
      filter.setAttribute("aria-pressed", String(filter === button));
    }
    showResults();
  });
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
    <div class="panel-title">${displayDrugName(med, brand, "h1", route)}${saveButton(med)}</div>
  </div>`;
}

const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2, useGrouping: false });
const formatSpan = values => [...new Set(values.map(value => format.format(value)))].join("–");
const amount = value => `<bdi dir="ltr">${format.format(value)}</bdi>`;
const latin = value => `<bdi dir="ltr" class="numeric-unit">${value}</bdi>`;
function strengthText({ mg, secondMg, ml, label }) {
  if (label) return label;
  return ml ? `${mg}${secondMg ? `/${secondMg}` : ""} mg / ${ml} mL` : `${mg} mg لكل لبوسة`;
}

function strengthPicker(strengths, label = "التركيز على العبوة", prompt = "اختار التركيز") {
  if (strengths.length === 1) {
    return `<label class="wide">${label}<select name="strength" dir="ltr" required>
      <option value="" dir="rtl">${prompt}</option>
      <option value="0">${strengthText(strengths[0])}</option>
    </select></label>`;
  }
  return `<div class="wide">
    <span class="field-label" id="strength-label">${label}</span>
    <input type="hidden" name="strength" value="">
    <button class="strength-trigger" type="button" aria-haspopup="dialog"
        aria-expanded="false" aria-controls="strength-menu" aria-labelledby="strength-label strength-selected">
      <span id="strength-selected">${prompt}</span>
    </button>
    <dialog class="strength-menu" id="strength-menu" aria-labelledby="strength-menu-title">
      <div class="strength-menu-header">
        <strong id="strength-menu-title">${prompt}</strong>
        <button type="button" class="strength-dismiss" aria-label="إغلاق">×</button>
      </div>
      <div class="strength-options">${strengths.map((item, i) => `
        <button type="button" data-strength="${i}" aria-pressed="false" dir="ltr"${i === 0 ? " autofocus" : ""}>${strengthText(item)}</button>`).join("")}
      </div>
    </dialog>
  </div>`;
}

function bindStrengthPicker(form, onSelect) {
  const menu = form.querySelector(".strength-menu");
  if (!menu) return;
  const trigger = form.querySelector(".strength-trigger");
  const selected = trigger.querySelector("#strength-selected");
  const buttons = [...menu.querySelectorAll("[data-strength]")];
  const nativeDialog = typeof menu.showModal === "function";

  trigger.addEventListener("click", () => {
    if (menu.open) return;
    menu.classList.remove("is-anchored");
    const field = trigger.getBoundingClientRect();
    menu.style.setProperty("--strength-width", `${field.width}px`);
    if (nativeDialog) menu.showModal();
    else menu.setAttribute("open", "");
    const menuTop = field.bottom + 6;
    const menuFits = field.top >= 0 && menuTop + menu.offsetHeight + 12 < window.innerHeight;
    if (menuFits) {
      menu.style.setProperty("--strength-top", `${menuTop}px`);
      menu.style.setProperty("--strength-left", `${field.left}px`);
      menu.classList.add("is-anchored");
    }
    trigger.setAttribute("aria-expanded", "true");
    const active = buttons.find(button => button.dataset.strength === form.elements.strength.value);
    (active ?? buttons[0]).focus({ preventScroll: true });
  });

  function resetFocus() {
    trigger.setAttribute("aria-expanded", "false");
    trigger.focus({ preventScroll: true });
  }

  function dismiss() {
    if (nativeDialog) menu.close();
    else {
      menu.removeAttribute("open");
      resetFocus();
    }
  }

  menu.addEventListener("close", resetFocus);
  menu.querySelector(".strength-dismiss").addEventListener("click", dismiss);
  menu.addEventListener("click", event => {
    if (event.target === menu) dismiss();
    const choice = event.target.closest("[data-strength]");
    if (!choice) return;
    form.elements.strength.value = choice.dataset.strength;
    selected.textContent = choice.textContent.trim();
    selected.dir = "ltr";
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button === choice)));
    dismiss();
    onSelect(Number(choice.dataset.strength));
  });
}

function children(med, mode) {
  if (!med) return picker("children");
  const suppository = med.pediatric.suppository;
  const rectal = mode === "suppositories" && Boolean(suppository);
  const rule = rectal ? suppository : med.pediatric;
  const heading = medicineHeading(med, "children");
  const forms = suppository ? `<nav class="dose-form-options" aria-label="الشكل الدوائي">
    <a class="action-link" href="#children/${med.id}"${rectal ? "" : ' aria-current="page"'}>فموي</a>
    <a class="action-link" href="#children/${med.id}/suppositories"${rectal ? ' aria-current="page"' : ""}>تحاميل</a>
  </nav>` : "";
  if (rule.reference) {
    const { title, facts, note } = rule.reference;
    main.innerHTML = `${medicineHeading(med, "children")}
      <section class="panel pediatric-reference">
        <h2>${title}</h2>
        <dl>${facts.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
        <p class="reference-note">${note}</p>
      </section>`;
    return;
  }
  const intravenous = rule.route === "IV";
  const sachets = rule.doseUnit === "sachets";
  const ageOnly = sachets || Boolean(rule.doseBands);
  const schedules = rule.regimens?.filter(item => item.label) ?? [];
  main.innerHTML = `${heading}
    <div class="workspace clinical-workspace">
      ${forms}
      <section class="panel entry-panel" aria-label="بيانات الجرعة">
        <form id="child-form" autocomplete="off">
          ${intravenous ? `<p class="iv-context">${rule.routeLabel ?? "وريدي"} · مراجعة وصفة داخل المستشفى</p>` : ""}
          ${rule.indication || rule.regimens?.some(item => item.indication) ? `<p class="calculator-indication" id="calculator-indication" aria-live="polite"${rule.indication ? "" : " hidden"}>${rule.indication ?? ""}</p>` : ""}
          <div class="form-grid">
            ${intravenous ? "" : sachets ? strengthPicker(rule.strengths, "العبوة", "اختار العبوة") : strengthPicker(rule.strengths)}
            <fieldset class="age-fields${ageOnly ? " wide" : ""}"><legend>العمر</legend><div class="age-control">
              <input name="age" aria-label="العمر" inputmode="numeric" placeholder="مثال 4">
              <select name="ageUnit" aria-label="وحدة العمر"><option value="years">سنة</option><option value="months">شهر</option></select>
            </div></fieldset>
            ${ageOnly ? "" : `<label>وزن مقاس (كجم)<input name="weight" inputmode="decimal" placeholder="${rectal ? "الوزن المقاس" : "اختياري"}"></label>`}
            ${schedules.length ? `<label class="wide">${rule.regimenLabel ?? "التكرار في الروشتة"}<select name="schedule" required>
              <option value="">${rule.regimenLabel ? "اختار الحالة" : "اختار التكرار"}</option>${schedules.map((item, index) =>
                `<option value="${index}">${item.label}</option>`).join("")}
            </select></label>` : ""}
          </div>
          ${rule.strengthGuide ? `<div class="suppository-guide">
            <strong>اختيار التركيز</strong>
            <div id="suppository-guide-options" aria-live="polite"></div>
            <small>اختار نفس المنتج المكتوب على العبوة. الحساب يحتاج وزن مقاس.</small>
          </div>` : ""}
          <div id="estimate" class="estimate" aria-live="polite" hidden></div>
          <button type="submit" class="primary-button">احسب</button>
        </form>
      </section>
      <section class="result-panel" id="dose-result" aria-labelledby="dose-heading" hidden>
        <div class="panel dose-card">
          <header class="dose-header">
            <h2 id="dose-heading">النتيجة</h2>
            <p class="dose-concentration" id="dose-concentration" hidden></p>
          </header>
          <div id="dose-output" aria-live="polite"></div>
        </div>
      </section>
    </div>`;
  bindCalculator(rule, schedules);
}

function bindCalculator(rule, schedules) {
  const form = document.querySelector("#child-form");
  const fields = form.elements;
  const intravenous = rule.route === "IV";
  const estimate = document.querySelector("#estimate");
  const resultPanel = document.querySelector("#dose-result");
  const output = document.querySelector("#dose-output");
  const resultHeading = document.querySelector("#dose-heading");
  const resultConcentration = document.querySelector("#dose-concentration");
  const strengthTrigger = form.querySelector(".strength-trigger");
  const labeledSuppositories = rule.doseUnit === "labeledSuppositories";
  const indication = form.querySelector("#calculator-indication");
  const strengthGuide = form.querySelector("#suppository-guide-options");

  function ageMonths() {
    const value = readNumber(fields.age.value);
    return Number.isInteger(value) ? value * (fields.ageUnit.value === "years" ? 12 : 1) : NaN;
  }

  function chosenSchedule() {
    const value = fields.schedule?.value;
    return value ? schedules[Number(value)] : undefined;
  }

  function refresh() {
    const age = ageMonths();
    if (strengthGuide) {
      const weight = readNumber(fields.weight.value);
      const guide = rule.strengths.filter(item => item.ageHint);
      const candidates = guide.filter(item => age >= item.ageHint[0] && age <= item.ageHint[1]);
      const rows = Number.isFinite(age) ? candidates : guide;
      strengthGuide.innerHTML = rows.length ? rows.map(item => {
        const match = labeledSuppositoryBand(item, age, weight);
        return `<div><span>${latin(item.label)}</span><span>${match ? "متاح الحساب حسب البيانات" : item.guideLabel}</span></div>`;
      }).join("") : "راجع نطاق العمر والوزن في نشرة العبوة.";
    }
    const schedule = chosenSchedule();
    const minAge = schedule?.minAgeMonths ?? rule.minAgeMonths;
    const maxAge = schedule?.maxAgeMonths ?? rule.maxAgeMonths;
    const canEstimate = !labeledSuppositories && fields.weight && age >= minAge && age <= maxAge;
    const value = canEstimate ? estimatedWeight(age) : null;
    estimate.hidden = value === null || Boolean(fields.weight?.value.trim());
    estimate.innerHTML = estimate.hidden ? "" : `<span>وزن تقديري</span><strong>${amount(value)} كجم</strong>`;
    resultPanel.hidden = true;
    output.innerHTML = "";
  }

  function present(content, presentation = {}) {
    const { usesEstimatedWeight, strength, routeLabel } = presentation;
    resultHeading.textContent = usesEstimatedWeight ? "النتيجة التقديرية" : "النتيجة";
    resultConcentration.hidden = !strength && !routeLabel;
    resultConcentration.innerHTML = routeLabel ? `<span>${routeLabel}</span>${latin("IV")}`
      : strength ? `<span>${strength.label ? "العبوة" : "تركيز العبوة"}</span> ${latin(strengthText(strength))}` : "";
    output.innerHTML = content;
    resultPanel.hidden = false;
    if (window.matchMedia("(max-width: 730px)").matches) {
      resultPanel.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
      });
    }
  }

  bindStrengthPicker(form, index => {
    if (indication && !rule.indication) {
      const selectedRule = rule.regimens.find(item => item.strengthIndexes?.includes(index));
      indication.textContent = selectedRule?.indication ?? "";
      indication.hidden = !indication.textContent;
    }
    refresh();
  });

  if (strengthGuide) refresh();
  form.addEventListener("input", refresh);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const index = fields.strength?.value;
    const strength = index ? rule.strengths[Number(index)] : null;
    if (!intravenous && !strength) {
      if (strengthTrigger) strengthTrigger.click();
      else fields.strength.focus();
      return;
    }
    const strengthRule = rule.regimens?.find(item => item.strengthIndexes?.includes(Number(index)));
    const schedule = chosenSchedule();
    if (fields.schedule && !schedule) {
      fields.schedule.focus();
      return;
    }
    const selectedRule = { ...rule, ...strengthRule, ...schedule };
    const age = ageMonths();
    const youngest = strength?.minAgeMonths ?? selectedRule.minAgeMonths;
    const oldest = strength?.maxAgeMonths ?? selectedRule.maxAgeMonths;
    if (!Number.isInteger(age) || age < youngest || age > oldest) {
      const minAge = youngest === 12 ? "سنة" : youngest < 12
        ? `${amount(youngest)} شهور`
        : `${amount(youngest / 12)} سنة`;
      const upperAge = selectedRule.doseUnit === "sachets"
        ? `لأقل من ${amount((oldest + 1) / 12)} سنة`
        : `لحد نهاية عمر ${amount(Math.floor(oldest / 12))} سنة`;
      present(alertBox("warning", "تأكّد من العمر", `الحساب متاح من ${minAge} ${upperAge}.`));
      return;
    }

    if (selectedRule.doseUnit === "sachets") {
      const band = strength.sachetBands.find(item => age <= item.maxAgeMonths);
      present(`<div class="dose-metrics">
        <div class="dose-volume" dir="ltr"><bdi>${formatSpan(band.daily)}</bdi> <span>كيس</span></div>
        <p class="dose-equivalent">${strength.doseLabel}</p>
        <div class="dose-interval"><p>${strength.preparation}</p></div>
      </div>
      <dl class="dose-facts">
        <div><dt>التركيبة</dt><dd>${latin(strength.formulation)}</dd></div>
        ${band.dailyLimit ? `<div><dt>الحد اليومي المعتاد</dt><dd>${amount(band.dailyLimit)} أكياس</dd></div>` : ""}
      </dl>`, { strength });
      return;
    }

    const usesEstimatedWeight = !labeledSuppositories && Boolean(fields.weight) && fields.weight.value.trim() === "";
    const weight = usesEstimatedWeight ? estimatedWeight(age) : readNumber(fields.weight?.value);
    if (fields.weight && (!Number.isFinite(weight) || weight <= 0 || weight > 150)) {
      present(alertBox("warning", "تأكّد من الوزن", "اكتب الوزن المقاس بالكيلو."));
      return;
    }
    if (labeledSuppositories) {
      const band = labeledSuppositoryBand(strength, age, weight);
      if (!band) {
        const matchesAge = strength.ageHint && age >= strength.ageHint[0] && age <= strength.ageHint[1];
        present(alertBox("warning", matchesAge ? "راجع الجرعة حسب الوزن" : "راجع اختيار التركيز",
          matchesAge ? "التركيز ظاهر في دليل الاختيار، والجرعة للوزن المدخل تحتاج الرجوع للنشرة." : "طابق العمر والوزن وتركيز العبوة مع نشرة المستحضر."),
          { strength });
        return;
      }
      selectedRule.maxDoses = band.maxDoses;
      selectedRule.quantity = band.quantity;
      selectedRule.intervalHours = band.interval;
      selectedRule.references = strength.references;
    }
    if (weight < selectedRule.minWeight || weight > selectedRule.maxWeight || weight >= selectedRule.maxWeightExclusive) {
      present(alertBox("warning", "راجع جرعة الروشتة", intravenous ? "الوزن خارج نطاق نظام الحقن المعروض. راجع النشرة." : "الوزن خارج نطاق الحساب للتركيز ده. راجع النشرة."));
      return;
    }
    const calculation = pediatricDoseDisplay(selectedRule, age, weight, strength);
    if (!calculation) {
      present(alertBox("warning", "التركيز لا يطابق النطاق", "مفيش لبوسة كاملة من التركيز ده داخل نطاق الجرعة. راجع الوصفة."));
      return;
    }
    const quantities = calculation.doses.map(dose => dose.quantity);
    if (quantities.some(value => !Number.isFinite(value) || value < 0.01)) {
      present(alertBox("warning", "تأكّد من البيانات", "راجع الوزن والتركيز لتحديد جرعة قابلة للقياس."));
      return;
    }
    const count = selectedRule.dosesPerDay ?? selectedRule.maxDoses;
    const range = calculation.range;
    const result = calculation.doses[0];
    const basis = range ? `${formatSpan(range)} ${calculation.unit}`
      : selectedRule.doseBands || labeledSuppositories ? `${format.format(result.mg)} mg/dose`
      : selectedRule.mgPerKgPerDay ? `${selectedRule.mgPerKgPerDay} mg/kg/day`
        : `${selectedRule.mgPerKg} mg/kg/dose`;
    const interval = selectedRule.intervalHours;
    const frequency = selectedRule.frequencyLabel ?? `<bdi dir="ltr">${interval.join("-")}</bdi> ${interval.length > 1 ? "ساعات" : "ساعة"}`;
    const dailyMg = formatSpan(calculation.doses.map(dose => dose.dailyMg));
    const cap = `${latin(dailyMg + " mg")} ${count > 2 ? `· ${labeledSuppositories ? "حتى " : ""}${amount(count)} جرعات` : ""}`;
    const lastLabel = intravenous ? "الإجمالي اليومي" : selectedRule.singleDose ? "الحد للجرعة الواحدة"
      : range || selectedRule.mgPerKgPerDay ? "الإجمالي اليومي" : "الحد اليومي";
    const lastValue = selectedRule.singleDose ? latin(`${selectedRule.maxMgPerDose} mg`)
      : selectedRule.maxMgPerKgPerDay ? latin(selectedRule.maxMgPerKgPerDay + " mg/kg/day") : cap;
    const doseLabel = selectedRule.doseComponents ? "إجمالي المادتين لكل جرعة"
      : range ? "نطاق الجرعة الواحدة" : "الجرعة الأساسية";
    const unitLabel = calculation.unitLabel === "mL" ? "مل" : calculation.unitLabel;
    const components = selectedRule.doseComponents?.map(({ name, fraction }) =>
      latin(`${formatSpan(calculation.doses.map(dose => dose.mg * fraction))} mg ${name}`)).join(" + ");
    present(`${selectedRule.indication ? `<p class="dose-indication">${selectedRule.indication}</p>` : ""}
      ${intravenous && usesEstimatedWeight ? '<p class="dose-verify-weight">أكّد الوزن المقاس قبل الإعطاء الوريدي.</p>' : ""}
      <div class="dose-metrics">
        <div class="dose-line">
          <div class="dose-volume${range ? " dose-volume-range" : ""}"><bdi dir="ltr">${formatSpan(quantities)}</bdi> <span>${unitLabel}</span></div>
          <span class="dose-slash" aria-hidden="true">/</span>
          <div class="dose-frequency">${frequency}</div>
        </div>
        ${selectedRule.asNeeded ? '<p class="dose-equivalent">عند الحاجة</p>' : ""}
        ${selectedRule.timingNote ? `<p class="dose-equivalent">${selectedRule.timingNote}</p>` : ""}
      </div>
      <dl class="dose-facts dose-facts-three">
        <div><dt>${doseLabel}</dt><dd>${components ?? latin(formatSpan(calculation.doses.map(dose => dose.mg)) + " mg")}</dd></div>
        <div><dt>${lastLabel}</dt><dd>${lastValue}</dd>
        ${selectedRule.maxMgPerKgPerDay ? `<dd class="dose-cap">${cap}</dd>` : ""}</div>
        <div><dt>قاعدة الجرعة</dt><dd>${latin(basis)}</dd></div>
      </dl>
      ${usesEstimatedWeight && !intravenous ? '<p class="dose-verify-weight">أكّد الوزن المقاس قبل الصرف.</p>' : ""}
      ${range ? '<p class="dose-verify-weight">طابق الجرعة المحددة في الوصفة مع النطاق المناسب.</p>' : ""}`,
      { usesEstimatedWeight, strength, routeLabel: intravenous ? selectedRule.routeLabel ?? "وريدي" : "" });
  });
}

function pregnancyCard(med) {
  const record = med.pregnancy;
  const first = record.requiresWeek ? "" : record.review();
  const scope = record.categoryProduct ? `<bdi lang="en" dir="ltr">${record.categoryProduct}</bdi> الفموي` : record.routeLabel;
  return `<section class="panel maternal-card" id="pregnancy-card" aria-labelledby="pregnancy-title">
    <h2 id="pregnancy-title">الحمل</h2>
    <div class="category"><span>التصنيف الأسترالي <bdi dir="ltr">(TGA)</bdi></span><strong>${record.category ?? record.categoryStatus}</strong></div>
    <p class="result-note">${scope}</p>
    ${record.requiresWeek ? '<label>أسبوع الحمل<input id="pregnancy-week" inputmode="numeric" placeholder="مثال 22" autocomplete="off"></label>' : ""}
    <div id="pregnancy-output" aria-live="polite">
      ${first ? alertBox(first.level, first.title, first.description) : ""}
    </div>
  </section>`;
}

function lactationCard(med) {
  const record = med.lactation;
  return `<section class="panel maternal-card" id="lactation-card" aria-labelledby="lactation-title">
    <h2 id="lactation-title">الرضاعة</h2>
    ${alertBox(record.level ?? "info", record.title, record.milk)}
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

function medicineDetails(med, mode) {
  const rule = mode === "suppositories" ? med.pediatric?.suppository
    : mode === "maternal" ? undefined : med.pediatric;
  const records = rule
    ? [rule, ...rule.regimens ?? [], ...rule.strengths ?? []]
    : mode === "maternal" ? [med.pregnancy, med.lactation].filter(Boolean) : [];
  const ids = [...new Set(records.flatMap(record => record.references ?? record.sources ?? []))];
  const notes = [...new Set(records.filter(record => record.notes).map(record =>
    [record.label, record.notes].filter(Boolean).join(" · ")))];
  const leaflet = rule?.labelReference;
  const back = rule ? drugRoute(med, "children") + (mode === "suppositories" ? "/suppositories" : "") : drugRoute(med, "maternal");
  return records.length ? `<section class="panel settings-details">
    <h2><bdi dir="ltr" lang="en">${med.en}</bdi></h2>
    ${notes.map(note => `<p class="result-note">${note}</p>`).join("")}
    ${mode === "maternal" && med.pregnancy?.category ? '<p class="result-note">الفئات الأسترالية بتوصف الأدلة المتاحة لكل دواء.</p>' : ""}
    ${mode === "maternal" && med.lactation ? '<p class="result-note">لو الرضيع خديج أو عنده مشكلة صحية، الحالة تحتاج مراجعة فردية قبل اختيار الدواء.</p>' : ""}
    ${leaflet ? `<details class="sources"><summary>${leaflet.title}</summary>
      <dl>${leaflet.facts.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
      <p class="reference-note">${leaflet.note}</p></details>` : ""}
    ${ids.length ? sourceLinks(ids) : ""}
    <a class="action-link" href="${back}">رجوع للدواء</a>
  </section>` : "";
}

function settingsPage(med, mode) {
  main.innerHTML = `${pageHeading("الإعدادات", "المصادر والتفاصيل", "book")}
    ${med ? medicineDetails(med, mode) : ""}
    <div class="workspace"><section class="panel"><h2>جرعات الأطفال</h2>${sourceLinks(["paed", "sfda", "weight", "rchIbu", "usCoAmoxiclav", "usAugmentinES", "usCefixime", "usCefdinir", "usAzithro", "usCetirizine", "usLoratadine", "cdcStrep", "usCephalexin", "usCefadroxil", "usClarithromycin", "usCefaclor", "usFexofenadine", "usLevocetirizine", "edaSultamicillin", "pfizerSultamicillin", "edaCephradine", "hpraCephradine", "basgFenistil", "ukVoltarol", "ukAlvedonSuppositories", "saAdolSuppositories", "frDoliprane100", "frDoliprane200", "ieNurofenSuppositories", "deNurofenSuppositories", "cpsOndansetron", "usOndansetron", "usUnasynIV", "usCeftriaxone", "ukCefotaxime", "usCeftazidime", "egCefoperazone", "edaDomperidone", "sfdaDomperidone", "cortiplexManufacturer", "ucsfAmoxicillinAOM", "usAmoxicillinSusp", "whoORS", "msfORS", "whoZinc", "whoZincStrength", "emcMovicolChild", "ansmForlax4", "ansmForlax10", "emcVentolin", "nhsSpacer", "nhsAsthma"])}</section>
    <section class="panel"><h2>الحمل والرضاعة</h2>${sourceLinks(["tga", ...new Set(medicines.flatMap(med => [...(med.pregnancy?.sources ?? []), ...(med.lactation?.sources ?? [])]).filter(id => id !== "tga"))])}</section></div>`;
}

function render() {
  const [requested, id, mode] = location.hash.slice(1).split("/");
  screen = requested === "references" ? "settings" : ["children", "maternal", "saved", "settings"].includes(requested) ? requested : "home";
  const legacyRectal = screen === "children" ? legacySuppositories.get(id) : undefined;
  let med = medicines.find(item => item.id === (legacyRectal ?? id));
  if (screen === "children" && !med?.pediatric) med = undefined;
  if (screen === "maternal" && !med?.pregnancy && !med?.lactation) med = undefined;
  const settingsMode = screen === "maternal" ? "maternal"
    : legacyRectal || mode === "suppositories" ? "suppositories" : "";
  if (screen === "settings") settingsLink.setAttribute("aria-current", "page");
  else {
    settingsLink.removeAttribute("aria-current");
    settingsLink.href = med ? `#settings/${med.id}${settingsMode ? "/" + settingsMode : ""}` : "#settings";
  }
  navState(screen);
  if (screen === "children") children(med, legacyRectal ? "suppositories" : mode);
  else if (screen === "maternal") maternal(med);
  else if (screen === "saved") savedDrugs();
  else if (screen === "settings") settingsPage(med, mode);
  else home();
  main.dataset.screen = screen;
  if (previousHash && previousHash !== location.hash) {
    window.scrollTo({ top: 0, behavior: "instant" });
    main.focus({ preventScroll: true });
  }
  if (screen === "maternal" && mode === "lactation") {
    document.querySelector("#lactation-card")?.scrollIntoView({ block: "start" });
  }
  if (screen === "children" && previousHash !== location.hash) {
    main.querySelector(".strength-trigger")?.click();
  }
  previousHash = location.hash || "#home";
}

main.addEventListener("click", event => {
  const newSearch = event.target.closest("[data-new-search]");
  if (newSearch) {
    const route = newSearch.dataset.newSearch;
    screenQueries[route] = "";
    screenGroups[route] = "all";
  }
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
