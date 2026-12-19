"use strict";

const references = {
  pediatricDoseRounding: { title: "JPPT • تقريب جرعات الأدوية للأطفال", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3387858/" },
  nhsPrenatalVitamins: { title: "NHS • الفيتامينات والمكملات في الحمل", url: "https://www.nhs.uk/pregnancy/keeping-well/pregnancy-vitamins-and-supplements/" },
  auFolate: { title: "Pregnancy, Birth and Baby • حمض الفوليك", url: "https://www.pregnancybirthbaby.org.au/pregnancy/nutrition-and-lifestyle/folate-and-pregnancy" },
  nhsLactFolate: { title: "NHS • Folic Acid في الحمل والرضاعة", url: "https://www.nhs.uk/medicines/folic-acid/pregnancy-breastfeeding-and-fertility-while-taking-folic-acid/" },
  whoPrenatalIron: { title: "WHO • الحديد وحمض الفوليك في الحمل", url: "https://www.who.int/tools/elena/interventions/daily-iron-pregnancy" },
  nhsFerrousSulfate: { title: "NHS • Ferrous Sulfate", url: "https://www.nhs.uk/medicines/ferrous-sulfate/" },
  lactOralIron: { title: "LactMed • أملاح الحديد والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK575923/" },
  spsVitaminD: { title: "NHS SPS • علاج نقص Vitamin D في الحمل", url: "https://www.sps.nhs.uk/articles/vitamin-d-deficiency-treatment-during-pregnancy/" },
  lactVitaminD: { title: "LactMed • Vitamin D والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK500914/" },
  tgaGavisconDual: { title: "TGA • تركيبة Gaviscon Dual Action Liquid Sachets", url: "https://www.tga.gov.au/resources/artg/212960" },
  auGavisconDual: { title: "Gaviscon AU • مكونات الأكياس السائلة", url: "https://www.gaviscon.com.au/products/gaviscon-dual-action/gaviscon-dual-action-peppermint-liquid-sachets/" },
  nhsPrenatalHeartburn: { title: "NHS • الحموضة والارتجاع في الحمل", url: "https://www.nhs.uk/pregnancy/common-symptoms/indigestion-and-heartburn/" },
  spsLactHeartburn: { title: "NHS SPS • علاج الحموضة أثناء الرضاعة", url: "https://www.sps.nhs.uk/articles/treating-heartburn-and-dyspepsia-during-breastfeeding/" },
  mtbCalciumCarbonate: { title: "MotherToBaby • Calcium Carbonate في الحمل والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK582615/" },
  lactAntacids: { title: "LactMed • مضادات الحموضة أثناء الرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501322/" },
  auVoltarenGel: { title: "النشرة الأسترالية • Voltaren Emulgel", url: "https://www.safetyandquality.gov.au/medicine-finder/voltaren-emulgel" },
  auDermAid: { title: "النشرة الأسترالية • DermAid 1%", url: "https://www.safetyandquality.gov.au/medicine-finder/dermaid-cream" },
  auOtrivin: { title: "النشرة الأسترالية • Otrivin Adult", url: "https://www.safetyandquality.gov.au/medicine-finder/otrivin" },
  sfdaAcretin: { title: "SFDA • تركيبة Acretin", url: "https://www.sfda.gov.sa/en/details_data?id=2304269519&nid=17582&page=0" },
  emaRetinoids: { title: "EMA • الريتينويدات والحمل", url: "https://www.ema.europa.eu/en/news/updated-measures-pregnancy-prevention-during-retinoid-use" },
  aadAcne: { title: "AAD • علاج حب الشباب أثناء الحمل", url: "https://www.aad.org/public/diseases/acne/derm-treat/pregnancy" },
  cdcCandida: { title: "CDC • فطريات المهبل في الحمل", url: "https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm" },
  mhraOndansetron: { title: "MHRA • Ondansetron في أول 12 أسبوع", url: "https://www.gov.uk/drug-safety-update/ondansetron-small-increased-risk-of-oral-clefts-following-use-in-the-first-12-weeks-of-pregnancy" },
  tgaExempt: { title: "TGA • المنتجات المُعفاة من التصنيف", url: "https://www.tga.gov.au/resources/health-professional-information-and-resources/australian-categorisation-system-prescribing-medicines-pregnancy/prescribing-medicines-pregnancy-database/therapeutic-goods-exempted-pregnancy-categorisation" },
  spsCodeine: { title: "NHS SPS • Codeine أثناء الرضاعة", url: "https://www.sps.nhs.uk/articles/using-codeine-dihydrocodeine-or-tramadol-during-breastfeeding/" },
  spsMetronidazole: { title: "NHS SPS • Metronidazole أثناء الرضاعة", url: "https://www.sps.nhs.uk/articles/using-metronidazole-during-breastfeeding/" },
  spsCorticosteroids: { title: "NHS SPS • الكورتيزون الموضعي والمستنشق وقت الرضاعة", url: "https://www.sps.nhs.uk/articles/using-inhaled-or-topical-corticosteroids-during-breastfeeding/" },
  spsRhinitis: { title: "NHS SPS • حساسية الأنف أثناء الحمل", url: "https://www.sps.nhs.uk/articles/hayfever-or-allergic-rhinitis-treatment-during-pregnancy/" },
  uktisTopicalSteroids: { title: "UKTIS • الكورتيزون الموضعي أثناء الحمل", url: "https://uktis.org/monographs/use-of-topical-corticosteroids-in-pregnancy/" },
  uktisChlorphenamine: { title: "UKTIS • Chlorpheniramine والحمل", url: "https://uktis.org/monographs/use-of-chlorphenamine-in-pregnancy/" },
  drugsChlorpheniramine: { title: "Drugs.com • تصنيف Chlorpheniramine الأسترالي", url: "https://www.drugs.com/pregnancy/chlorpheniramine.html" },
  nhsLactulose: { title: "NHS • Lactulose والحمل", url: "https://www.nhs.uk/medicines/lactulose/" },
  bumpsCodeine: { title: "BUMPS • Codeine والحمل", url: "https://www.medicinesinpregnancy.org/leaflets-a-z/codeine/" },
  bumpsCephalosporins: { title: "BUMPS • Cephalosporins والحمل", url: "https://www.medicinesinpregnancy.org/leaflets-a-z/cephalosporins/" },
  bumpsAzithromycin: { title: "BUMPS • Azithromycin والحمل", url: "https://www.medicinesinpregnancy.org/leaflets-a-z/azithromycin/" },
  bumpsNitrofurantoin: { title: "BUMPS • Nitrofurantoin والحمل", url: "https://www.medicinesinpregnancy.org/leaflets-a-z/nitrofurantoin/" },
  bumpsDoxycycline: { title: "BUMPS • Doxycycline والحمل", url: "https://www.medicinesinpregnancy.org/leaflets-a-z/doxycycline/" },
  bumpsMetronidazole: { title: "BUMPS • Metronidazole والحمل", url: "https://www.medicinesinpregnancy.org/leaflets-a-z/metronidazole/" },
  mtbPhenylephrine: { title: "MotherToBaby • Phenylephrine والحمل", url: "https://mothertobaby.org/fact-sheets/phenylephrine/" },
  mtbPseudoephedrine: { title: "MotherToBaby • Pseudoephedrine والحمل", url: "https://mothertobaby.org/fact-sheets/pseudoephedrine/" },
  mtbDextromethorphan: { title: "MotherToBaby • Dextromethorphan والحمل", url: "https://mothertobaby.org/fact-sheets/dextromethorphan/" },
  lactNaproxen: { title: "LactMed • Naproxen والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501044/" },
  lactDiclofenac: { title: "LactMed • Diclofenac والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501800/" },
  lactCephalexin: { title: "LactMed • Cephalexin والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501487/" },
  lactAzithromycin: { title: "LactMed • Azithromycin والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501200/" },
  lactNitrofurantoin: { title: "LactMed • Nitrofurantoin والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501053/" },
  lactDoxycycline: { title: "LactMed • Doxycycline والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK500561/" },
  lactOndansetron: { title: "LactMed • Ondansetron والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK500798/" },
  lactLactulose: { title: "LactMed • Lactulose والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK618289/" },
  lactTretinoin: { title: "LactMed • Tretinoin والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501419/" },
  lactAdapalene: { title: "LactMed • Adapalene والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501423/" },
  lactIsotretinoin: { title: "LactMed • Isotretinoin والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501634/" },
  lactAzelaic: { title: "LactMed • Azelaic Acid والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501422/" },
  lactHydrocortisoneTopical: { title: "LactMed • Hydrocortisone الموضعي والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501276/" },
  lactClotrimazole: { title: "LactMed • Clotrimazole والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501211/" },
  lactFluconazole: { title: "LactMed • Fluconazole والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501223/" },
  lactPhenylephrine: { title: "LactMed • Phenylephrine والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501438/" },
  lactPseudoephedrine: { title: "LactMed • Pseudoephedrine والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501085/" },
  lactXylometazoline: { title: "LactMed • Xylometazoline والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK621054/" },
  lactDextromethorphan: { title: "LactMed • Dextromethorphan والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501456/" },
  lactFexofenadine: { title: "LactMed • Fexofenadine والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK500677/" },
  lactChlorpheniramine: { title: "LactMed • Chlorpheniramine والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501530/" },
  tgaMaternity: { title: "TGA • قاعدة أدوية الحمل الأسترالية", url: "https://www.tga.gov.au/medicines-pregnancy-current-database-web" },
  auAugmentinDuo: { title: "النشرة الأسترالية لـAugmentin Duo وDuo Forte", url: "https://www.safetyandquality.gov.au/medicine-finder/augmentin-duo-augmentin-duo-forte-tablets" },
  uktisAmoxicillin: { title: "UKTIS • Amoxicillin وCo-amoxiclav في الحمل", url: "https://uktis.org/monographs/use-of-amoxicillin-and-co-amoxiclav-in-pregnancy/" },
  uktisCetirizine: { title: "UKTIS • Cetirizine في الحمل", url: "https://uktis.org/monographs/use-of-cetirizine-in-pregnancy/" },
  uktisLoratadine: { title: "UKTIS • Loratadine في الحمل", url: "https://uktis.org/monographs/use-of-loratadine-in-pregnancy/" },
  bumpsMacrogol: { title: "BUMPS • Macrogol في الحمل", url: "https://www.medicinesinpregnancy.org/leaflets-a-z/macrogols/" },
  bumpsSalbutamol: { title: "BUMPS • Salbutamol في الحمل", url: "https://www.medicinesinpregnancy.org/leaflets-a-z/salbutamol/" },
  bumpsPpi: { title: "BUMPS • مثبطات مضخة البروتون في الحمل", url: "https://www.medicinesinpregnancy.org/leaflets-a-z/proton-pump-inhibitors/" },
  vicNvp: { title: "Safer Care Victoria • غثيان وقيء الحمل", url: "https://www.safercare.vic.gov.au/best-practice-improvement/clinical-guidance/maternity/nausea-and-vomiting" },
  lactAmoxicillin: { title: "LactMed • Amoxicillin والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK500887/" },
  lactCoAmox: { title: "LactMed • Amoxicillin/Clavulanate والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK500776/" },
  lactCetirizine: { title: "LactMed • Cetirizine والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501509/" },
  lactLoratadine: { title: "LactMed • Loratadine والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501009/" },
  spsAntihistamines: { title: "NHS SPS • مضادات الحساسية والرضاعة", url: "https://www.sps.nhs.uk/articles/using-antihistamines-during-breastfeeding/" },
  lactMacrogol: { title: "LactMed • Macrogol والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK536694/" },
  lactSalbutamol: { title: "LactMed • Salbutamol والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501486/" },
  lactOmeprazole: { title: "LactMed • Omeprazole والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK501242/" },
  lactDoxylamine: { title: "LactMed • Doxylamine والرضاعة", url: "https://www.ncbi.nlm.nih.gov/books/NBK500620/" },
  emcMovicolChild: { title: "emc UK • نشرة Movicol Paediatric Plain", url: "https://www.medicines.org.uk/emc/product/52/smpc" },
  ansmForlax4: { title: "ANSM France • نشرة Forlax 4 g", url: "https://base-donnees-publique.medicaments.gouv.fr/medicament/69198794/extrait" },
  ansmForlax10: { title: "ANSM France • نشرة Forlax 10 g", url: "https://base-donnees-publique.medicaments.gouv.fr/medicament/69298346/extrait" },
  emcVentolin: { title: "emc UK • نشرة Ventolin Evohaler", url: "https://www.medicines.org.uk/emc/product/850/smpc" },
  nhsSpacer: { title: "NHS • استخدام البخاخ مع Spacer", url: "https://www.hwehealthiertogether.nhs.uk/professionals/nhs-111-clinicians/safety-netting-parent-info-sheets/asthma-action-plan" },
  nhsAsthma: { title: "NHS • التصرف وقت نوبة الربو", url: "https://www.nhs.uk/conditions/asthma/" },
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
  spsIbu: { title: "NHS SPS • مضادات الالتهاب والرضاعة", url: "https://www.sps.nhs.uk/articles/using-nsaids-during-breastfeeding/" },
  rchIbu: { title: "RCH Melbourne • Ibuprofen للألم الحاد", url: "https://www.rch.org.au/clinicalguide/guideline_index/Acute_pain_management/" },
  usCoAmoxiclav: { title: "DailyMed (الولايات المتحدة) • Amoxicillin/Clavulanate", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ab1dbe70-696f-4ff9-a0c7-7406bff590ae" },
  usAugmentinES: { title: "FDA (الولايات المتحدة) • Augmentin ES-600", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/050755s032lbl.pdf" },
  usCefixime: { title: "DailyMed (الولايات المتحدة) • Suprax", url: "https://www.dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=655a59ba-08e9-51d4-e053-2991aa0aef34&type=display" },
  usCefdinir: { title: "DailyMed (الولايات المتحدة) • Cefdinir", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0eeac6df-bad7-413e-8b41-0660f3a99373" },
  usCetirizine: { title: "DailyMed (الولايات المتحدة) • Children's Zyrtec", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9d8e78ea-af98-4f7c-8db5-044b49582f80" },
  usAzithro: { title: "DailyMed (الولايات المتحدة) • Zithromax", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db52b91e-79f7-4cc1-9564-f2eee8e31c45" },
  usLoratadine: { title: "FDA (الولايات المتحدة) • Claritin Oral Solution", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/020641Orig1s048lbl.pdf" },
  cdcStrep: { title: "CDC • التهاب الحلق العقدي", url: "https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html" },
  usCephalexin: { title: "DailyMed (الولايات المتحدة) • Cephalexin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb28751c-bd1b-4e7f-8271-a14c1b4314e3" },
  usCefadroxil: { title: "DailyMed (الولايات المتحدة) • Cefadroxil", url: "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=27009a05-4d2b-4618-be76-39f348240eda" },
  usClarithromycin: { title: "DailyMed (الولايات المتحدة) • Clarithromycin", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fad1e5a3-59f9-4868-9937-d3b061ab8f00" },
  usCefaclor: { title: "DailyMed (الولايات المتحدة) • Cefaclor", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=224af904-38f3-4210-a750-e21006db4c66" },
  usFexofenadine: { title: "DailyMed (الولايات المتحدة) • Children’s Allegra Allergy", url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?audience=consumer&setid=e2bd23c7-dfba-463a-adbe-2183970da740" },
  usLevocetirizine: { title: "DailyMed (الولايات المتحدة) • Xyzal Oral Solution", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1673f7ff-0c7c-4403-86cf-c05eb1475222" },
  edaSultamicillin: { title: "الهيئة المصرية للدواء • Sultamicillin", url: "https://www.edaegypt.gov.eg/media/pihdjlxg/eda-antimicrobial-formulary-15january23__compressed.pdf#page=372" },
  pfizerSultamicillin: { title: "Pfizer Hong Kong • Unasyn الفموي", url: "https://labeling.pfizer.com/ShowLabeling.aspx?id=13997" },
  edaCephradine: { title: "الهيئة المصرية للدواء • Cephradine", url: "https://www.edaegypt.gov.eg/media/pihdjlxg/eda-antimicrobial-formulary-15january23__compressed.pdf#page=223" },
  hpraCephradine: { title: "HPRA (أيرلندا) • Velosef", url: "https://assets.hpra.ie/products/Human/12750/LicenseSPC_PA0002-014-004_17052010221704.pdf" },
  basgFenistil: { title: "BASG (النمسا) • Fenistil Oral Drops", url: "https://medikamente.basg.gv.at/documents/12147__DOTC_GEBR_INFO.pdf#page=4" },
  saAdolSuppositories: { title: "نشرة أدول • وصفتي", url: "https://wasfaty.sa/wp-content/uploads/2023/02/1904221960_ADOL_PIL_AR.pdf" },
  frDoliprane100: { title: "النشرة الفرنسية • Doliprane 100 mg", url: "https://base-donnees-publique.medicaments.gouv.fr/medicament/66057393/extrait" },
  frDoliprane200: { title: "النشرة الفرنسية • Doliprane 200 mg", url: "https://base-donnees-publique.medicaments.gouv.fr/medicament/64361369/extrait" },
  ukAlvedonSuppositories: { title: "UK SmPC • تحاميل Alvedon 60 و125 و250 mg", url: "https://www.medicines.org.uk/emc/product/100694/smpc" },
  ieNurofenSuppositories: { title: "HPRA أيرلندا • تحاميل Nurofen 60 mg", url: "https://assets.hpra.ie/products/Human/23658/Licence_PA0979-032-007_15012025103121.pdf" },
  deNurofenSuppositories: { title: "النشرة الألمانية • تحاميل Nurofen Junior 125 mg", url: "https://fachinformation.srz.de/pdf/reckittbenckiser/nurofenjunior125mgz%C3%A4pfchen.pdf" },
  ukVoltarol: { title: "UK SmPC • Voltarol 12.5 و25 mg Suppositories", url: "https://www.medicines.org.uk/emc/product/1044/smpc" },
  cpsOndansetron: { title: "Canadian Paediatric Society • Ondansetron في الطوارئ", url: "https://cps.ca/en/documents/position/oral-ondansetron" },
  usOndansetron: { title: "DailyMed • Ondansetron Oral Solution", url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=68a4d845-0c1c-4867-bfca-c0fb11dc93cd" },
  usUnasynIV: { title: "Pfizer (الولايات المتحدة) • Unasyn IV", url: "https://labeling.pfizer.com/showlabeling.aspx?id=653" },
  usCeftriaxone: { title: "DailyMed (الولايات المتحدة) • Ceftriaxone IV", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=96f3fc1e-84f4-4e9b-91ac-19a1692f227a" },
  ukCefotaxime: { title: "UK SmPC • Cefotaxime IV", url: "https://www.medicines.org.uk/emc/product/101951/smpc" },
  usCeftazidime: { title: "DailyMed (الولايات المتحدة) • Tazicef IV", url: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=40d48c5d-650e-461b-a67b-7e65772d1b92" },
  egCefoperazone: { title: "Pfizer (مصر) • Cefobid IV", url: "https://labeling.pfizer.com/ShowLabeling.aspx?id=16667" },
  edaDomperidone: { title: "الهيئة المصرية للدواء • Domperidone", url: "https://edaegypt.gov.eg/media/fb2lvndl/egyptian-national-drug-formulary_git-medicati.pdf#page=36" },
  sfdaDomperidone: { title: "الهيئة السعودية للغذاء والدواء • Motilium", url: "https://www.sfda.gov.sa/sites/default/files/2025-04/Motilium%20DHPC.pdf" },
  cortiplexManufacturer: { title: "Global Napi • Cortiplex B6 Paediatric", url: "https://www.cphi-online.com/product/cortiplex-b6-paediatric/" },
  ucsfAmoxicillinAOM: { title: "UCSF • Amoxicillin لالتهاب الأذن الوسطى", url: "https://idmp.ucsf.edu/content/acute-otitis-media" },
  usAmoxicillinSusp: { title: "DailyMed • تركيزات Amoxicillin المعلّق", url: "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=ec7dd735-dc92-3d29-e053-2a95a90af549&type=display" },
  whoORS: { title: "WHO • الإماهة الفموية في المنزل (Plan A)", url: "https://cdn.who.int/media/docs/default-source/mca-documents/child/imci-integrated-management-of-childhood-illness/imci-in-service-training/imci-chart-booklet.pdf#page=23" },
  msfORS: { title: "MSF • تحضير أملاح الإماهة الفموية", url: "https://medicalguidelines.msf.org/en/viewport/EssDr/english/oral-rehydration-salts-ors-16684387.html" },
  whoZinc: { title: "WHO 2024 • الزنك مع الإسهال", url: "https://iris.who.int/bitstream/handle/10665/380059/9789240103412-eng.pdf#page=13" },
  whoZincStrength: { title: "WHO Prequalification • تركيز الزنك العنصري على العبوة", url: "https://extranet.who.int/prequal/sites/default/files/whopar_files/DI010part4v2.pdf" }
};

const therapeuticGroups = [
  { id: "pain", label: "المسكنات وخافضات الحرارة" },
  { id: "oral-antibiotics", label: "المضادات الحيوية الفموية" },
  { id: "iv-antibiotics", label: "المضادات الحيوية الوريدية" },
  { id: "allergy", label: "مضادات الحساسية" },
  { id: "respiratory", label: "أدوية التنفّس والأنف" },
  { id: "digestive", label: "الجهاز الهضمي والإماهة" },
  { id: "skin", label: "الجلدية وحب الشباب" },
  { id: "antifungals", label: "مضادات الفطريات" },
  { id: "supplements", label: "الفيتامينات والمعادن" },
  { id: "other", label: "مستحضرات أخرى" }
];

const medicines = [
  {
    id: "paracetamol",
    group: "pain",
    groupOrder: 1,
    ar: "باراسيتامول",
    en: "Paracetamol",
    aliases: ["acetaminophen", "أسيتامينوفين", "Alvedon", "باراسيتامول تحاميل", "باراسيتامول لبوس", "تحاميل خافض حرارة"],
    brands: [
      { name: "Panadol", aliases: ["بنادول", "بانادول"] },
      { name: "Fevadol", aliases: ["فيفادول"] },
      { name: "Tylenol", aliases: [] },
      { name: "Calpol", aliases: [] },
      { name: "Cetal", aliases: ["سيتال"] },
      { name: "Adol", aliases: ["أدول"] }
    ],
    pediatric: {
      suppository: {
        indication: "حرارة أو ألم · باراسيتامول تحاميل",
        doseUnit: "labeledSuppositories",
        minAgeMonths: 3,
        maxAgeMonths: 155,
        asNeeded: true,
        notes: "طابق اسم المستحضر والتركيز مع العبوة. تجنّب الجمع مع أي مستحضر آخر فيه باراسيتامول. في حالات الجفاف أو سوء التغذية أو مشاكل الكبد أو الكُلى، راجع النشرة قبل الاستخدام.",
        strengthGuide: true,
        strengths: [
          { mg: 125, label: "Adol 125 mg", ageHint: [12, 71], guideLabel: "من سنة إلى 5 سنين", references: ["saAdolSuppositories"], labeledBands: [
            { minAge: 12, maxAge: 23, minWeight: 10, maxWeight: 10, maxDoses: 4, interval: [4, 6] },
            { minAge: 13, maxAge: 71, minWeight: 20, maxWeight: 20, quantity: 2, maxDoses: 4, interval: [4, 6] }
          ] },
          { mg: 250, label: "Adol 250 mg", ageHint: [72, 155], guideLabel: "من 6 إلى 12 سنة", references: ["saAdolSuppositories"], labeledBands: [
            { minAge: 72, maxAge: 119, minWeight: 20, maxWeight: 30, maxDoses: 4, interval: [4, 6] }
          ] },
          { mg: 100, label: "Doliprane 100 mg", ageHint: [3, 9], guideLabel: "5–8 كجم للتحميلة الكاملة", references: ["frDoliprane100"], labeledBands: [
            { minAge: 3, maxAge: 9, minWeight: 5, maxWeight: 8, maxDoses: 4, interval: [6] }
          ] },
          { mg: 200, label: "Doliprane 200 mg", ageHint: [24, 71], guideLabel: "12–16 كجم", references: ["frDoliprane200"], labeledBands: [
            { minAge: 24, maxAge: 71, minWeight: 12, maxWeight: 16, maxDoses: 4, interval: [6] }
          ] }
        ],
        references: ["ukAlvedonSuppositories"],
        labelReference: {
          title: "تحاميل Alvedon للحرارة حسب العمر والوزن",
          facts: [
            ["<bdi>60 mg</bdi> لكل تحميلة","أمثلة النشرة للجرعة الواحدة: تحميلة عند 3 شهور و5 كجم، وتحميلتان عند سنة و10 كجم."],
            ["<bdi>125 mg</bdi> لكل تحميلة","من سنة إلى 5 سنين. أمثلة النشرة: تحميلة عند سنة و10 كجم، وتحميلتان عند 5 سنين و20 كجم."],
            ["<bdi>250 mg</bdi> لكل تحميلة","من 6 إلى 12 سنة. أمثلة النشرة: تحميلة عند 6 سنين و20 كجم، وتحميلتان عند 12 سنة و40 كجم."],
            ["التكرار والحد اليومي","فاصل لا يقل عن 4 ساعات، وبحد أقصى 4 جرعات خلال 24 ساعة."]
          ],
          note: "الأرقام تخص Alvedon وتُراجع حسب الوزن المقاس والعمر. تُستخدم التحاميل كاملة. تجنّب الجمع مع أي مستحضر تاني فيه باراسيتامول. الحرارة تحت 3 شهور تستدعي تقييمًا طبيًا."
        }
      },
      form: "سائل فموي، مادة فعالة واحدة",
      activeIngredient: "Paracetamol",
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
      asNeeded: true,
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
    group: "pain",
    groupOrder: 2,
    ar: "إيبوبروفين",
    en: "Ibuprofen",
    aliases: ["ايبوبروفن", "Nurofen Junior", "إيبوبروفين تحاميل", "إيبوبروفين لبوس", "تحاميل خافض حرارة"],
    brands: [
      { name: "Brufen", aliases: ["بروفين", "بروفن"] },
      { name: "Nurofen", aliases: ["نوروفين"] },
      { name: "Advil", aliases: ["ادفيل"] }
    ],
    pediatric: {
      suppository: {
        indication: "حرارة أو ألم · إيبوبروفين تحاميل",
        doseUnit: "labeledSuppositories",
        minAgeMonths: 3,
        maxAgeMonths: 72,
        asNeeded: true,
        notes: "الجرعة تخص Nurofen بالتركيز المختار. راجع الاستخدام في حالة الجفاف أو مرض الكلى. تجنّب الجمع مع إيبوبروفين فموي أو مضاد التهاب غير ستيرويدي آخر.",
        strengths: [
          { mg: 60, label: "Nurofen 60 mg", references: ["ieNurofenSuppositories"], labeledBands: [
            { minAge: 3, maxAge: 9, minWeight: 6, maxWeight: 8, maxDoses: 3, interval: [6, 8] },
            { minAge: 9, maxAge: 24, minWeight: 8, maxWeight: 12, maxDoses: 4, interval: [6] }
          ] },
          { mg: 125, label: "Nurofen Junior 125 mg", references: ["deNurofenSuppositories"], labeledBands: [
            { minAge: 24, maxAge: 48, minWeight: 12.5, maxWeight: 17, maxDoses: 3, interval: [6, 8] },
            { minAge: 48, maxAge: 72, minWeight: 17, maxWeight: 20.5, maxDoses: 4, interval: [6] }
          ] }
        ],
        references: ["ieNurofenSuppositories","deNurofenSuppositories"]
      },
      indication: "ألم حاد",
      strengths: [{ mg: 100, ml: 5 }],
      minAgeMonths: 6,
      maxAgeMonths: 155,
      mgPerKg: 10,
      maxMgPerDose: 400,
      maxMgPerKgPerDay: 30,
      maxMgPerDay: 2400,
      maxDoses: 3,
      intervalHours: [6, 8],
      asNeeded: true,
      notes: "يُؤخذ مع الأكل. الجفاف أو مرض الكُلى يحتاج مراجعة قبل الاستخدام.",
      references: ["rchIbu"]
    },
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
  },
  {
    id: "amoxicillin-clavulanate",
    group: "oral-antibiotics",
    groupOrder: 2,
    ar: "أموكسيسيلين كلافولانات",
    en: "Amoxicillin/Clavulanate",
    aliases: ["Co-amoxiclav", "Co Amoxiclav", "amoxicillin clavulanate"],
    brands: [
      { name: "Augmentin", aliases: ["أوجمنتين", "اوجمنتين"] },
      { name: "Augmentin ES-600", aliases: ["Augmentin ES", "ES-600"] }
    ],
    pregnancy: {
      category: "B1",
      categoryProduct: "Augmentin Duo / Duo Forte",
      sources: ["auAugmentinDuo","uktisAmoxicillin"],
      review() {
        return {
          level: "warning",
          title: "يُستخدم حسب سبب وصفه",
          description: "يُتجنّب ضمن خطة المضادات عند نزول مياه الجنين قبل بدء الولادة وقبل اكتمال الحمل (PPROM)، بسبب ارتباطه بزيادة خطر التهاب الأمعاء الناخر عند المواليد."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً أثناء الرضاعة",
      milk: "الأعراض الجانبية عند الرضيع غير شائعة. راقبي الإسهال أو الطفح أو التهيّج.",
      sources: ["lactCoAmox"]
    },
    pediatric: {
      strengths: [
        { mg: 200, secondMg: 28.5, ml: 5 },
        { mg: 400, secondMg: 57, ml: 5 },
        { mg: 600, secondMg: 42.9, ml: 5 }
      ],
      minAgeMonths: 3,
      maxAgeMonths: 155,
      regimens: [
        {
          indication: "التهاب الأذن الوسطى الحاد",
          strengthIndexes: [0, 1],
          maxWeightExclusive: 40,
          mgPerKgPerDay: 45,
          dosesPerDay: 2,
          intervalHours: [12],
          roundingCeilingMgPerDose: 875,
          notes: "الحساب على أساس Amoxicillin. مدة علاج التهاب الأذن في النشرة 10 أيام. قد تُقرّب الجرعة إلى أقرب نصف مل بفارق لا يتجاوز 5%، والإجمالي اليومي يعكس الحجم المعروض.",
          references: ["usCoAmoxiclav", "pediatricDoseRounding"]
        },
        {
          indication: "التهاب الأذن الوسطى المتكرر أو المستمر",
          strengthIndexes: [2],
          minWeight: 8,
          maxWeight: 40,
          mgPerKgPerDay: 90,
          dosesPerDay: 2,
          intervalHours: [12],
          notes: "الحساب على أساس Amoxicillin. راجع شروط وصف ES-600 في النشرة. المدة للحالة دي 10 أيام.",
          references: ["usAugmentinES"]
        }
      ]
    }
  },
  {
    id: "cefixime",
    group: "oral-antibiotics",
    groupOrder: 8,
    ar: "سيفيكسيم",
    en: "Cefixime",
    aliases: [],
    brands: [{ name: "Suprax", aliases: ["سوبراكس"] }],
    pediatric: {
      indication: "التهاب الأذن الوسطى · المعلّق الفموي",
      strengths: [{ mg: 100, ml: 5 }, { mg: 200, ml: 5 }],
      minAgeMonths: 6,
      maxAgeMonths: 155,
      maxWeight: 45,
      mgPerKgPerDay: 8,
      maxMgPerDay: 400,
      references: ["usCefixime"],
      notes: "راجع الجرعة مع الطبيب لو فيه قصور كُلوي.",
      regimens: [
        { label: "كل 24 ساعة", dosesPerDay: 1, intervalHours: [24] },
        { label: "كل 12 ساعة", dosesPerDay: 2, intervalHours: [12] }
      ]
    }
  },
  {
    id: "cefdinir",
    group: "oral-antibiotics",
    groupOrder: 9,
    ar: "سيفدينير",
    en: "Cefdinir",
    aliases: ["سيفدنير"],
    brands: [{ name: "Omnicef", aliases: ["أومنيسيف", "اومنيسف"] }],
    pediatric: {
      indication: "التهاب الأذن الوسطى البكتيري الحاد",
      strengths: [{ mg: 125, ml: 5 }, { mg: 250, ml: 5 }],
      minAgeMonths: 6,
      maxAgeMonths: 155,
      mgPerKgPerDay: 14,
      maxMgPerDay: 600,
      references: ["usCefdinir"],
      regimens: [
        { label: "كل 24 ساعة", dosesPerDay: 1, intervalHours: [24], notes: "المدة في النشرة 10 أيام. القصور الكُلوي له جرعة مختلفة." },
        { label: "كل 12 ساعة", dosesPerDay: 2, intervalHours: [12], notes: "المدة في النشرة 5–10 أيام حسب الروشتة. القصور الكُلوي له جرعة مختلفة." }
      ]
    }
  },
  {
    id: "azithromycin",
    group: "oral-antibiotics",
    groupOrder: 10,
    ar: "أزيثرومايسين",
    en: "Azithromycin",
    aliases: ["أزيثروميسين"],
    brands: [{ name: "Zithromax", aliases: ["زيثروماكس", "زيسروماكس"] }],
    pregnancy: {
      category: "B1",
      routeLabel: "فموي",
      sources: ["tgaMaternity","bumpsAzithromycin"],
      review() {
        return {
          level: "info",
          title: "يُستخدم حسب نوع العدوى",
          description: "ممكن يتوصف لو مناسب للعدوى حسب البروتوكول المحلي."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً وقت الرضاعة",
      milk: "الكمية اللي بتوصل للبن قليلة. راقبي الإسهال، القيء أو فطريات الفم عند الرضيع.",
      sources: ["lactAzithromycin"]
    },
    pediatric: {
      indication: "التهاب الأذن الوسطى الحاد أو الجيوب الأنفية البكتيري · نظام 3 أيام",
      strengths: [{ mg: 100, ml: 5 }, { mg: 200, ml: 5 }],
      minAgeMonths: 6,
      maxAgeMonths: 155,
      mgPerKgPerDay: 10,
      maxMgPerDay: 500,
      dosesPerDay: 1,
      intervalHours: [24],
      notes: "الحساب للروشتة المكتوب فيها نظام 3 أيام. الأنظمة الأخرى لها حساب مختلف.",
      references: ["usAzithro"]
    }
  },
  {
    id: "cetirizine",
    group: "allergy",
    groupOrder: 1,
    ar: "سيتيريزين",
    en: "Cetirizine",
    aliases: [],
    brands: [{ name: "Zyrtec", aliases: ["زيرتك", "زيرتيك"] }],
    pregnancy: {
      category: "B2",
      routeLabel: "فموي",
      sources: ["tgaMaternity","uktisCetirizine"],
      review() {
        return {
          level: "info",
          title: "خيار للحساسية لو محتاجة علاج",
          description: "الدراسات المتاحة ما أظهرتش زيادة في التشوهات الخلقية. يُستخدم عند الحاجة بعد تقييم الأعراض."
        };
      }
    },
    lactation: {
      title: "من الخيارات المفضّلة للحساسية",
      milk: "بينتقل للبن بكميات قليلة. راقبي النعاس أو ضعف الرضاعة، خصوصًا لو الاستخدام متكرر.",
      sources: ["lactCetirizine","spsAntihistamines"]
    },
    pediatric: {
      indication: "أعراض حساسية الأنف · الجرعة المبدئية",
      strengths: [{ mg: 1, ml: 1 }],
      minAgeMonths: 24,
      maxAgeMonths: 155,
      dosesPerDay: 1,
      intervalHours: [24],
      doseBands: [
        { maxAgeMonths: 71, mg: 2.5, maxMgPerDay: 5 },
        { maxAgeMonths: 155, mg: 5, maxMgPerDay: 10 }
      ],
      notes: "الجرعات الأعلى حسب شدة الأعراض موضّحة في النشرة. راجع الجرعة في حالة مرض الكُلى أو الكبد.",
      references: ["usCetirizine"]
    }
  },
  {
    id: "loratadine",
    group: "allergy",
    groupOrder: 3,
    ar: "لوراتادين",
    en: "Loratadine",
    aliases: [],
    brands: [{ name: "Claritin", aliases: ["Claritine", "كلاريتين", "كلاريتين شراب"] }],
    pregnancy: {
      category: "B1",
      routeLabel: "فموي",
      sources: ["tgaMaternity","uktisLoratadine"],
      review() {
        return {
          level: "info",
          title: "خيار للحساسية لو محتاجة علاج",
          description: "ممكن استخدامه لو مضاد الحساسية مطلوب. البيانات المتاحة عن التعرض في الحمل مطمئنة إجمالًا."
        };
      }
    },
    lactation: {
      title: "من الخيارات المفضّلة للحساسية",
      milk: "الكمية اللي بتوصل للبن قليلة. راقبي أي نعاس غير معتاد أو ضعف في الرضاعة.",
      sources: ["lactLoratadine","spsAntihistamines"]
    },
    pediatric: {
      indication: "أعراض حساسية الأنف",
      strengths: [{ mg: 5, ml: 5 }],
      minAgeMonths: 24,
      maxAgeMonths: 155,
      dosesPerDay: 1,
      intervalHours: [24],
      doseBands: [
        { maxAgeMonths: 71, mg: 5, maxMgPerDay: 5 },
        { maxAgeMonths: 155, mg: 10, maxMgPerDay: 10 }
      ],
      notes: "مرض الكُلى أو الكبد يحتاج مراجعة الجرعة.",
      references: ["usLoratadine"]
    }
  },
  {
    id: "cephalexin",
    group: "oral-antibiotics",
    groupOrder: 4,
    ar: "سيفالكسين",
    en: "Cephalexin",
    aliases: ["Cefalexin", "سيفاليكسين"],
    brands: [{ name: "Keflex", aliases: ["كيفلكس", "كيفليكس"] }],
    pregnancy: {
      category: "A",
      routeLabel: "فموي",
      sources: ["tgaMaternity","bumpsCephalosporins"],
      review() {
        return {
          level: "info",
          title: "ممكن استخدامه لو العدوى تستدعيه",
          description: "بيانات الحمل مطمئنة إجمالًا. اختيار المضاد يعتمد على العدوى والحساسية والمزرعة لو متاحة."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً وقت الرضاعة",
      milk: "بينتقل للبن بكميات قليلة. راقبي الإسهال، الطفح أو فطريات الفم.",
      sources: ["lactCephalexin"]
    },
    pediatric: {
      indication: "التهاب الحلق العقدي المؤكّد · حساسية Penicillin غير الفورية",
      strengths: [{ mg: 125, ml: 5 }, { mg: 250, ml: 5 }],
      minAgeMonths: 36,
      maxAgeMonths: 155,
      mgPerKgPerDay: 40,
      maxMgPerDay: 1000,
      dosesPerDay: 2,
      intervalHours: [12],
      timingNote: "لمدة 10 أيام",
      notes: "يُتجنّب مع الحساسية الفورية للبنسلين. راجع الجرعة في القصور الكُلوي.",
      references: ["cdcStrep", "usCephalexin"]
    }
  },
  {
    id: "cefadroxil",
    group: "oral-antibiotics",
    groupOrder: 5,
    ar: "سيفادروكسيل",
    en: "Cefadroxil",
    aliases: [],
    brands: [
      { name: "Duricef", aliases: ["دوريسيف"] },
      { name: "Cefadrox", aliases: ["سيفادروكس"] }
    ],
    pediatric: {
      indication: "التهاب الحلق العقدي المؤكّد · حساسية Penicillin غير الفورية",
      strengths: [{ mg: 250, ml: 5 }, { mg: 500, ml: 5 }],
      minAgeMonths: 36,
      maxAgeMonths: 155,
      mgPerKgPerDay: 30,
      maxMgPerDay: 1000,
      dosesPerDay: 1,
      intervalHours: [24],
      timingNote: "لمدة 10 أيام",
      notes: "يُتجنّب مع الحساسية الفورية للبنسلين. راجع الجرعة في القصور الكُلوي.",
      references: ["cdcStrep", "usCefadroxil"]
    }
  },
  {
    id: "clarithromycin",
    group: "oral-antibiotics",
    groupOrder: 11,
    ar: "كلاريثرومايسين",
    en: "Clarithromycin",
    aliases: ["كلاريثروميسين"],
    brands: [
      { name: "Klacid", aliases: ["كلاسيد", "كلاцид"] },
      { name: "Biaxin", aliases: ["بياكسين"] }
    ],
    pediatric: {
      indication: "التهاب الحلق العقدي المؤكّد · بديل في حالة حساسية Penicillin",
      strengths: [{ mg: 125, ml: 5 }, { mg: 250, ml: 5 }],
      minAgeMonths: 36,
      maxAgeMonths: 155,
      mgPerKgPerDay: 15,
      maxMgPerDay: 500,
      dosesPerDay: 2,
      intervalHours: [12],
      timingNote: "لمدة 10 أيام",
      notes: "راجع مقاومة المضادات في بلدك والتداخلات الدوائية وتعديلات القصور الكُلوي.",
      references: ["cdcStrep", "usClarithromycin"]
    }
  },
  {
    id: "cefaclor",
    group: "oral-antibiotics",
    groupOrder: 7,
    ar: "سيفاكلور",
    en: "Cefaclor",
    aliases: ["سيفاكلر"],
    brands: [{ name: "Ceclor", aliases: ["سيكلور"] }],
    pediatric: {
      indication: "التهاب الأذن الوسطى الحاد · نظام الجرعتين",
      strengths: [{ mg: 125, ml: 5 }, { mg: 250, ml: 5 }],
      minAgeMonths: 6,
      maxAgeMonths: 155,
      mgPerKgPerDay: 40,
      maxMgPerDay: 1000,
      dosesPerDay: 2,
      intervalHours: [12],
      notes: "النظام ده لمطابقة الروشتة المكتوبة كل 12 ساعة.",
      references: ["usCefaclor"]
    }
  },
  {
    id: "fexofenadine",
    group: "allergy",
    groupOrder: 4,
    ar: "فيكسوفينادين",
    en: "Fexofenadine",
    aliases: ["فيكسوفينادين هيدروكلورايد"],
    brands: [
      { name: "Allegra", aliases: ["أليجرا", "اليجرا"] },
      { name: "Telfast", aliases: ["تلفاست", "تيلفاست"] }
    ],
    pregnancy: {
      category: "B2",
      routeLabel: "فموي",
      sources: ["tgaMaternity","spsRhinitis"],
      review() {
        return {
          level: "info",
          title: "يُستخدم لو الخيارات المفضّلة مش مناسبة",
          description: "NHS SPS بيفضّل Loratadine أو Cetirizine للحساسية في الحمل لتوفّر بيانات أكتر."
        };
      }
    },
    lactation: {
      title: "ممكن عند الحاجة وقت الرضاعة",
      milk: "الكمية المتوقعة في اللبن قليلة. يفضّل Cetirizine أو Loratadine. راقبي نعاس أو قلة رضاعة.",
      sources: ["lactFexofenadine","spsAntihistamines"]
    },
    pediatric: {
      indication: "أعراض حساسية الأنف · المعلّق الفموي",
      strengths: [{ mg: 30, ml: 5 }],
      minAgeMonths: 24,
      maxAgeMonths: 155,
      dosesPerDay: 2,
      intervalHours: [12],
      doseBands: [
        { maxAgeMonths: 143, mg: 30, maxMgPerDay: 60 },
        { maxAgeMonths: 155, mg: 60, maxMgPerDay: 120 }
      ],
      notes: "يُؤخذ مع الماء. راجع الجرعة في حالة مرض الكُلى.",
      references: ["usFexofenadine"]
    }
  },
  {
    id: "levocetirizine",
    group: "allergy",
    groupOrder: 2,
    ar: "ليفوسيتيريزين",
    en: "Levocetirizine",
    aliases: ["ليفوسيتريزين"],
    brands: [{ name: "Xyzal", aliases: ["زيزال", "زايزال"] }],
    pediatric: {
      indication: "الأرتيكاريا المزمنة مجهولة السبب · المحلول الفموي",
      strengths: [{ mg: 2.5, ml: 5 }],
      minAgeMonths: 6,
      maxAgeMonths: 155,
      dosesPerDay: 1,
      intervalHours: [24],
      timingNote: "مساءً",
      doseBands: [
        { maxAgeMonths: 71, mg: 1.25, maxMgPerDay: 1.25 },
        { maxAgeMonths: 143, mg: 2.5, maxMgPerDay: 2.5 },
        { maxAgeMonths: 155, mg: 5, maxMgPerDay: 5 }
      ],
      notes: "النشرة تمنع الاستخدام عند وجود قصور كُلوي للأطفال من 6 شهور إلى 11 سنة. في عمر 12 سنة يلزم مراجعة الجرعة عند القصور الكُلوي.",
      references: ["usLevocetirizine"]
    }
  },
  {
    id: "sultamicillin",
    group: "oral-antibiotics",
    groupOrder: 3,
    ar: "سولتاميسيلين",
    en: "Sultamicillin",
    aliases: ["سلطاميسيلين", "سولتاميسيللين"],
    brands: [{ name: "Unasyn", aliases: ["يوناسين", "يوناسن", "أوناسين"] }],
    pediatric: {
      route: "oral",
      indication: "معلّق فموي · حسب الوصفة",
      strengths: [{ mg: 250, ml: 5 }],
      minAgeMonths: 6,
      maxAgeMonths: 155,
      mgPerKgPerDayRange: [25, 50],
      fixedDoseFromWeight: { kg: 30, mgPerDose: [375, 750] },
      dosesPerDay: 2,
      intervalHours: [12],
      notes: "الحساب على أساس Sultamicillin. عند 30 كجم يبدأ نطاق الجرعة الثابتة حسب النشرة. القصور الكُلوي يستلزم مراجعة التكرار.",
      references: ["edaSultamicillin", "pfizerSultamicillin"]
    }
  },
  {
    id: "cephradine",
    group: "oral-antibiotics",
    groupOrder: 6,
    ar: "سيفرادين",
    en: "Cephradine",
    aliases: ["Cefradine"],
    brands: [{ name: "Velosef", aliases: ["فيلوسيف", "فيلوسف"] }],
    pediatric: {
      indication: "معلّق فموي · نظام كل 12 ساعة",
      strengths: [{ mg: 125, ml: 5 }, { mg: 250, ml: 5 }],
      minAgeMonths: 12,
      maxAgeMonths: 155,
      maxMgPerDay: 4000,
      dosesPerDay: 2,
      intervalHours: [12],
      regimenLabel: "الحالة في الوصفة",
      regimens: [
        { label: "النظام المعتاد", indication: "النظام المعتاد للعدوى الحسّاسة", mgPerKgPerDayRange: [25, 50] },
        { label: "التهاب الأذن الوسطى", indication: "التهاب الأذن الوسطى", mgPerKgPerDayRange: [75, 100] }
      ],
      notes: "النطاق هنا لنظام كل 12 ساعة. القصور الكُلوي قد يحتاج تعديل الجرعة أو التكرار.",
      references: ["edaCephradine", "hpraCephradine"]
    }
  },
  {
    id: "dimetindene",
    group: "allergy",
    groupOrder: 5,
    ar: "ديميتيندين",
    en: "Dimetindene",
    aliases: ["Dimethindene", "ديميثندين", "ديميتندين"],
    brands: [{ name: "Fenistil", aliases: ["فينيستيل", "فنستيل"] }],
    pediatric: {
      indication: "أعراض الحساسية · نقط فموية",
      strengths: [{ mg: 1, ml: 1, dropsPerMl: 20 }],
      minAgeMonths: 12,
      maxAgeMonths: 143,
      minWeight: 6,
      weightStepKg: 3,
      doseUnit: "drops",
      mgPerKgPerDay: 0.1,
      maxMgPerDay: 6,
      dosesPerDay: 3,
      frequencyLabel: "3 مرات يوميًا",
      notes: "جدول النشرة يستخدم أقرب وزن أقل عند الوقوع بين صفين. 1 mL يساوي 20 نقطة بقطّارة العبوة الأصلية. قد يسبب النعاس.",
      references: ["basgFenistil"]
    }
  },
  {
    id: "diclofenac",
    group: "pain",
    groupOrder: 4,
    ar: "ديكلوفيناك",
    en: "Diclofenac",
    aliases: ["Diclofenac Sodium", "ديكلوفيناك صوديوم"],
    brands: [{ name: "Voltarol", aliases: ["فولتارول"] }],
    pregnancy: {
      category: "C",
      routeLabel: "جهازي، أقراص أو لبوس",
      sources: ["tgaMaternity","fdaNsaid"],
      requiresWeek: true,
      review: reviewSystemicNsaid
    },
    lactation: {
      title: "مناسب عادةً وقت الرضاعة",
      milk: "بيوصل للبن بكمية قليلة. راجعي الشكل والمدة حسب الوصفة.",
      sources: ["lactDiclofenac","spsIbu"]
    },
    pediatric: {
      indication: "ألم حاد بعد الجراحة · لبوس Voltarol",
      strengths: [{ mg: 12.5 }, { mg: 25 }],
      minAgeMonths: 72,
      maxAgeMonths: 155,
      doseUnit: "suppositories",
      mgPerKgPerDayRange: [1, 2],
      maxMgPerDay: 150,
      timingNote: "بحد أقصى 4 أيام",
      regimens: [
        { label: "مرتين يوميًا", dosesPerDay: 2, frequencyLabel: "مرتين يوميًا" },
        { label: "3 مرات يوميًا", dosesPerDay: 3, frequencyLabel: "3 مرات يوميًا" }
      ],
      notes: "نظام Voltarol البريطاني لألم ما بعد الجراحة. النتائج للبوس الكامل. راجع موانع الاستعمال ومضادات الالتهاب الأخرى مع الوصفة.",
      references: ["ukVoltarol"]
    }
  },
  {
    id: "ondansetron",
    group: "digestive",
    groupOrder: 2,
    ar: "أوندانسيترون",
    en: "Ondansetron",
    aliases: ["اوندانسيترون", "أوندانسترون"],
    brands: [{ name: "Zofran", aliases: ["زوفران"] }],
    pregnancy: {
      category: "B1",
      routeLabel: "فموي",
      sources: ["tgaMaternity","mhraOndansetron"],
      review() {
        return {
          level: "warning",
          title: "مراجعة خاصة في أول 12 أسبوع",
          description: "الطبيب يوازن الفائدة مع زيادة صغيرة محتملة في خطر شق الشفة أو الحنك عند الاستخدام في أول 12 أسبوع."
        };
      }
    },
    lactation: {
      title: "ممكن عند الحاجة أثناء الرضاعة",
      milk: "البيانات المتاحة مطمئنة، والكمية المتوقعة في اللبن قليلة.",
      sources: ["lactOndansetron"]
    },
    pediatric: {
      indication: "قيء النزلة المعوية الحادة بالطوارئ · جفاف بسيط/متوسط أو تعذّر الإماهة الفموية",
      strengths: [{ mg: 4, ml: 5 }],
      minAgeMonths: 6,
      maxAgeMonths: 155,
      singleDose: true,
      mgPerKg: 0.15,
      maxMgPerDose: 8,
      dosesPerDay: 1,
      frequencyLabel: "جرعة واحدة في الطوارئ",
      notes: "الإماهة الفموية بعد 15–30 دقيقة وفق بروتوكول الطوارئ. يُتجنّب في متلازمة QT الطويلة الخِلقية، والاستخدام الروتيني غير موصى به لو الإسهال المتوسط أو الشديد هو العرض الغالب.",
      references: ["cpsOndansetron", "usOndansetron"]
    }
  },
  {
    id: "ampicillin-sulbactam",
    group: "iv-antibiotics",
    groupOrder: 1,
    ar: "أمبيسيلين سولباكتام",
    en: "Ampicillin/Sulbactam",
    aliases: ["Ampicillin Sulbactam", "امبيسيلين سلباكتام"],
    brands: [{ name: "Unasyn", aliases: ["يوناسين", "يوناسن", "أوناسين", "Unasyn IV"] }],
    pediatric: {
      route: "IV",
      indication: "عدوى الجلد والأنسجة الرخوة",
      minAgeMonths: 12,
      maxAgeMonths: 155,
      maxWeightExclusive: 40,
      mgPerKgPerDay: 300,
      maxMgPerDay: 12000,
      dosesPerDay: 4,
      intervalHours: [6],
      doseComponents: [{ name: "Ampicillin", fraction: 2 / 3 }, { name: "Sulbactam", fraction: 1 / 3 }],
      notes: "النتيجة إجمالي المادتين بنسبة 2:1. من 40 كجم تُراجع جرعة البالغين. القصور الكُلوي قد يغيّر تكرار الجرعة.",
      references: ["usUnasynIV"]
    }
  },
  {
    id: "ceftriaxone",
    group: "iv-antibiotics",
    groupOrder: 2,
    ar: "سيفترياكسون",
    en: "Ceftriaxone",
    aliases: ["سفترياكسون"],
    brands: [{ name: "Rocephin", aliases: ["روسيفين"] }],
    pediatric: {
      route: "IV",
      minAgeMonths: 2,
      maxAgeMonths: 155,
      mgPerKgPerDayRange: [50, 75],
      maxMgPerDay: 2000,
      regimenLabel: "الحالة في الوصفة",
      regimens: [
        { label: "عدوى الجلد والأنسجة الرخوة · مرة يوميًا", indication: "عدوى الجلد والأنسجة الرخوة", dosesPerDay: 1, intervalHours: [24] },
        { label: "عدوى خطيرة خارج التهاب السحايا", indication: "عدوى خطيرة خارج التهاب السحايا", dosesPerDay: 2, intervalHours: [12] }
      ],
      notes: "حساب وريدي للحالتين المعروضتين. التهاب السحايا والتهاب الأذن الوسطى لهما أنظمة مختلفة في النشرة.",
      references: ["usCeftriaxone"]
    }
  },
  {
    id: "cefotaxime",
    group: "iv-antibiotics",
    groupOrder: 3,
    ar: "سيفوتاكسيم",
    en: "Cefotaxime",
    aliases: ["سيفوتاكسيم صوديوم"],
    brands: [{ name: "Claforan", aliases: ["كلافوران"] }],
    pediatric: {
      route: "IV",
      indication: "عدوى بكتيرية حسّاسة · خارج بروتوكول التهاب السحايا",
      minAgeMonths: 2,
      maxAgeMonths: 155,
      mgPerKgPerDayRange: [50, 150],
      maxMgPerDose: 3000,
      maxMgPerDay: 12000,
      dosesPerDay: 3,
      intervalHours: [8],
      notes: "الحساب لنظام كل 8 ساعات حسب الوصفة. راجع البروتوكول عند القصور الكُلوي أو لو الحالة تستلزم نظامًا مختلفًا.",
      references: ["ukCefotaxime"]
    }
  },
  {
    id: "ceftazidime",
    group: "iv-antibiotics",
    groupOrder: 4,
    ar: "سيفتازيديم",
    en: "Ceftazidime",
    aliases: ["سفتازيديم"],
    brands: [
      { name: "Fortaz", aliases: ["فورتاز"] },
      { name: "Tazicef", aliases: ["تازيسيف"] }
    ],
    pediatric: {
      route: "IV",
      indication: "عدوى بكتيرية حسّاسة · الجرعة المعتادة في الوصفة",
      minAgeMonths: 2,
      maxAgeMonths: 155,
      mgPerKg: 30,
      maxMgPerDay: 6000,
      dosesPerDay: 3,
      intervalHours: [8],
      notes: "النظام الأعلى في النشرة لحالات محددة مثل التهاب السحايا أو التليّف الكيسي أو نقص المناعة. القصور الكُلوي يحتاج مراجعة.",
      references: ["usCeftazidime"]
    }
  },
  {
    id: "cefoperazone",
    group: "iv-antibiotics",
    groupOrder: 5,
    ar: "سيفوبيرازون",
    en: "Cefoperazone",
    aliases: ["سيفوبيرازون صوديوم"],
    brands: [{ name: "Cefobid", aliases: ["سيفوبيد"] }],
    pediatric: {
      route: "IV",
      routeLabel: "تسريب وريدي",
      indication: "عدوى بكتيرية حسّاسة · نظام كل 12 ساعة",
      minAgeMonths: 2,
      maxAgeMonths: 143,
      mgPerKgPerDayRange: [50, 200],
      maxMgPerDay: 12000,
      dosesPerDay: 2,
      intervalHours: [12],
      notes: "هذا النطاق لدعم مراجعة التسريب الوريدي حسب شدة العدوى والوصفة. للحقن الوريدي المباشر حدود جرعة مختلفة، وللقصور الكبدي والكلوي اعتبارات خاصة.",
      references: ["egCefoperazone"]
    }
  },
  {
    id: "domperidone",
    group: "digestive",
    groupOrder: 3,
    ar: "دومبيريدون",
    en: "Domperidone",
    aliases: ["دومبيريدون معلق"],
    brands: [
      { name: "Motilium", aliases: ["موتيليوم", "موتيليم"] },
      { name: "Motinorm", aliases: ["موتينورم"] }
    ],
    pediatric: {
      reference: {
        title: "قيود الاستخدام",
        facts: [
          ["الاستعمال في النشرة", "لتخفيف أعراض الغثيان والقيء."],
          ["العمر والوزن", "من 12 سنة مع وزن مقاس 35 كجم أو أكتر، حسب المرجعين المصري والسعودي."]
        ],
        note: "راجع موانع الاستعمال عند إطالة QT واضطرابات النظم، والتداخلات اللي تطيل QT أو تثبط CYP3A4 بقوة."
      },
      references: ["edaDomperidone", "sfdaDomperidone"]
    }
  },
  {
    id: "cortiplex-b6",
    group: "other",
    groupOrder: 1,
    ar: "كورتيبلكس ب6",
    en: "Cortiplex B6 Paediatric",
    aliases: ["Cortiplex B6 Pediatric", "Cortiplex B6", "كورتيبليكس", "كورتيبلكس"],
    brands: [{ name: "Cortiplex B6", aliases: [] }],
    pediatric: {
      reference: {
        title: "تركيبة الأطفال",
        facts: [
          ["الشكل الدوائي", "أمبول للحقن العضلي (IM)."],
          ["المكونات", '<bdi dir="ltr">Corticoadrenal extract 50 CDU</bdi> و<bdi dir="ltr">Pyridoxine HCl 20 mg</bdi>.']
        ],
        note: "لحساب الجرعة يلزم الرجوع لنشرة المنتج المعتمدة اللي تحدد الجرعة حسب عمر الطفل والاستعمال."
      },
      references: ["cortiplexManufacturer"]
    }
  },
  {
    id: "amoxicillin",
    group: "oral-antibiotics",
    groupOrder: 1,
    ar: "أموكسيسيلين",
    en: "Amoxicillin",
    aliases: ["Amoxycillin", "اموكسيلين", "اموكسيللين"],
    brands: [{ name: "Amoxil", aliases: ["أموكسيل", "اموكسيل"] }],
    pregnancy: {
      category: "A",
      routeLabel: "فموي",
      sources: ["tgaMaternity","uktisAmoxicillin"],
      review() {
        return {
          level: "info",
          title: "ممكن استخدامه لو فيه داعي طبي",
          description: "البيانات المتاحة مطمئنة في الحمل. اختيار المضاد يعتمد على نوع العدوى وتاريخ الحساسية."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً أثناء الرضاعة",
      milk: "بينتقل للبن بكميات قليلة. راقبي لو ظهر إسهال، طفح أو فطريات بالفم عند الرضيع.",
      sources: ["lactAmoxicillin"]
    },
    pediatric: {
      indication: "Amoxicillin · معلّق فموي",
      strengths: [{ mg: 125, ml: 5 }, { mg: 200, ml: 5 }, { mg: 250, ml: 5 }, { mg: 400, ml: 5 }],
      minAgeMonths: 6,
      maxAgeMonths: 155,
      regimenLabel: "الحالة في الوصفة",
      regimens: [
        {
          label: "التهاب الأذن الوسطى الحاد",
          indication: "التهاب الأذن الوسطى الحاد · عند وصف مضاد حيوي",
          mgPerKgPerDay: 90,
          maxMgPerDay: 2000,
          dosesPerDay: 2,
          intervalHours: [12],
          notes: "المدة حسب العمر والشدة في مرجع UCSF. استعمال Amoxicillin خلال 30 يوم أو وجود التهاب ملتحمة صديدي قد يغيّر اختيار العلاج.",
          references: ["ucsfAmoxicillinAOM", "usAmoxicillinSusp"]
        },
        {
          label: "التهاب الحلق العقدي المؤكّد · مرة يوميًا",
          indication: "التهاب الحلق العقدي المؤكّد",
          minAgeMonths: 36,
          mgPerKgPerDay: 50,
          maxMgPerDay: 1000,
          dosesPerDay: 1,
          intervalHours: [24],
          timingNote: "لمدة 10 أيام",
          references: ["cdcStrep", "usAmoxicillinSusp"]
        },
        {
          label: "التهاب الحلق العقدي المؤكّد · مرتين يوميًا",
          indication: "التهاب الحلق العقدي المؤكّد",
          minAgeMonths: 36,
          mgPerKgPerDay: 50,
          maxMgPerDay: 1000,
          dosesPerDay: 2,
          intervalHours: [12],
          timingNote: "لمدة 10 أيام",
          references: ["cdcStrep", "usAmoxicillinSusp"]
        }
      ]
    }
  },
  {
    id: "oral-rehydration-salts",
    group: "digestive",
    groupOrder: 4,
    ar: "أملاح الإماهة الفموية",
    en: "Oral Rehydration Salts (ORS)",
    aliases: ["oral rehydration solution", "أملاح الإماهة", "محلول الجفاف", "أملاح الجفاف", "أملاح معالجة الجفاف"],
    brands: [],
    pediatric: {
      reference: {
        title: "تعويض السوائل في المنزل",
        facts: [
          ["الحالة", "إسهال عند طفل من عمر شهرين إلى أقل من 10 سنين، من غير علامات جفاف."],
          ["تحضير الكيس", "دوّب الكيس بالكامل في كمية الميه المكتوبة على العبوة. حجم الميه بيختلف حسب المنتج."],
          ["أقل من سنتين", '<bdi dir="ltr">50–100 mL</bdi> بعد كل مرة إسهال.'],
          ["من سنتين", '<bdi dir="ltr">100–200 mL</bdi> بعد كل مرة إسهال.']
        ],
        note: "يتقدّم على رشفات صغيرة ومتكررة، مع استمرار الرضاعة. عدم القدرة على الشرب، الخمول الملحوظ أو وجود دم في البراز يستلزم تقييم طبي عاجل."
      },
      references: ["whoORS", "msfORS"]
    }
  },
  {
    id: "zinc",
    group: "digestive",
    groupOrder: 5,
    ar: "الزنك",
    en: "Zinc",
    aliases: ["زنك", "زنك عنصري", "Zinc sulfate", "elemental zinc"],
    brands: [],
    pediatric: {
      indication: "زنك عنصري مع ORS في الإسهال المائي الحاد · WHO 2024",
      strengths: [{ mg: 10, ml: 5 }],
      minAgeMonths: 6,
      maxAgeMonths: 119,
      dosesPerDay: 1,
      intervalHours: [24],
      timingNote: "لمدة تصل إلى 14 يوم",
      doseBands: [{ maxAgeMonths: 119, mg: 5, maxMgPerDay: 5 }],
      notes: "اختار التركيز حسب كمية الزنك العنصري المكتوبة على العبوة، لأن وزن ملح الزنك مختلف. ده حساب توصية WHO 2024؛ الجرعة ممكن تختلف في النشرات أو البروتوكولات المحلية.",
      references: ["whoZinc", "whoZincStrength"]
    }
  },
  {
    id: "macrogol",
    group: "digestive",
    groupOrder: 6,
    ar: "ماكروجول",
    en: "Macrogol (PEG)",
    aliases: ["Macrogol 3350", "Macrogol 4000", "Polyethylene glycol", "PEG 3350", "PEG 4000", "ماكروجول", "ماكروغول", "إمساك"],
    brands: [
      { name: "Movicol Paediatric Plain", aliases: ["Movicol", "Movicol Pediatric", "موفيكول"] },
      { name: "Forlax", aliases: ["فورلاكس", "فورلاكس 4", "فورلاكس 10", "Forlax 4 g", "Forlax 10 g"] }
    ],
    pregnancy: {
      category: "B1",
      routeLabel: "فموي",
      sources: ["tgaMaternity","bumpsMacrogol"],
      review() {
        return {
          level: "info",
          title: "خيار للإمساك أثناء الحمل",
          description: "امتصاصه من الأمعاء ضعيف جدًا. ممكن يتاخد عند الحاجة لو تعديل الأكل والحركة مش كفاية."
        };
      }
    },
    lactation: {
      title: "مناسب أثناء الرضاعة",
      milk: "امتصاصه من الأمعاء ضعيف جدًا، وLactMed ما بيطلبش احتياطات خاصة للرضاعة.",
      sources: ["lactMacrogol"]
    },
    pediatric: {
      indication: "الإمساك",
      doseUnit: "sachets",
      strengths: [
        {
          label: "Movicol Paediatric Plain 6.9 g",
          formulation: "Macrogol 3350 + electrolytes",
          preparation: 'دوّب كل كيس في <bdi dir="ltr">62.5 mL</bdi> ميه.',
          doseLabel: "جرعة البداية يوميًا",
          minAgeMonths: 12,
          maxAgeMonths: 143,
          sachetBands: [
            { maxAgeMonths: 23, daily: [1], dailyLimit: 2 },
            { maxAgeMonths: 83, daily: [1], dailyLimit: 4 },
            { maxAgeMonths: 143, daily: [2], dailyLimit: 4 }
          ],
          notes: "للإمساك المزمن. تُعدّل الجرعة حسب الاستجابة. انحشار البراز له نظام مختلف بعد تأكيد التشخيص. افصل الأدوية الفموية الأخرى بساعة قبل وبعد الجرعة.",
          references: ["emcMovicolChild"]
        },
        {
          label: "Forlax 4 g",
          formulation: "Macrogol 4000",
          preparation: 'دوّب كل كيس في حوالي <bdi dir="ltr">50 mL</bdi> ميه.',
          doseLabel: "الجرعة اليومية حسب النشرة",
          minAgeMonths: 6,
          maxAgeMonths: 95,
          sachetBands: [
            { maxAgeMonths: 11, daily: [1] },
            { maxAgeMonths: 47, daily: [1, 2] },
            { maxAgeMonths: 95, daily: [2, 4] }
          ],
          notes: "الكيس الواحد صباحًا. لو الوصفة فيها أكتر من كيس يوميًا، يتقسموا صباحًا ومساءً. يلزم تقييم سبب الإمساك، خصوصًا تحت سنتين. مدة النشرة للأطفال لا تتجاوز 3 شهور.",
          references: ["ansmForlax4"]
        },
        {
          label: "Forlax 10 g",
          formulation: "Macrogol 4000",
          preparation: 'دوّب كل كيس في حوالي <bdi dir="ltr">50 mL</bdi> ميه.',
          doseLabel: "الجرعة اليومية المعتادة · صباحًا",
          minAgeMonths: 96,
          maxAgeMonths: 155,
          sachetBands: [
            { maxAgeMonths: 155, daily: [1, 2] }
          ],
          notes: "الجرعة تتظبط حسب الوصفة والاستجابة، وممكن تبقى كيس يوم ويوم حسب النشرة. مدة النشرة للأطفال لا تتجاوز 3 شهور.",
          references: ["ansmForlax10"]
        }
      ]
    }
  },
  {
    id: "salbutamol",
    group: "respiratory",
    groupOrder: 1,
    ar: "سالبوتامول",
    en: "Salbutamol",
    aliases: ["Albuterol", "سالبوتامول", "سالبيوتامول", "Ventolin spacer", "asthma spacer", "بخاخ الربو", "سبيسر"],
    brands: [{ name: "Ventolin Evohaler", aliases: ["Ventolin", "فنتولين", "فينتولين"] }],
    pregnancy: {
      category: "A",
      routeLabel: "بالاستنشاق",
      sources: ["tgaMaternity","bumpsSalbutamol"],
      review() {
        return {
          level: "info",
          title: "استمري على خطة الربو الموصوفة",
          description: "بخاخ الإنقاذ ممكن يُستخدم أثناء الحمل حسب الخطة. لو الاحتياج للبخاخ بيزيد، راجعي التحكم في الربو."
        };
      }
    },
    lactation: {
      title: "البخاخ مناسب عادةً أثناء الرضاعة",
      milk: "البيانات المباشرة عن اللبن محدودة. بعد الاستنشاق، المتوقع إن كمية قليلة جدًا توصل للبن.",
      sources: ["lactSalbutamol"]
    },
    pediatric: {
      reference: {
        title: "البخاخ مع Spacer",
        facts: [
          ["البخاخ", '<bdi dir="ltr">Ventolin Evohaler · 100 mcg/puff</bdi> · بخاخ مضغوط <bdi dir="ltr">(pMDI)</bdi>.'],
          ["جرعة النشرة · 4–11 سنة", "بخة واحدة لتخفيف التشنج الشعبي، وتصل لبختين عند الحاجة حسب وصفة الطفل."],
          ["الماسك أو قطعة الفم", "الماسك يقفل على الأنف والفم كويس. استخدم قطعة الفم لو الطفل يقدر يقفل شفايفه حواليها بإحكام."],
          ["الطريقة", "رجّ البخاخ وركّبه في الـSpacer. اضغط بخة واحدة وسيب الطفل ياخد 5 أنفاس هادية. رجّ البخاخ تاني قبل أي بخة إضافية."]
        ],
        note: "وقت النوبة اتبع خطة الربو الخاصة بالطفل. اطلب الطوارئ فورًا لو التنفس صعب جدًا، الأعراض بتسوء، أو مفيش تحسن بعد أقصى جرعة محددة في الخطة."
      },
      references: ["emcVentolin", "nhsSpacer", "nhsAsthma"]
    }
  },
  {
    id: "omeprazole",
    group: "digestive",
    groupOrder: 8,
    ar: "أوميبرازول",
    en: "Omeprazole",
    aliases: ["اوميبرازول","حرقة المعدة"],
    brands: [
      { name: "Losec", aliases: ["لوسيك"] },
      { name: "Prilosec", aliases: [] }
    ],
    pregnancy: {
      category: "B3",
      routeLabel: "فموي",
      sources: ["tgaMaternity","bumpsPpi"],
      review() {
        return {
          level: "info",
          title: "خيار للارتجاع لو مطلوب دواء من نوع PPI",
          description: "UKTIS بيفضّل Omeprazole لما تكون المجموعة دي مطلوبة أثناء الحمل، لأن المعلومات البشرية عنه أكتر."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً أثناء الرضاعة",
      milk: "البيانات المتاحة بتشير إن اللي بيوصل للبن قليل، ومش متوقّع يسبب أعراض للرضيع.",
      sources: ["lactOmeprazole"]
    }
  },
  {
    id: "doxylamine",
    group: "digestive",
    groupOrder: 1,
    ar: "دوكسيلامين",
    en: "Doxylamine",
    aliases: ["دوكسيل أمين","غثيان الحمل","دوا غثيان الحمل"],
    brands: [
      { name: "Restavit", aliases: ["ريستافيت"] }
    ],
    pregnancy: {
      category: "A",
      routeLabel: "فموي، المادة لوحدها",
      sources: ["tgaMaternity","vicNvp"],
      review() {
        return {
          level: "info",
          title: "من خيارات غثيان وقيء الحمل",
          description: "ممكن يتوصف مع Pyridoxine (Vitamin B6). لو القيء مانع شرب السوائل، يلزم تقييم طبي."
        };
      }
    },
    lactation: {
      level: "warning",
      title: "الاستخدام المتكرر يحتاج مراجعة",
      milk: "LactMed بيفرّق بين الاستخدام القليل على فترات وبين الاستخدام المستمر. مع التكرار ممكن الرضيع ينعس أو إدرار اللبن يقل، خصوصًا في بداية الرضاعة.",
      sources: ["lactDoxylamine"]
    }
  },
  {
    id: "naproxen",
    group: "pain",
    groupOrder: 3,
    ar: "نابروكسين",
    en: "Naproxen",
    aliases: [],
    brands: [{ name: "Naprosyn", aliases: [] }, { name: "Aleve", aliases: [] }],
    pregnancy: {
      category: "C",
      routeLabel: "فموي",
      sources: ["tgaMaternity","fdaNsaid"],
      requiresWeek: true,
      review: reviewSystemicNsaid
    },
    lactation: {
      level: "warning",
      title: "يفضّل بديل لو متاح",
      milk: "مفعوله طويل. يُفضّل Ibuprofen أو Diclofenac عند الحاجة، خصوصًا مع حديثي الولادة أو الخدّج.",
      sources: ["lactNaproxen","spsIbu"]
    }
  },
  {
    id: "diclofenac-gel",
    group: "pain",
    groupOrder: 5,
    ar: "ديكلوفيناك جل",
    en: "Diclofenac Gel",
    aliases: ["Voltaren Gel"],
    brands: [{ name: "Voltaren Emulgel", aliases: ["فولتارين جل","فولتارين ايمولجيل","ديكلوفيناك موضعي"] }],
    pregnancy: {
      category: "C",
      routeLabel: "جل موضعي · Voltaren Emulgel",
      sources: ["auVoltarenGel"],
      review() {
        return {
          level: "warning",
          title: "يُمنع في الثلث الأخير",
          description: "النشرة الأسترالية بتوصي بتجنّبه في أول تلتين إلا لو الطبيب رجّح الفائدة."
        };
      }
    },
    lactation: {
      title: "ممكن موضعيًا عند الحاجة",
      milk: "تجنّبي الثدي ومناطق ملامسة الرضيع، واغسلي إيدك بعد الاستعمال.",
      sources: ["lactDiclofenac","spsIbu"]
    }
  },
  {
    id: "codeine",
    group: "pain",
    groupOrder: 6,
    ar: "كودايين",
    en: "Codeine",
    aliases: [],
    brands: [],
    pregnancy: {
      category: "A",
      routeLabel: "فموي، كمُسكّن",
      sources: ["tgaMaternity","bumpsCodeine"],
      review() {
        return {
          level: "warning",
          title: "بوصفة فقط",
          description: "الاستخدام المطوّل أو الجرعات العالية قرب الولادة ممكن يسبب انسحاب أو تثبيط التنفس عند المولود. راجعي مكوّنات المسكنات المركّبة."
        };
      }
    },
    lactation: {
      level: "warning",
      title: "يُتجنّب أثناء الرضاعة",
      milk: "تحوّله لمورفين بيختلف بين الناس. ممكن يسبب نعاس شديد أو صعوبة تنفس عند الرضيع.",
      sources: ["spsCodeine"]
    }
  },
  {
    id: "nitrofurantoin",
    group: "oral-antibiotics",
    groupOrder: 13,
    ar: "نيتروفورانتوين",
    en: "Nitrofurantoin",
    aliases: ["ماكروبيد"],
    brands: [{ name: "Macrobid", aliases: [] }],
    pregnancy: {
      category: "A",
      routeLabel: "فموي، لكورس قصير",
      sources: ["tgaMaternity","bumpsNitrofurantoin"],
      review() {
        return {
          level: "warning",
          title: "مراجعة خاصة قرب الولادة",
          description: "قد يُوصف لعدوى المسالك البولية السفلية. يُتجنّب قرب الولادة بسبب احتمال تكسّر كرات الدم عند المولود."
        };
      }
    },
    lactation: {
      level: "warning",
      title: "راجعي عمر الرضيع وG6PD",
      milk: "يفضّل بديل لو الرضيع أقل من 8 أيام أو عنده نقص G6PD في أي عمر.",
      sources: ["lactNitrofurantoin"]
    }
  },
  {
    id: "doxycycline",
    group: "oral-antibiotics",
    groupOrder: 12,
    ar: "دوكسيسيكلين",
    en: "Doxycycline",
    aliases: ["فيبراميسين"],
    brands: [{ name: "Vibramycin", aliases: [] }],
    pregnancy: {
      category: "D",
      routeLabel: "فموي",
      sources: ["tgaMaternity","bumpsDoxycycline"],
      review() {
        return {
          level: "warning",
          title: "يُتجنّب عادةً أثناء الحمل",
          description: "قد يؤثّر على أسنان الجنين مع الاستخدام في الحمل المتقدم. الطبيب يوازن الفائدة والمخاطر في العدوى اللي تحتاجه."
        };
      }
    },
    lactation: {
      title: "الكورس القصير ممكن عند الحاجة",
      milk: "الاستخدام المطوّل أو المتكرر يحتاج مراجعة. راقبي الإسهال أو الطفح عند الرضيع.",
      sources: ["lactDoxycycline"]
    }
  },
  {
    id: "metronidazole",
    group: "oral-antibiotics",
    groupOrder: 14,
    ar: "ميترونيدازول",
    en: "Metronidazole",
    aliases: ["فلاجيل","مترونيدازول"],
    brands: [{ name: "Flagyl", aliases: [] }],
    pregnancy: {
      category: "B2",
      routeLabel: "فموي",
      sources: ["tgaMaternity","bumpsMetronidazole"],
      review() {
        return {
          level: "info",
          title: "ممكن استخدامه لو العدوى تستدعيه",
          description: "الدراسات المتاحة ما أظهرتش زيادة في التشوهات. الشكل والجرعة حسب وصفة كل حالة."
        };
      }
    },
    lactation: {
      title: "الكورس القصير ممكن مع المتابعة",
      milk: "راقبي الإسهال، ضعف الرضاعة أو فطريات الفم.",
      sources: ["spsMetronidazole"]
    }
  },
  {
    id: "lactulose",
    group: "digestive",
    groupOrder: 7,
    ar: "لاكتولوز",
    en: "Lactulose",
    aliases: ["دوفالاك"],
    brands: [{ name: "Duphalac", aliases: [] }],
    pregnancy: {
      categoryStatus: "معفى",
      routeLabel: "فموي",
      sources: ["tgaExempt","nhsLactulose"],
      review() {
        return {
          level: "info",
          title: "خيار للإمساك أثناء الحمل",
          description: "امتصاصه قليل جدًا. Lactulose من الأدوية المُعفاة من التصنيف الحرفي الأسترالي."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً وقت الرضاعة",
      milk: "امتصاصه من الأمعاء قليل. LactMed ما بيطلبش احتياطات خاصة.",
      sources: ["lactLactulose"]
    }
  },
  {
    id: "tretinoin-topical",
    group: "skin",
    groupOrder: 1,
    ar: "تريتينوين موضعي",
    en: "Tretinoin (Topical)",
    aliases: ["Acretin 0.025","Acretin 0.05"],
    brands: [{ name: "Acretin", aliases: ["أكرتين","اكرتين","أكريتين","اكريتين"] }, { name: "Retin-A", aliases: [] }],
    pregnancy: {
      category: "D",
      routeLabel: "كريم موضعي",
      sources: ["tgaMaternity","emaRetinoids","sfdaAcretin"],
      review() {
        return {
          level: "warning",
          title: "يُمنع أثناء الحمل والتخطيط له",
          description: "Acretin ريتينويد موضعي من مشتقات فيتامين A. لو حصل تعرّض قبل معرفة الحمل، أوقفيه وراجعي الطبيب."
        };
      }
    },
    lactation: {
      title: "مخاطر قليلة مع الاستخدام الموضعي حسب LactMed",
      milk: "امتصاصه من الجلد ضعيف. تجنّبي الحلمة والهالة ومناطق ملامسة الرضيع.",
      sources: ["lactTretinoin"]
    }
  },
  {
    id: "adapalene",
    group: "skin",
    groupOrder: 2,
    ar: "أدابالين",
    en: "Adapalene",
    aliases: ["ديفرين","دفرين"],
    brands: [{ name: "Differin", aliases: [] }],
    pregnancy: {
      category: "D",
      routeLabel: "جل أو كريم موضعي",
      sources: ["tgaMaternity","emaRetinoids"],
      review() {
        return {
          level: "warning",
          title: "يُمنع أثناء الحمل والتخطيط له",
          description: "من الريتينويدات الموضعية لعلاج الحبوب. أوقفيه وراجعي الطبيب لو حصل تعرّض أثناء الحمل."
        };
      }
    },
    lactation: {
      title: "مخاطر قليلة مع الاستخدام الموضعي حسب LactMed",
      milk: "استخدميه على أصغر مساحة لازمة، بعيدًا عن الحلمة والهالة ومناطق ملامسة الرضيع.",
      sources: ["lactAdapalene"]
    }
  },
  {
    id: "isotretinoin",
    group: "skin",
    groupOrder: 3,
    ar: "أيزوتريتينوين فموي",
    en: "Isotretinoin (Oral)",
    aliases: ["روأكتان","روأكيوتان","روكتان","ايزوتريتينوين"],
    brands: [{ name: "Roaccutane", aliases: [] }, { name: "Accutane", aliases: [] }],
    pregnancy: {
      category: "X",
      routeLabel: "كبسولات فموية",
      sources: ["tgaMaternity","emaRetinoids"],
      review() {
        return {
          level: "warning",
          title: "ممنوع أثناء الحمل",
          description: "خطر تشوهات شديد. يلزم منع الحمل قبل العلاج وأثناءه ولمدة شهر بعده حسب برنامج منع الحمل. لو حصل حمل أوقفيه واتصلي بالطبيب فورًا."
        };
      }
    },
    lactation: {
      level: "warning",
      title: "يُتجنّب أثناء الرضاعة",
      milk: "بيانات الرضاعة غير كافية. راجعي بديل موضعي مناسب.",
      sources: ["lactIsotretinoin"]
    }
  },
  {
    id: "azelaic-acid",
    group: "skin",
    groupOrder: 4,
    ar: "أزيليك أسيد",
    en: "Azelaic Acid",
    aliases: ["سكينورين","ازاليك اسيد"],
    brands: [{ name: "Skinoren", aliases: [] }],
    pregnancy: {
      category: "B1",
      routeLabel: "كريم أو جل موضعي",
      sources: ["tgaMaternity","aadAcne"],
      review() {
        return {
          level: "info",
          title: "خيار موضعي لحب الشباب",
          description: "الامتصاص من الجلد قليل. ممكن يبقى بديل مناسب للريتينويدات في الحمل."
        };
      }
    },
    lactation: {
      title: "مخاطر قليلة أثناء الرضاعة",
      milk: "تجنّبي الثدي ومناطق الجلد اللي هيلمسها الرضيع.",
      sources: ["lactAzelaic"]
    }
  },
  {
    id: "hydrocortisone-topical",
    group: "skin",
    groupOrder: 5,
    ar: "هيدروكورتيزون",
    en: "Hydrocortisone 1% (Topical)",
    aliases: ["هيدروكورتيزون موضعي","ديرم ايد"],
    brands: [{ name: "DermAid", aliases: [] }],
    pregnancy: {
      category: "A",
      routeLabel: "كريم موضعي · DermAid 1%",
      sources: ["auDermAid","uktisTopicalSteroids"],
      review() {
        return {
          level: "info",
          title: "ممكن في الالتهاب الجلدي المناسب",
          description: "طبقة رفيعة على مساحة محدودة لأقصر مدة لازمة. راجعي لو المشكلة واسعة أو مستمرة."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً مع الاستخدام الموضعي",
      milk: "لو اتوصف للثدي، حطي الكريم بعد الرضعة ونضّفي الجلد قبل الرضعة اللي بعدها.",
      sources: ["lactHydrocortisoneTopical","spsCorticosteroids"]
    }
  },
  {
    id: "clotrimazole",
    group: "antifungals",
    groupOrder: 1,
    ar: "كلوتريمازول",
    en: "Clotrimazole",
    aliases: ["كانستين","كانستن"],
    brands: [{ name: "Canesten", aliases: [] }],
    pregnancy: {
      category: "A",
      routeLabel: "موضعي للجلد أو مهبلي",
      sources: ["tgaMaternity","cdcCandida"],
      review() {
        return {
          level: "info",
          title: "خيار موضعي للفطريات",
          description: "لفطريات المهبل أثناء الحمل، CDC بيوصي بأزول موضعي لمدة 7 أيام بعد تأكيد الحالة."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً وقت الرضاعة",
      milk: "الامتصاص قليل. لو اتوصف للثدي، شيلي الكريم الزايد قبل الرضعة.",
      sources: ["lactClotrimazole"]
    }
  },
  {
    id: "fluconazole",
    group: "antifungals",
    groupOrder: 2,
    ar: "فلوكونازول",
    en: "Fluconazole",
    aliases: ["ديفلوكان"],
    brands: [{ name: "Diflucan", aliases: [] }],
    pregnancy: {
      category: "D",
      routeLabel: "فموي",
      sources: ["tgaMaternity","cdcCandida"],
      review() {
        return {
          level: "warning",
          title: "يُتجنّب لفطريات المهبل أثناء الحمل",
          description: "لفطريات المهبل في الحمل، العلاج المفضّل أزول موضعي. العدوى الشديدة تحتاج قرار اختصاصي."
        };
      }
    },
    lactation: {
      title: "مقبول عادة لو الأم محتاجة علاج",
      milk: "اللي بيوصل للبن أقل من جرعات الرضّع العلاجية. الرضيع لو محتاج علاج، يتقيّم ويتعالج بشكل مستقل.",
      sources: ["lactFluconazole"]
    }
  },
  {
    id: "phenylephrine-oral",
    group: "respiratory",
    groupOrder: 4,
    ar: "فينيل إفرين",
    en: "Phenylephrine (Oral)",
    aliases: ["فينيل افرين","فينايـل إيفرين","فينايل ايفرين","فينيليفرين","Phenylephrine HCl"],
    brands: [],
    pregnancy: {
      category: "B2",
      routeLabel: "فموي، لأدوية البرد",
      sources: ["tgaMaternity","spsRhinitis","mtbPhenylephrine"],
      review() {
        return {
          level: "warning",
          title: "يُتجنّب لعلاج انسداد الأنف في الحمل",
          description: "راجعي مكونات أدوية البرد المركبة. المحلول الملحي خيار أولي للانسداد البسيط."
        };
      }
    },
    lactation: {
      level: "warning",
      title: "يفضّل بديل أثناء الرضاعة",
      milk: "ممكن يقلّل إدرار اللبن. بيانات البشر محدودة، وده مهم خصوصًا في بداية الرضاعة.",
      sources: ["lactPhenylephrine"]
    }
  },
  {
    id: "pseudoephedrine",
    group: "respiratory",
    groupOrder: 5,
    ar: "سودوإيفيدرين",
    en: "Pseudoephedrine",
    aliases: ["سودوافدرين","سودوافيدرين","بسودوافدرين"],
    brands: [],
    pregnancy: {
      category: "B2",
      routeLabel: "فموي",
      sources: ["tgaMaternity","spsRhinitis","mtbPseudoephedrine"],
      review() {
        return {
          level: "warning",
          title: "يُتجنّب لعلاج انسداد الأنف في الحمل",
          description: "يُتجنّب خصوصًا في أول 3 شهور. راجعي المكونات الفعالة في أدوية البرد المركبة."
        };
      }
    },
    lactation: {
      level: "warning",
      title: "يفضّل بديل أثناء الرضاعة",
      milk: "ممكن يقلّل إدرار اللبن حتى بعد جرعة واحدة، وممكن يسبب تهيّج عند بعض الرضّع.",
      sources: ["lactPseudoephedrine"]
    }
  },
  {
    id: "xylometazoline",
    group: "respiratory",
    groupOrder: 3,
    ar: "زيلوميتازولين",
    en: "Xylometazoline",
    aliases: ["Otrivine","Otrivin Adult"],
    brands: [{ name: "Otrivin", aliases: ["أوتريفين","اوتريفين","اتروفين"] }],
    pregnancy: {
      categoryStatus: "غير مذكور",
      routeLabel: "بخاخ أنف · Otrivin Adult",
      sources: ["auOtrivin","spsRhinitis"],
      review() {
        return {
          level: "warning",
          title: "يُمنع أثناء الحمل حسب نشرة Otrivin Adult",
          description: "النشرة الأسترالية بتوصي بعدم استخدام البخاخ ده أثناء الحمل. المحلول الملحي خيار أولي للانسداد البسيط."
        };
      }
    },
    lactation: {
      title: "ممكن لفترة قصيرة لو مطلوب",
      milk: "LactMed بيتوقع انتقال قليل جدًا للبن مع الاستخدام الموضعي. التزمي بمدة النشرة لتجنّب الاحتقان الارتدادي.",
      sources: ["lactXylometazoline","auOtrivin"]
    }
  },
  {
    id: "budesonide-nasal",
    group: "respiratory",
    groupOrder: 2,
    ar: "بوديزونيد بخاخ أنف",
    en: "Budesonide (Nasal)",
    aliases: ["رينوكورت","راينوكورت","بوديسونيد انفي"],
    brands: [{ name: "Rhinocort", aliases: [] }],
    pregnancy: {
      category: "A",
      routeLabel: "بخاخ أنف لحساسية الأنف",
      sources: ["tgaMaternity","spsRhinitis"],
      review() {
        return {
          level: "info",
          title: "ممكن لو الحساسية مستمرة",
          description: "بخاخ كورتيزون موضعي لحساسية الأنف. راجعي طريقة الاستخدام والمدة حسب الوصفة."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً وقت الرضاعة",
      milk: "الامتصاص من بخاخ الأنف قليل. NHS SPS بيسمح باستخدام الشكل الأنفي أثناء الرضاعة.",
      sources: ["spsCorticosteroids"]
    }
  },
  {
    id: "dextromethorphan",
    group: "respiratory",
    groupOrder: 6,
    ar: "ديكستروميثورفان",
    en: "Dextromethorphan",
    aliases: [],
    brands: [],
    pregnancy: {
      category: "A",
      routeLabel: "فموي، مادة واحدة",
      sources: ["tgaMaternity","mtbDextromethorphan"],
      review() {
        return {
          level: "info",
          title: "ممكن عند الحاجة للكحة الجافة",
          description: "البيانات المتاحة مطمئنة إجمالًا. لو محتاجة علاج للكحة، اختاري مستحضر بمادة واحدة ومن غير كحول."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً وقت الرضاعة",
      milk: "الكمية اللي بتوصل للبن قليلة جدًا بالجرعات المعتادة. اختاري مستحضر من غير كحول.",
      sources: ["lactDextromethorphan"]
    }
  },
  {
    id: "chlorpheniramine",
    group: "allergy",
    groupOrder: 6,
    ar: "كلورفينيرامين",
    en: "Chlorpheniramine",
    aliases: ["كلورفينامين","Chlorphenamine","بيريتون"],
    brands: [{ name: "Piriton", aliases: [] }],
    pregnancy: {
      category: "A",
      routeLabel: "فموي، مادة واحدة",
      sources: ["drugsChlorpheniramine","uktisChlorphenamine","spsRhinitis"],
      review() {
        return {
          level: "info",
          title: "ممكن لو محتاجة مضاد حساسية مُنوّم",
          description: "ممكن يسبب نعاس. عادةً يفضّل Loratadine أو Cetirizine لو مناسبين للحالة."
        };
      }
    },
    lactation: {
      title: "ممكن استخدامه لفترة قصيرة عند الحاجة",
      milk: "لو احتجتي مضاد حساسية مُنوّم، NHS SPS بيفضّل Chlorpheniramine. راقبي النعاس أو ضعف الرضاعة.",
      sources: ["lactChlorpheniramine","spsAntihistamines"]
    }
  },
  {
    id: "folic-acid",
    group: "supplements",
    groupOrder: 1,
    ar: "حمض الفوليك",
    en: "Folic Acid",
    aliases: ["فوليك اسيد","الفوليك","فيتامين ب9","Vitamin B9","Folate"],
    brands: [],
    pregnancy: {
      category: "A",
      routeLabel: "فموي",
      sources: ["tgaMaternity","nhsPrenatalVitamins","auFolate"],
      review() {
        return {
          level: "info",
          title: "للوقاية قبل الحمل وفي بدايته",
          description: "الوقاية المعتادة حسب NHS هي 400 mcg يوميًا من قبل الحمل لحد نهاية الأسبوع 12. الجرعة الأعلى في حالات الخطر وعلاج نقص الفولات يحددهم الطبيب."
        };
      }
    },
    lactation: {
      title: "مناسب أثناء الرضاعة",
      milk: "بيوصل للبن بكميات صغيرة. ممكن تستمري عليه لو موصوف لتعويض نقص الفولات.",
      sources: ["nhsLactFolate"]
    }
  },
  {
    id: "ferrous-sulfate",
    group: "supplements",
    groupOrder: 2,
    ar: "كبريتات الحديد",
    en: "Ferrous Sulfate",
    aliases: ["حديد","عنصر الحديد","Iron","Ferrous sulphate","الحديد العنصري","Elemental iron"],
    brands: [],
    pregnancy: {
      categoryStatus: "معفى كمكمّل",
      routeLabel: "حديد فموي",
      sources: ["tgaExempt","whoPrenatalIron","nhsFerrousSulfate","nhsPrenatalHeartburn"],
      review() {
        return {
          level: "info",
          title: "الوقاية وعلاج الأنيميا ليهم جرعات مختلفة",
          description: "قارني العبوات على أساس كمية الحديد العنصري. علاج أنيميا نقص الحديد بيتحدد حسب صورة الدم وFerritin. سيبي ساعتين بين الحديد ومضاد الحموضة."
        };
      }
    },
    lactation: {
      title: "مناسب أثناء الرضاعة",
      milk: "ممكن علاج نقص الحديد عند الأم خلال الرضاعة. لو الرضيع محتاج حديد، جرعته بتتحدد له بشكل مستقل.",
      sources: ["lactOralIron"]
    }
  },
  {
    id: "vitamin-d3",
    group: "supplements",
    groupOrder: 3,
    ar: "فيتامين د",
    en: "Vitamin D3",
    aliases: ["فيتامين دال","فيتامين د٣","Vitamin D","Colecalciferol","Cholecalciferol"],
    brands: [],
    pregnancy: {
      categoryStatus: "معفى كمكمّل",
      routeLabel: "فموي",
      sources: ["tgaExempt","nhsPrenatalVitamins","spsVitaminD"],
      review() {
        return {
          level: "info",
          title: "الوقاية تختلف عن علاج نقص Vitamin D",
          description: "جرعة الوقاية تُراجع حسب الإرشادات المحلية وعوامل الخطورة. علاج النقص المثبت له جرعة ومتابعة حسب الحالة. راجعي إجمالي Vitamin D لو فيه مكمل حمل تاني."
        };
      }
    },
    lactation: {
      title: "مناسب أثناء الرضاعة",
      milk: "الجرعة المعتادة للأم ما تكفيش تغطي احتياج الرضيع من Vitamin D. مكمل الرضيع يُعطى حسب الإرشادات المحلية.",
      sources: ["lactVitaminD"]
    }
  },
  {
    id: "gaviscon-dual-action-liquid",
    group: "digestive",
    groupOrder: 9,
    ar: "ألجينات الصوديوم ومضادات الحموضة",
    en: "Sodium Alginate Combination",
    aliases: ["جافيسكون","جافسكون","جيفيسكون","الجافيسكون","Gaviscon Double Action","ارتجاع","حموضة"],
    brands: [{ name: "Gaviscon Dual Action", aliases: ["Gaviscon Dual Action Liquid"] }],
    pregnancy: {
      categoryStatus: "غير مذكور",
      routeLabel: "أكياس سائلة · Gaviscon Dual Action",
      sources: ["tgaGavisconDual","auGavisconDual","nhsPrenatalHeartburn"],
      review() {
        return {
          level: "info",
          title: "خيار للحموضة والارتجاع في الحمل",
          description: "التركيبة دي فيها Sodium Alginate وSodium Bicarbonate وCalcium Carbonate. سيبي ساعتين بينها وبين الحديد أو Folic Acid. راجعي محتوى الصوديوم لو موصوف لكِ تقليل الملح."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً أثناء الرضاعة",
      milk: "تركيبات الـalginate ومضادات الحموضة ممكن تُستخدم أثناء الرضاعة. طابقي المكوّنات مع العبوة.",
      sources: ["spsLactHeartburn"]
    }
  },
  {
    id: "calcium-carbonate-antacid",
    group: "digestive",
    groupOrder: 10,
    ar: "كربونات الكالسيوم للحموضة",
    en: "Calcium Carbonate (Antacid)",
    aliases: ["كربونات الكالسيوم","كالسيوم كربونات","حموضة","Tums","تامز"],
    brands: [],
    pregnancy: {
      categoryStatus: "غير مذكور",
      routeLabel: "فموي، كمضاد حموضة",
      sources: ["mtbCalciumCarbonate","nhsPrenatalHeartburn"],
      review() {
        return {
          level: "info",
          title: "خيار للحموضة عند الحاجة",
          description: "التزمي بجرعة العبوة وراجعي إجمالي الكالسيوم لو بتاخدي مكمل تاني. سيبي ساعتين بينه وبين الحديد أو Folic Acid."
        };
      }
    },
    lactation: {
      title: "مناسب عادةً أثناء الرضاعة",
      milk: "استخدام مضاد الحموضة بالجرعات المعتادة مقبول أثناء الرضاعة.",
      sources: ["lactAntacids","spsLactHeartburn"]
    }
  }
];

function reviewSystemicNsaid(week) {
  if (week >= 28) {
    return {
      level: "warning",
      title: "يُمنع في الثلث الأخير",
      description: "يزيد خطر غلق القناة الشريانية في الجنين ومضاعفات تانية. راجعي الطبيب لاختيار بديل."
    };
  }
  if (week >= 20) {
    return {
      level: "warning",
      title: "يُتجنّب من الأسبوع 20",
      description: "الاستخدام يحتاج توجيه طبي بسبب خطر التأثير على كُلى الجنين وقلة السائل الأمنيوسي."
    };
  }
  return {
    level: "warning",
    title: "راجعي الطبيب قبل الاستخدام",
    description: "قرار استخدام مضاد الالتهاب في الحمل حسب السبب وأسبوع الحمل."
  };
}

function readNumber(value) {
  const normalized = String(value ?? "").trim()
    .replace(/[٠-٩۰-۹]/g, digit => "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹".indexOf(digit) % 10)
    .replace(/[٫,]/g, ".");
  return /^\d+(?:\.\d+)?$/.test(normalized) ? Number(normalized) : NaN;
}

function estimatedWeight(months) {
  if (!Number.isInteger(months) || months < 1 || months > 155) return null;
  if (months < 12) return (months + 9) / 2;
  return 8 + Math.floor(months / 12) * 2;
}

function pediatricDose(rule, age, weight, strength) {
  const band = rule.doseBands?.find(item => age <= item.maxAgeMonths);
  const count = rule.dosesPerDay ?? rule.maxDoses;
  const allowedDaily = Math.min(
    rule.maxMgPerDay ?? Infinity,
    rule.maxMgPerKgPerDay === undefined ? Infinity : weight * rule.maxMgPerKgPerDay
  );
  const dailyTarget = rule.mgPerKgPerDay === undefined ? undefined : weight * rule.mgPerKgPerDay;
  const target = band?.mg ?? rule.fixedMgPerDose ?? (dailyTarget === undefined ? weight * rule.mgPerKg : dailyTarget / count);
  const mg = Math.min(target, rule.maxMgPerDose ?? Infinity, allowedDaily / count);
  const dailyMg = band?.maxMgPerDay ?? Math.min(mg * count, allowedDaily);
  return { mg, ml: strength?.ml ? mg / (strength.mg / strength.ml) : null, dailyMg };
}

function pediatricDoseOptions(rule, age, weight, strength) {
  const weightTier = rule.fixedDoseFromWeight;
  if (weightTier && weight >= weightTier.kg) {
    return {
      range: weightTier.mgPerDose,
      unit: "mg/dose",
      doses: weightTier.mgPerDose.map(fixedMgPerDose =>
        pediatricDose({ ...rule, fixedMgPerDose }, age, weight, strength))
    };
  }
  const range = rule.mgPerKgPerDayRange;
  if (range) {
    return {
      range,
      unit: "mg/kg/day",
      doses: range.map(mgPerKgPerDay =>
        pediatricDose({ ...rule, mgPerKgPerDay }, age, weight, strength))
    };
  }
  return { doses: [pediatricDose(rule, age, weight, strength)] };
}

function pediatricDoseDisplay(rule, age, weight, strength) {
  const step = rule.weightStepKg;
  const dosingWeight = step ? Math.floor(weight / step) * step : weight;
  if (rule.doseUnit === "labeledSuppositories") {
    const quantity = rule.quantity ?? 1;
    const mg = quantity * strength.mg;
    return { doses: [{ quantity, mg, dailyMg: mg * rule.maxDoses }], unitLabel: "تحميلة" };
  }

  const calculation = pediatricDoseOptions(rule, age, dosingWeight, strength);

  if (rule.route === "IV") {
    const doses = calculation.doses.map(dose => ({ ...dose, quantity: dose.mg }));
    return { ...calculation, doses, unitLabel: "mg" };
  }

  if (rule.doseUnit === "suppositories") {
    // Only allow whole suppositories inside both bounds of the prescribed interval.
    const [lower, upper] = calculation.doses;
    const minimum = Math.ceil(lower.mg / strength.mg - 1e-9);
    const maximum = Math.floor(upper.mg / strength.mg + 1e-9);
    if (minimum > maximum || maximum < 1) return null;
    const doses = [Math.max(1, minimum), maximum].map(quantity => ({
      quantity,
      mg: quantity * strength.mg,
      dailyMg: quantity * strength.mg * rule.dosesPerDay
    }));
    return { ...calculation, doses, unitLabel: "لبوسة" };
  }

  if (rule.doseUnit === "drops") {
    const doses = calculation.doses.map(dose => ({
      ...dose,
      quantity: Math.round(dose.ml * strength.dropsPerMl)
    }));
    return { ...calculation, doses, unitLabel: "نقطة" };
  }

  const volumes = calculation.doses.map(dose => dose.ml);
  const exactDose = rule.doseBands || rule.fixedMgPerDose !== undefined;
  const roundingCeiling = rule.roundingCeilingMgPerDose;
  const count = rule.dosesPerDay ?? rule.maxDoses;
  const strengthMgPerMl = strength.mg / strength.ml;
  const maxRoundingVolume = roundingCeiling === undefined ? 0 : Math.min(
    roundingCeiling,
    rule.maxMgPerDose ?? Infinity,
    (rule.maxMgPerDay ?? Infinity) / count,
    (rule.maxMgPerKgPerDay ?? Infinity) * dosingWeight / count
  ) / strengthMgPerMl;
  const quantities = exactDose ? volumes : measurableVolumes(volumes, maxRoundingVolume);
  const doses = calculation.doses.map((dose, index) => {
    const quantity = quantities[index];
    const dailyMg = roundingCeiling !== undefined && quantity !== dose.ml
      ? quantity * strengthMgPerMl * count
      : dose.dailyMg;
    return { ...dose, quantity, dailyMg };
  });
  return { ...calculation, doses, unitLabel: "mL" };
}

function measurableVolumes(volumes, maxRoundingVolume = 0) {
  if (volumes.some(ml => !Number.isFinite(ml) || ml <= 0)) return volumes;

  const halfMl = 0.5;
  const maxRelativeChange = 0.05;
  const [lower, upper] = volumes;
  const roundDown = ml => Math.floor(ml / halfMl + 1e-9) * halfMl;
  const rounded = upper === undefined || lower === upper
    ? volumes.map(ml => {
      const nearest = Math.round(ml / halfMl) * halfMl;
      return nearest <= maxRoundingVolume + 1e-9 ? nearest : roundDown(ml);
    })
    : [Math.ceil(lower / halfMl - 1e-9) * halfMl, roundDown(upper)];

  // Keep numeric bounds intact when half-milliliter marks do not fit the dose.
  if (rounded[0] > rounded.at(-1)) return volumes;
  const fits = rounded.every((ml, index) => ml > 0
    && Math.abs(ml - volumes[index]) <= volumes[index] * maxRelativeChange + 1e-9);
  return fits ? rounded : volumes;
}

function labeledSuppositoryBand(strength, age, weight) {
  return strength.labeledBands.find(band => age >= band.minAge && age <= band.maxAge
    && weight >= band.minWeight && weight <= band.maxWeight);
}
