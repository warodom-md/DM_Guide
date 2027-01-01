// Thai CPG 2566 Clinical Guidelines Data & Protocols
const guidelinesData = {
  // 1. T2D Treatment Algorithm (CPG 2566 แผนภูมิที่ 1 และ 2)
  startingAlgorithm: {
    titleEn: 'Type 2 Diabetes Pharmacotherapy Algorithm (CPG 2566)',
    titleTh: 'ขั้นตอนการรักษาโรคเบาหวานชนิดที่ 2 ในผู้ใหญ่ (แผนภูมิที่ 1 และ 2)',
    descriptionTh: 'แนวทางเวชปฏิบัติสำหรับโรคเบาหวาน พ.ศ. 2566 โดยราชวิทยาลัยอายุรแพทย์ฯ และสมาคมโรคเบาหวานแห่งประเทศไทยฯ',
    comorbidities: [
      { key: 'ascvd', labelTh: 'โรคหัวใจและหลอดเลือด (ASCVD)', labelEn: 'Atherosclerotic CVD (CAD, MI, Stroke/TIA, PAD)', descTh: 'เคยเป็นกล้ามเนื้อหัวใจขาดเลือด หลอดเลือดสมองตีบ หรือหลอดเลือดส่วนปลายตีบ' },
      { key: 'hf', labelTh: 'โรคหัวใจล้มเหลว (Heart Failure)', labelEn: 'Heart Failure (HFrEF / HFpEF)', descTh: 'ภาวะหัวใจล้มเหลวทั้งชนิดบีบตัวลดลงและปกติ (NYHA II-IV)' },
      { key: 'ckd', labelTh: 'โรคไตเรื้อรัง (CKD)', labelEn: 'Chronic Kidney Disease (eGFR < 60 or UACR ≥ 200 mg/g; CPG text p. 82: ≥ 300)', descTh: 'eGFR < 60 มล./นาที/1.73 ตร.ม. และ/หรือ มีโปรตีนไข่ขาวรั่วในปัสสาวะ UACR ≥ 200 มก./กรัม (ตามแผนภูมิที่ 2; เนื้อหาหน้า 82 ระบุ ≥ 300 มก./กรัม)' },
      { key: 'obesity', labelTh: 'โรคอ้วนรุนแรง (BMI ≥ 30 kg/m²)', labelEn: 'Severe Obesity (BMI ≥ 30 kg/m²)', descTh: 'ดัชนีมวลกายตั้งแต่ 30 กก./ตร.ม. ขึ้นไป' }
    ],
    glycemicTiers: [
      {
        tier: 1,
        conditionTh: 'FPG < 160 มก./ดล. หรือ A1C < 8.0%',
        conditionEn: 'FPG < 160 mg/dL or A1C < 8.0%',
        actionTh: 'ปรับเปลี่ยนพฤติกรรมชีวิต (Lifestyle modification) เน้นโภชนบำบัด การออกกำลังกาย เรียนรู้โรคเบาหวานและการดูแลตนเอง ไม่เกิน 3 เดือน หากยังควบคุมไม่ได้ตามเป้าหมาย ให้เริ่มรักษาด้วยยา Metformin',
        actionEn: 'Lifestyle modification up to 3 months. If glycemic targets not achieved, initiate Metformin monotherapy.'
      },
      {
        tier: 2,
        conditionTh: 'FPG 160-199 มก./ดล. หรือ A1C 8.0-8.9%',
        conditionEn: 'FPG 160-199 mg/dL or A1C 8.0-8.9%',
        actionTh: 'เริ่มยา Metformin ทันที พร้อมกับการปรับเปลี่ยนพฤติกรรมชีวิต (หากมีข้อห้ามใช้ Metformin ให้เลือก SU, TZD, DPP-4i, SGLT2i, GLP-1 RA, AGI หรือ Repaglinide)',
        actionEn: 'Initiate Metformin immediately alongside lifestyle modification. (Alternative 1st line if Metformin intolerant: SU, TZD, DPP-4i, SGLT2i, GLP-1 RA, AGI, or Glinide).'
      },
      {
        tier: 3,
        conditionTh: 'FPG ≥ 200 มก./ดล. หรือ A1C ≥ 9.0% (พิจารณาเริ่ม 2 ชนิดได้)',
        conditionEn: 'FPG ≥ 200 mg/dL or A1C ≥ 9.0% (may start two drugs)',
        actionTh: 'พิจารณาเริ่มยาเม็ดลดน้ำตาล 2 ชนิดพร้อมกันตั้งแต่แรก (Dual combination therapy): Metformin + Sulfonylurea หรือ Metformin + TZD (หรือทางเลือก DPP-4i, SGLT2i, AGI, Repaglinide, Basal insulin, GLP-1 RA)',
        actionEn: 'Consider initiating Dual Combination Therapy from diagnosis: Metformin + Sulfonylurea or Metformin + TZD (Alternative 2nd agent: DPP-4i, SGLT2i, AGI, repaglinide, basal insulin, GLP-1 RA).'
      },
      {
        tier: 4,
        conditionTh: 'FPG ≥ 300 มก./ดล. หรือ A1C ≥ 10.0% ร่วมกับมีอาการจากน้ำตาลในเลือดสูงชัดเจน',
        conditionEn: 'FPG ≥ 300 mg/dL or A1C ≥ 10.0% WITH symptomatic hyperglycemia',
        actionTh: 'ให้ยาเม็ดลดน้ำตาล (± GLP-1 analog) ร่วมกับการฉีดอินซูลิน NPH ก่อนนอน (21.00-23.00 น.) หรือ LAA หรือ ULAA หรือร่วมกับการฉีด premixed human insulin หรือ premixed insulin analog วันละ 1-2 ครั้ง ก่อนอาหารเช้า และ/หรือ เย็น',
        actionEn: 'Oral glucose-lowering drugs (± GLP-1 analog) plus insulin: bedtime NPH (21:00-23:00) or LAA or ULAA, or premixed human insulin or premixed insulin analog 1-2 times daily before breakfast and/or dinner.'
      }
    ]
  },

  // Thai CPG 2566 first, then ADA/EASD 2026 and ADA 2027: [English, Thai] per guideline
  compare: [
    { topicEn: 'A1C goal, most adults', topicTh: 'เป้าหมาย A1C ในผู้ใหญ่ส่วนใหญ่', thai: ['< 7.0%; strict control < 6.5%', '< 7.0%; คุมเข้มงวด < 6.5%'], easd: ['About 6.5-7% or lower', 'ประมาณ 6.5-7% หรือต่ำกว่า'], ada: ['< 7%; lower (such as < 6.5%) if safe for the patient', '< 7%; ต่ำกว่านี้ได้ (เช่น < 6.5%) หากปลอดภัยสำหรับผู้ป่วย'] },
    { topicEn: 'A1C goal, older or frail', topicTh: 'เป้าหมาย A1C ในผู้สูงอายุหรือเปราะบาง', thai: ['Healthy: 7.0-7.5%. Intermediate: < 8%. Very complex: no number; avoid hypoglycaemia and symptoms of high glucose', 'สุขภาพดี: 7.0-7.5% ซับซ้อนปานกลาง: < 8% ซับซ้อนมาก: ไม่กำหนดตัวเลข เน้นเลี่ยงน้ำตาลต่ำและอาการจากน้ำตาลสูง'], easd: ['Less strict if limited life expectancy, advanced complications or frailty; no number given', 'ผ่อนปรนหากอายุขัยจำกัด มีภาวะแทรกซ้อนมาก หรือเปราะบาง; ไม่ได้ให้ตัวเลข'], ada: ['Healthy: < 7.0-7.5%. Complex: < 8.0%. Very complex: do not rely on A1C; avoid hypoglycaemia and symptoms of high glucose', 'สุขภาพดี: < 7.0-7.5% ซับซ้อน: < 8.0% ซับซ้อนมาก: ไม่ยึดค่า A1C เน้นเลี่ยงน้ำตาลต่ำและอาการจากน้ำตาลสูง'] },
    { topicEn: 'Glucose goal, most adults (mg/dL)', topicTh: 'เป้าหมายน้ำตาลในผู้ใหญ่ส่วนใหญ่ (มก./ดล.)', thai: ['Before meals 80-130; peak after meals < 180', 'ก่อนอาหาร 80-130; สูงสุดหลังอาหาร < 180'], easd: ['N/A: no figure found in this report', 'N/A: ไม่พบตัวเลขในรายงานนี้'], ada: ['Before meals 80-130; peak after meals < 180', 'ก่อนอาหาร 80-130; สูงสุดหลังอาหาร < 180'] },
    { topicEn: 'How often to check A1C', topicTh: 'ความถี่ในการตรวจ A1C', thai: ['At goal: at least 2 times a year. Not at goal or treatment changed: at least 4 times a year', 'ถึงเป้าหมาย: อย่างน้อยปีละ 2 ครั้ง ยังไม่ถึงเป้าหมายหรือปรับยา: อย่างน้อยปีละ 4 ครั้ง'], easd: ['N/A: no figure found in this report', 'N/A: ไม่พบตัวเลขในรายงานนี้'], ada: ['At least 2 times a year; more often (such as every 3 months) if not at goal or treatment changed', 'อย่างน้อยปีละ 2 ครั้ง; ถี่ขึ้น (เช่น ทุก 3 เดือน) หากยังไม่ถึงเป้าหมายหรือปรับยา'] },
    { topicEn: 'First drug, no heart or kidney disease', topicTh: 'ยาตัวแรก เมื่อไม่มีโรคหัวใจหรือโรคไต', thai: ['Metformin. If A1C < 8% and FPG < 160: lifestyle change first, up to 3 months. BMI ≥ 30: GLP-1 RA or SGLT2 inhibitor', 'Metformin หาก A1C < 8% และ FPG < 160: ปรับพฤติกรรมก่อน ไม่เกิน 3 เดือน BMI ≥ 30: GLP-1 RA หรือ SGLT2 inhibitor'], easd: ['SGLT2 inhibitor or GLP-1-based therapy considered first, chosen by heart and kidney risk; metformin may be used with them', 'พิจารณา SGLT2 inhibitor หรือยากลุ่ม GLP-1 ก่อน โดยเลือกตามความเสี่ยงหัวใจและไต; ใช้ร่วมกับ Metformin ได้'], ada: ['SGLT2 inhibitor or GLP-1-based therapy early. Metformin is generally third-line; earlier if those do not suit, and a lower-cost choice when cost is a barrier', 'ใช้ SGLT2 inhibitor หรือยากลุ่ม GLP-1 ตั้งแต่ระยะแรก Metformin โดยทั่วไปเป็นลำดับที่สาม; ใช้ก่อนได้หากยาสองกลุ่มนี้ไม่เหมาะ และเป็นทางเลือกราคาต่ำเมื่อมีข้อจำกัดด้านค่าใช้จ่าย'] },
    { topicEn: 'Heart or vessel disease (ASCVD)', topicTh: 'โรคหัวใจและหลอดเลือด (ASCVD)', thai: ['GLP-1 RA or SGLT2 inhibitor', 'GLP-1 RA หรือ SGLT2 inhibitor'], easd: ['GLP-1-based therapy or SGLT2 inhibitor with proven benefit', 'ยากลุ่ม GLP-1 หรือ SGLT2 inhibitor ที่มีหลักฐานว่าได้ประโยชน์'], ada: ['GLP-1-based therapy or SGLT2 inhibitor with proven benefit, whatever the A1C', 'ยากลุ่ม GLP-1 หรือ SGLT2 inhibitor ที่มีหลักฐานว่าได้ประโยชน์ ไม่ขึ้นกับค่า A1C'] },
    { topicEn: 'Heart failure', topicTh: 'หัวใจล้มเหลว', thai: ['SGLT2 inhibitor', 'SGLT2 inhibitor'], easd: ['SGLT2 inhibitor; add semaglutide or tirzepatide for symptoms if HFpEF with obesity', 'SGLT2 inhibitor; หากเป็น HFpEF ร่วมกับโรคอ้วน ใช้ semaglutide หรือ tirzepatide เพื่อลดอาการ'], ada: ['SGLT2 inhibitor, whatever the A1C; GLP-1-based therapy with proven benefit if HFpEF with obesity', 'SGLT2 inhibitor ไม่ขึ้นกับค่า A1C; หากเป็น HFpEF ร่วมกับโรคอ้วน ใช้ยากลุ่ม GLP-1 ที่มีหลักฐานว่าได้ประโยชน์'] },
    { topicEn: 'Chronic kidney disease', topicTh: 'โรคไตเรื้อรัง (CKD)', thai: ['eGFR < 60 or UACR ≥ 200: SGLT2 inhibitor first; GLP-1 RA if it cannot be used', 'eGFR < 60 หรือ UACR ≥ 200: SGLT2 inhibitor ก่อน; GLP-1 RA หากใช้ไม่ได้'], easd: ['SGLT2 inhibitor whatever the UACR, continued until kidney replacement therapy; also GLP-1-based therapy', 'SGLT2 inhibitor ไม่ขึ้นกับค่า UACR ใช้ต่อจนถึงการบำบัดทดแทนไต; ใช้ยากลุ่ม GLP-1 ด้วย'], ada: ['eGFR 20-60 and/or albuminuria: SGLT2 inhibitor or GLP-1 RA with proven benefit. eGFR < 30: GLP-1 RA preferred for glucose control', 'eGFR 20-60 และ/หรือมี albuminuria: SGLT2 inhibitor หรือ GLP-1 RA ที่มีหลักฐานว่าได้ประโยชน์ eGFR < 30: เลือก GLP-1 RA เพื่อคุมน้ำตาล'] },
    { topicEn: 'Start with two drugs', topicTh: 'เริ่มยา 2 ชนิดพร้อมกัน', thai: ['Consider if A1C ≥ 9% or FPG ≥ 200', 'พิจารณาหาก A1C ≥ 9% หรือ FPG ≥ 200'], easd: ['SGLT2 inhibitor plus GLP-1-based therapy may be considered in CVD, CKD or high risk, whatever the A1C', 'อาจพิจารณา SGLT2 inhibitor ร่วมกับยากลุ่ม GLP-1 ใน CVD, CKD หรือเสี่ยงสูง ไม่ขึ้นกับค่า A1C'], ada: ['Consider if A1C is 1.5-2.0% above goal, or in CVD or high CV risk whatever the A1C', 'พิจารณาหาก A1C สูงกว่าเป้าหมาย 1.5-2.0% หรือมี CVD หรือเสี่ยง CVD สูง ไม่ขึ้นกับค่า A1C'] },
    { topicEn: 'Start insulin', topicTh: 'เริ่มอินซูลิน', thai: ['A1C ≥ 10% or FPG ≥ 300, with symptoms of high glucose: insulin plus tablets', 'A1C ≥ 10% หรือ FPG ≥ 300 ร่วมกับมีอาการจากน้ำตาลสูง: อินซูลินร่วมกับยาเม็ด'], easd: ['Basal insulin when indicated, usually after GLP-1-based therapy; no A1C cut-off found', 'Basal insulin เมื่อมีข้อบ่งชี้ มักให้หลังยากลุ่ม GLP-1; ไม่พบเกณฑ์ A1C'], ada: ['Consider if symptoms, A1C > 10% or glucose ≥ 300. Otherwise GLP-1-based therapy is preferred to insulin', 'พิจารณาหากมีอาการ หรือ A1C > 10% หรือน้ำตาล ≥ 300 นอกนั้นเลือกยากลุ่ม GLP-1 ก่อนอินซูลิน'] },
    { topicEn: 'Blood pressure goal (mmHg)', topicTh: 'เป้าหมายความดันโลหิต (มม.ปรอท)', thai: ['< 130/80', '< 130/80'], easd: ['N/A: no figure found in this report', 'N/A: ไม่พบตัวเลขในรายงานนี้'], ada: ['< 130/80; systolic < 120 encouraged if high heart or kidney risk', '< 130/80; สนับสนุนให้ซิสโตลิก < 120 หากเสี่ยงโรคหัวใจหรือไตสูง'] },
    { topicEn: 'LDL-C goal (mg/dL)', topicTh: 'เป้าหมาย LDL-C (มก./ดล.)', thai: ['Age 40-75: heart disease or stroke < 55; 2 or more CV risk factors < 70. Age 20-40 with 2 or more risk factors < 100', 'อายุ 40-75 ปี: มีโรคหัวใจหรือหลอดเลือดสมอง < 55; มีปัจจัยเสี่ยง CVD ≥ 2 ข้อ < 70 อายุ 20-40 ปีที่มีปัจจัยเสี่ยง ≥ 2 ข้อ < 100'], easd: ['N/A: no figure found in this report', 'N/A: ไม่พบตัวเลขในรายงานนี้'], ada: ['ASCVD < 55. Age 40-75: 10-year risk ≥ 10% or added risk factors < 70; otherwise < 100', 'ASCVD < 55 อายุ 40-75 ปี: ความเสี่ยง 10 ปี ≥ 10% หรือมีปัจจัยเสี่ยงเพิ่ม < 70; นอกนั้น < 100'] },
  ],

  // 2. Insulin Reference & Pharmacokinetics (CPG 2566 ตารางที่ 2 หน้า 80)
  insulinsTable: [
    {
      categoryTh: 'ฮิวแมนอินซูลินออกฤทธิ์สั้น (Regular human insulin, RI)',
      categoryEn: 'Short-acting human insulin (Regular, RI)',
      brands: 'Actrapid HM, Humulin R, Biosulin R, Insugen R, Winsulin R',
      onset: '30 - 45 นาที',
      peak: '2 - 3 ชั่วโมง',
      duration: '4 - 8 ชั่วโมง',
      notesTh: 'ใช้หยดเข้าหลอดเลือดดำในการรักษา DKA/HHS (หน้า 142)',
      notesEn: 'Given by IV infusion in DKA/HHS (p. 142)'
    },
    {
      categoryTh: 'ฮิวแมนอินซูลินออกฤทธิ์ปานกลาง (Insulin Isophane Suspension, NPH)',
      categoryEn: 'Intermediate-acting human insulin (NPH / Isophane)',
      brands: 'Insulatard HM, Humulin N, Biosulin N, Insugen N, Winsulin N',
      onset: '2 - 4 ชั่วโมง',
      peak: '4 - 8 ชั่วโมง',
      duration: '10 - 16 ชั่วโมง',
      notesTh: 'ฉีดก่อนนอน 21.00-23.00 น. หรือเช้าและก่อนนอน (หน้า 83, 85)',
      notesEn: 'Bedtime, 21:00-23:00, or morning and bedtime (p. 83, 85)'
    },
    {
      categoryTh: 'ฮิวแมนอินซูลินผสมสำเร็จรูป (Premixed human insulin 30/70)',
      categoryEn: 'Premixed human insulin (30% RI + 70% NPH)',
      brands: 'Mixtard 30 HM, Humulin 70/30, Biosulin 30:70, Insugen 30/70, Winsulin 30/70',
      onset: '30 - 60 นาที',
      peak: '2 และ 8 ชั่วโมง',
      duration: '12 - 20 ชั่วโมง',
      notesTh: 'ฉีดวันละ 1-2 ครั้งก่อนอาหารเช้าและ/หรือเย็น ปรับขนาดอินซูลินแต่ละชนิดแยกกันไม่ได้ (หน้า 80, 84)',
      notesEn: 'Once or twice daily before breakfast and/or dinner; the two insulins cannot be adjusted separately (p. 80, 84)'
    },
    {
      categoryTh: 'อินซูลินอะนาล็อกออกฤทธิ์เร็ว (Rapid-acting insulin analog, RAA)',
      categoryEn: 'Rapid-acting insulin analog (RAA: Aspart, Lispro, Glulisine)',
      brands: 'Humalog (Lispro), NovoRapid (Aspart), Apidra (Glulisine)',
      onset: 'Lispro 5-15 นาที / Aspart, Glulisine 10-20 นาที',
      peak: '1 - 2 ชั่วโมง',
      duration: '3 - 4 ชั่วโมง',
      notesTh: 'ฉีดก่อนอาหารร่วมกับ basal insulin (basal-bolus หรือ basal-plus) (หน้า 83)',
      notesEn: 'Before meals with basal insulin (basal-bolus or basal-plus) (p. 83)'
    },
    {
      categoryTh: 'อินซูลินอะนาล็อกออกฤทธิ์ยาว (Long-acting insulin analog, LAA)',
      categoryEn: 'Long-acting insulin analog (LAA: Glargine U100, Detemir)',
      brands: 'Lantus, Glaritus, Semglee (Glargine U100) / Levemir (Detemir)',
      onset: '2 ชั่วโมง',
      peak: 'ไม่มีพีค (Peakless / Flat)',
      duration: 'Glargine U100: 24 ชั่วโมง / Detemir: 18 - 24 ชั่วโมง',
      notesTh: 'ฉีดตอนเย็นหรือก่อนนอน (glargine U100 ฉีดก่อนอาหารเช้าได้) ใช้แทน NPH ได้เมื่อน้ำตาลต่ำบ่อย (หน้า 83)',
      notesEn: 'Evening or bedtime (glargine U100 can be given before breakfast); can replace NPH when hypoglycaemia is frequent (p. 83)'
    },
    {
      categoryTh: 'อินซูลินอะนาล็อกออกฤทธิ์ยาวพิเศษ (Ultra-long-acting insulin analog, ULAA)',
      categoryEn: 'Ultra-long-acting insulin analog (ULAA: Degludec, Glargine U300)',
      brands: 'Tresiba (Degludec) / Toujeo (Glargine U300)',
      onset: '6 ชั่วโมง',
      peak: 'ไม่มีพีค (Peakless)',
      duration: 'Degludec: 24 - 36+ ชั่วโมง / Toujeo: 24 - 30 ชั่วโมง',
      notesTh: 'ฉีดวันละครั้งเวลาเดิม เลื่อนได้ไม่เกิน 8-16 ชม. (degludec) และ 3 ชม. (glargine U300) (หน้า 83)',
      notesEn: 'Once daily at the same time; may shift by up to 8-16 h (degludec) or 3 h (glargine U300) (p. 83)'
    },
    {
      categoryTh: 'อินซูลินอะนาล็อกผสมสำเร็จรูป (Biphasic insulin analogue)',
      categoryEn: 'Premixed insulin analog (Biphasic analog)',
      brands: 'NovoMix 30, Humalog Mix 25, Humalog Mix 50, Ryzodeg 70/30',
      onset: '10 - 20 นาที',
      peak: '1 และ 8 ชั่วโมง (Ryzodeg: 1 ชม.)',
      duration: 'NovoMix/Humalog Mix: 12-20 ชม. / Ryzodeg: 24-36 ชม.',
      notesTh: 'ฉีดวันละ 1-2 ครั้งก่อนอาหารเช้าและ/หรือเย็น (หน้า 84)',
      notesEn: 'Once or twice daily before breakfast and/or dinner (p. 84)'
    }
  ],

  // 3. GLP-1 Analogs & Fixed Ratio Combinations (CPG 2566 ตารางที่ 3 หน้า 81)
  // CPG 2566 Table 3 (p. 81): half-life, therapeutic dose and frequency only (start and titration steps are on the drug cards, from the labels)
  glp1Table: [
    { name: 'Liraglutide (Victoza)', halfLife: '13 ชั่วโมง', dose: '1.2 และ 1.8 มก.', frequency: 'วันละครั้ง' },
    { name: 'Dulaglutide (Trulicity)', halfLife: '4.5 - 4.7 วัน', dose: '1.5 มก.', frequency: 'สัปดาห์ละครั้ง' },
    { name: 'Semaglutide (Ozempic)', halfLife: '7 วัน', dose: '0.5 และ 1.0 มก.', frequency: 'สัปดาห์ละครั้ง' },
    { name: 'Lixisenatide (มีเฉพาะในยาผสมกับ insulin glargine U100)', halfLife: '3 ชั่วโมง', dose: '10-20 mcg', frequency: 'วันละครั้ง' },
    { name: 'Oral semaglutide (Rybelsus)', halfLife: '152 ชั่วโมง', dose: '7 และ 14 มก.', frequency: 'วันละครั้ง' },
    { name: 'Soliqua 100/50 และ 100/33 (insulin glargine 100 U/mL + lixisenatide 50 หรือ 33 mcg/mL)', halfLife: 'N/A', dose: 'ปรับตามขนาดอินซูลินที่ต้องการและให้ได้ GLP-1 analog ในขนาดที่ใช้รักษา', frequency: 'วันละครั้ง' },
    { name: 'Xultophy (insulin degludec 100 U/mL + liraglutide 3.6 mg/mL)', halfLife: 'N/A', dose: 'ปรับตามขนาดอินซูลินที่ต้องการและให้ได้ GLP-1 analog ในขนาดที่ใช้รักษา', frequency: 'วันละครั้ง' }
  ],

  // 4. CKD Renal Dosing Protocol (CPG 2566 ตารางที่ 2 หน้า 98)
  ckdDosingTable: [
    { class: 'Biguanides', drug: 'Metformin', ckd3: 'eGFR 30-45: ไม่เกิน 1,000 มก./วัน ติดตาม eGFR ทุก 3-6 เดือน', ckd4: 'eGFR < 30: ห้ามใช้เด็ดขาด', ckd5_hd: 'ห้ามใช้เด็ดขาด', sideEffect: 'Lactic acidosis' },
    { class: 'Sulfonylurea', drug: 'Glibenclamide', ckd3: 'ไม่ควรใช้ในโรคไตระยะที่ 3', ckd4: 'ห้ามใช้ในโรคไตระยะที่ 4 (eGFR < 30)', ckd5_hd: 'ห้ามใช้เด็ดขาด', sideEffect: 'น้ำตาลต่ำรุนแรง น้ำหนักเพิ่ม' },
    { class: 'Sulfonylurea', drug: 'Glipizide', ckd3: 'ไม่ต้องปรับขนาดยา', ckd4: 'ไม่ต้องปรับขนาดยา (ระวังน้ำตาลต่ำ)', ckd5_hd: 'หลีกเลี่ยงใน 5D (Hemodialysis)', sideEffect: 'น้ำตาลต่ำ น้ำหนักเพิ่ม' },
    { class: 'Sulfonylurea', drug: 'Gliclazide / MR', ckd3: 'ไม่ต้องปรับขนาดยา', ckd4: 'ไม่ต้องปรับขนาดยา (ระวังน้ำตาลต่ำ)', ckd5_hd: 'หลีกเลี่ยงใน 5D (Hemodialysis)', sideEffect: 'น้ำตาลต่ำ น้ำหนักเพิ่ม' },
    { class: 'Sulfonylurea', drug: 'Glimepiride', ckd3: 'เริ่มขนาดต่ำ 1 มก. วันละครั้ง', ckd4: 'ห้ามใช้ในโรคไตระยะที่ 4 (eGFR < 30)', ckd5_hd: 'ห้ามใช้เด็ดขาด', sideEffect: 'น้ำตาลต่ำ น้ำหนักเพิ่ม' },
    { class: 'Glinide', drug: 'Repaglinide', ckd3: 'ขนาดยาปกติ', ckd4: 'เริ่มขนาดต่ำ 0.5 มก. ก่อนอาหาร ถ้า eGFR < 30', ckd5_hd: 'ไม่ต้องปรับขนาดยา ปลอดภัยใน HD', sideEffect: 'น้ำตาลต่ำ (น้อยกว่า SU)' },
    { class: 'Glinide', drug: 'Mitiglinide', ckd3: 'ขนาดยาปกติ', ckd4: 'เริ่มขนาดต่ำ 5 มก. ก่อนอาหาร ถ้า eGFR < 30', ckd5_hd: 'ไม่ต้องปรับขนาดยา', sideEffect: 'น้ำตาลต่ำ น้ำหนักเพิ่ม' },
    { class: 'Alpha-GI', drug: 'Acarbose', ckd3: 'ขนาดยาปกติ', ckd4: 'ห้ามใช้ใน eGFR ≤ 30', ckd5_hd: 'ห้ามใช้เด็ดขาด', sideEffect: 'แน่นท้อง ท้องอืด ตับอักเสบ' },
    { class: 'TZD', drug: 'Pioglitazone', ckd3: 'ไม่ต้องปรับขนาดยา', ckd4: 'ไม่ต้องปรับขนาดยา', ckd5_hd: 'ไม่ต้องปรับขนาดยา (ฟอกเลือด: ระวังบวมน้ำและหัวใจล้มเหลว)', sideEffect: 'บวมน้ำ หัวใจวาย กระดูกหัก' },
    { class: 'DPP-4i', drug: 'Linagliptin', ckd3: 'ไม่ต้องปรับขนาดยา (5 มก. วันละครั้ง)', ckd4: 'ไม่ต้องปรับขนาดยา (5 มก. วันละครั้ง)', ckd5_hd: 'ไม่ต้องปรับขนาดยา (5 มก. OD ปลอดภัยใน HD/PD)', sideEffect: 'คัดจมูก ปวดข้อ' },
    { class: 'DPP-4i', drug: 'Gemigliptin', ckd3: 'ไม่ต้องปรับขนาดยา (50 มก. วันละครั้ง)', ckd4: 'ไม่ต้องปรับขนาดยา (50 มก. วันละครั้ง)', ckd5_hd: 'ไม่ต้องปรับขนาดยา', sideEffect: 'คัดจมูก' },
    { class: 'DPP-4i', drug: 'Vildagliptin', ckd3: '50 มก. วันละ 1 ครั้ง ถ้า eGFR < 50', ckd4: '50 มก. วันละ 1 ครั้ง', ckd5_hd: '50 มก. วันละ 1 ครั้ง (ปลอดภัยใน HD/PD)', sideEffect: 'เอนไซม์ตับขึ้น' },
    { class: 'DPP-4i', drug: 'Saxagliptin', ckd3: '2.5 มก. วันละ 1 ครั้ง ถ้า eGFR < 50', ckd4: '2.5 มก. วันละ 1 ครั้ง', ckd5_hd: '2.5 มก. วันละครั้ง ให้หลังทำ dialysis', sideEffect: 'หัวใจวาย (ระวังใน HF)' },
    { class: 'DPP-4i', drug: 'Sitagliptin', ckd3: '50 มก. ต่อวัน ถ้า eGFR 30-50 (ฉลากสหรัฐฯ: 30 ถึง < 45)', ckd4: '25 มก. ต่อวัน ถ้า eGFR < 30', ckd5_hd: '25 มก. ต่อวัน (ปลอดภัยใน HD/PD)', sideEffect: 'คัดจมูก' },
    { class: 'DPP-4i', drug: 'Alogliptin', ckd3: '12.5 มก. ต่อวัน ถ้า eGFR 30-50', ckd4: '6.25 มก. ต่อวัน ถ้า eGFR < 30', ckd5_hd: '6.25 มก. ต่อวัน', sideEffect: 'คัดจมูก' },
    { class: 'SGLT-2i', drug: 'Empagliflozin', ckd3: '10 มก. ต่อวัน (ชะลอไตเสื่อมและลดตาย CV)', ckd4: 'ไม่ใช้ถ้า eGFR < 20', ckd5_hd: 'ห้ามใช้ในผู้ป่วยฟอกไต', sideEffect: 'เชื้อราทางเดินปัสสาวะ, ขาดน้ำ' },
    { class: 'SGLT-2i', drug: 'Dapagliflozin', ckd3: '10 มก. ต่อวัน (ชะลอไตเสื่อมและลดตาย CV)', ckd4: 'ไม่ใช้ถ้า eGFR < 25', ckd5_hd: 'ห้ามใช้ในผู้ป่วยฟอกไต', sideEffect: 'เชื้อราทางเดินปัสสาวะ, ขาดน้ำ' },
    { class: 'SGLT-2i', drug: 'Canagliflozin', ckd3: '100 มก. ต่อวัน ถ้า eGFR 30-60', ckd4: 'ไม่ใช้ถ้า eGFR < 30', ckd5_hd: 'ห้ามใช้', sideEffect: 'เชื้อราทางเดินปัสสาวะ, ขาดน้ำ' },
    { class: 'GLP-1 RA', drug: 'Liraglutide / Dulaglutide / Semaglutide', ckd3: 'ไม่ต้องปรับขนาดยา (ลดความเสี่ยงไต/หัวใจ)', ckd4: 'ใช้ได้ถ้า eGFR ≥ 15 ระวังขาดน้ำจากคลื่นไส้', ckd5_hd: 'ไม่ใช้เมื่อ eGFR < 15 หรือผู้ป่วยฟอกไต', sideEffect: 'คลื่นไส้ อาเจียน ขาดน้ำ' },
    { class: 'Insulin', drug: 'ทุกชนิด (RI, NPH, Analogs)', ckd3: 'eGFR 10-50: ลดขนาดยาลง 25%', ckd4: 'eGFR 10-50: ลดขนาดยาลง 25%', ckd5_hd: 'eGFR < 10 หรือฟอกไต: ลดขนาดยาลง 50%', sideEffect: 'น้ำตาลต่ำรุนแรง' }
  ],

  // 5. Hypoglycemia Classification & Protocols (CPG 2566 บทที่ 11)
  hypoProtocol: {
    levels: [
      {
        level: 1,
        titleTh: 'ระดับที่ 1 (Level 1: Glucose Alert Value)',
        criteriaTh: 'ระดับน้ำตาลในเลือด ≤ 70 มก./ดล.',
        symptomsTh: 'อาการออโตโนมิค: ใจสั่น หัวใจเต้นเร็ว มือสั่น เหงื่อออก รู้สึกหิว กังวล คลื่นไส้ ชา',
        actionTh: 'ใช้กฎ 15 (Rule of 15): รับประทานคาร์โบไฮเดรตดูดซึมเร็ว 15 กรัม ตรวจซ้ำใน 15 นาที'
      },
      {
        level: 2,
        titleTh: 'ระดับที่ 2 (Level 2: Clinically Significant Hypoglycemia)',
        criteriaTh: 'ระดับน้ำตาลในเลือด ≤ 54 มก./ดล.',
        symptomsTh: 'อาการสมองขาดกลูโคส (Neuroglycopenia): มึนงง สับสน ปวดศีรษะ พฤติกรรมเปลี่ยน ตามัว พูดช้า แขนขาอ่อนแรง',
        actionTh: 'แก้ไขเร่งด่วนด้วยคาร์โบไฮเดรตดูดซึมเร็ว 15-30 กรัม ตรวจน้ำตาลซ้ำทุก 15 นาทีจนกว่าจะ > 70-80 มก./ดล.'
      },
      {
        level: 3,
        titleTh: 'ระดับที่ 3 (Level 3: Severe Hypoglycemia)',
        criteriaTh: 'ภาวะน้ำตาลต่ำรุนแรง ไม่จำกัดระดับน้ำตาล ผู้ป่วยมีอาการทางสมองรุนแรงจนไม่สามารถช่วยเหลือตนเองได้',
        symptomsTh: 'หมดสติ โคม่า ชัก หรือสูญเสียการรับรู้สติสัมปชัญญะ',
        actionTh: 'ห้ามกรอกน้ำหรืออาหารทางปากเด็ดขาด! ฉีด 50% Glucose 50 มล. IV หรือฉีด Glucagon 1 มก. SC/IM'
      }
    ],
    ruleOf15Foods: [
      { itemTh: 'น้ำส้มคั้น', portion: '180 มล. (ประมาณ 1 กล่องเล็ก)', carb: '15 กรัม' },
      { itemTh: 'น้ำอัดลม (ชนิดปกติ มีน้ำตาล)', portion: '180 มล. (ประมาณครึ่งกระป๋อง)', carb: '15 กรัม' },
      { itemTh: 'น้ำผึ้ง หรือ น้ำเชื่อม', portion: '3 ช้อนชา (1 ช้อนโต๊ะ / 15 มล.)', carb: '15 กรัม' },
      { itemTh: 'กลูโคสเม็ด (Glucose tablets)', portion: '3 เม็ด (เม็ดละ 5 กรัม)', carb: '15 กรัม' },
      { itemTh: 'ขนมปังขาวสไลด์', portion: '1 แผ่น', carb: '15 กรัม' },
      { itemTh: 'นมสด', portion: '240 มล. (1 กล่อง)', carb: '15 กรัม' },
      { itemTh: 'ไอศกรีม', portion: '2 สกูป', carb: '15 กรัม' },
      { itemTh: 'ข้าวต้มหรือโจ๊ก', portion: '½ ถ้วยชาม', carb: '15 กรัม' },
      { itemTh: 'กล้วยน้ำว้า', portion: '1 ผล', carb: '15 กรัม' }
    ]
  },

  // 6. DKA & HHS Emergency Resuscitation (CPG 2566 บทที่ 12)
  dkaHhsTable: [
    { param: 'ระดับน้ำตาลในเลือด', mildDka: '≥ 250 มก./ดล.', modDka: '≥ 250 มก./ดล.', severeDka: '≥ 250 มก./ดล.', hhs: '≥ 600 มก./ดล. (สูงมาก)' },
    { param: 'Arterial / Venous pH', mildDka: '7.25 - 7.29', modDka: '7.00 - 7.24', severeDka: '< 7.00', hhs: '> 7.30' },
    { param: 'Serum Bicarbonate (HCO3)', mildDka: '15 - 18 mEq/L', modDka: '10 - < 15 mEq/L', severeDka: '< 10 mEq/L', hhs: '> 18 mEq/L' },
    { param: 'Urine / Blood Ketones', mildDka: 'บวก (β-OHB ≥ 3 mmol/L)', modDka: 'บวก (β-OHB ≥ 3 mmol/L)', severeDka: 'บวก (β-OHB ≥ 3 mmol/L)', hhs: 'ลบ หรือ พบน้อย (< 3 mmol/L)' },
    { param: 'Anion Gap (mEq/L)', mildDka: '≥ 10', modDka: '≥ 12', severeDka: '≥ 12', hhs: '≥ 12' },
    { param: 'Effective Serum Osmolality', mildDka: 'แปรผัน', modDka: 'แปรผัน', severeDka: 'แปรผัน', hhs: '≥ 320 mOsm/kg' },
    { param: 'ภาวะการรับรู้สติ', mildDka: 'รู้สึกตัวดี (Alert)', modDka: 'รู้สึกตัว/ซึม (Drowsy)', severeDka: 'ซึมมาก/โคม่า (Stupor/Coma)', hhs: 'ซึมมาก/โคม่า (Stupor/Coma)' }
  ],

  // 7. Ramadan Fasting Drug Adjustment (CPG 2566 บทที่ 8 หน้า 89-93)
  ramadanRules: [
    {
      drugClass: 'Metformin',
      actionTh: 'วันละ 1 ครั้ง: ทานมื้อพระอาทิตย์ตก (Iftar) / วันละ 2 ครั้ง: ทานมื้อ Iftar และ Suhoor / วันละ 3 ครั้ง: รวมมื้อเที่ยง+เย็นทานมื้อ Iftar และมื้อเช้าทาน Suhoor / ชนิด XR: ทานมื้อ Iftar'
    },
    {
      drugClass: 'Sulfonylureas (Glipizide, Gliclazide)',
      actionTh: 'วันละ 1 ครั้ง: ทานมื้อ Iftar / วันละ 2 ครั้ง: ทานขนาดเดิมที่มื้อ Iftar และลดขนาดยาลง 50% ที่มื้อ Suhoor; หลีกเลี่ยง Glibenclamide เด็ดขาด!'
    },
    {
      drugClass: 'DPP-4 Inhibitors & Alpha-glucosidase Inhibitors',
      actionTh: 'ไม่ต้องปรับขนาดยา เริ่มรับประทานหลังพระอาทิตย์ตก (Iftar) ไม่เพิ่มความเสี่ยงน้ำตาลต่ำ'
    },
    {
      drugClass: 'Pioglitazone',
      actionTh: 'ไม่ต้องปรับขนาดยา รับประทานเมื่อพระอาทิตย์ตก (Iftar) หรือพระอาทิตย์ขึ้น (Suhoor) ก็ได้'
    },
    {
      drugClass: 'SGLT-2 Inhibitors',
      actionTh: 'รับประทานที่มื้อ Iftar ต้องเริ่มยามาแล้ว ≥ 12 สัปดาห์ก่อนรอมฎอน ระวังภาวะขาดน้ำและ DKA (ตรวจคีโตนในปัสสาวะ)'
    },
    {
      drugClass: 'GLP-1 Receptor Agonists',
      actionTh: 'ฉีดยาหรือรับประทานหลังมื้อ Iftar หากมีอาการคลื่นไส้มากให้ลดขนาดยาลงครึ่งหนึ่ง'
    },
    {
      drugClass: 'Basal Insulin (NPH, Glargine, Degludec)',
      actionTh: 'ฉีดวันละ 1 ครั้ง: ฉีดหลังมื้อ Iftar และลดขนาดยาลง 15-30% / ฉีดวันละ 2 ครั้ง: ฉีดขนาดเดิมหลังมื้อ Iftar และลดขนาดยาลง 50% ก่อนมื้อ Suhoor'
    },
    {
      drugClass: 'Premixed Insulin',
      actionTh: 'ฉีดวันละ 1 ครั้ง: ขนาดเดิมหลังมื้อ Iftar / ฉีดวันละ 2 ครั้ง: ขนาดเดิมที่มื้อ Iftar และลดขนาดยาลง 25-50% ก่อนมื้อ Suhoor'
    },
    {
      drugClass: 'Bolus / Prandial Insulin (RI, Rapid Analog)',
      actionTh: 'ฉีดขนาดปกติก่อนมื้อ Iftar; งดมื้อเที่ยง; ลดขนาดยาลง 25-50% ก่อนมื้อ Suhoor'
    }
  ],

  // 8. Thai Diabetes Risk Score (DRS - CPG 2566 บทที่ 2 ตารางที่ 1 หน้า 17)
  thaiDrs: {
    ageItems: [
      { range: '35 - 44 ปี', points: 1 },
      { range: '45 - 49 ปี', points: 2 },
      { range: '50 - 59 ปี', points: 3 },
      { range: '≥ 60 ปีขึ้นไป', points: 4 }
    ],
    bmiItems: [
      { range: '< 23 kg/m²', points: 0 },
      { range: '23 - 27.49 kg/m²', points: 1 },
      { range: '≥ 27.5 kg/m²', points: 3 }
    ],
    whtrItems: [
      { range: 'รอบเอวต่อความสูง ≤ 0.5', points: 0 },
      { range: 'รอบเอวต่อความสูง > 0.5 - 0.6', points: 3 },
      { range: 'รอบเอวต่อความสูง > 0.6', points: 5 }
    ],
    bpItems: [
      { range: 'ปกติ (< 120/80 mmHg)', points: 0 },
      { range: 'ความดันโลหิต 120-139 / 80-89 mmHg (Pre-HT)', points: 2 },
      { range: 'เป็นโรคความดันโลหิตสูง (≥ 140/90 mmHg หรือทานยาอยู่)', points: 4 }
    ],
    familyItems: [
      { range: 'ไม่มีประวัติเบาหวานในญาติสายตรง', points: 0 },
      { range: 'มีประวัติเบาหวานในพ่อ แม่ พี่ หรือน้อง', points: 2 }
    ],
    fpgItems: [
      { range: 'FPG < 100 mg/dL', points: 0 },
      { range: 'FPG 100 - 125 mg/dL (IFG)', points: 5 }
    ]
  },

  // 9. Pregnancy / GDM Criteria (CPG 2566 บทที่ 18 & ภาคผนวก 1)
  gdmCriteria: {
    twoStepCarpenter: {
      name: 'Two-step approach (50g GCT -> 100g OGTT) - Carpenter & Coustan',
      screen: '50g GCT: ผิดปกติถ้า 1-hr PG ≥ 140 มก./ดล. ให้ทำ 100g OGTT ต่อ',
      cutoffs: [
        { time: 'ก่อนดื่ม (Fasting)', value: '≥ 95 มก./ดล.' },
        { time: '1 ชั่วโมงหลังดื่ม', value: '≥ 180 มก./ดล.' },
        { time: '2 ชั่วโมงหลังดื่ม', value: '≥ 155 มก./ดล.' },
        { time: '3 ชั่วโมงหลังดื่ม', value: '≥ 140 มก./ดล.' }
      ],
      diagnosisTh: 'วินิจฉัยเป็นเบาหวานขณะตั้งครรภ์ (GDM) เมื่อพบค่าผิดปกติตั้งแต่ 2 ค่าขึ้นไป'
    },
    oneStepIdf: {
      name: 'One-step approach (75g OGTT) - IADPSG / IDF Criteria',
      cutoffs: [
        { time: 'ก่อนดื่ม (Fasting)', value: '≥ 92 มก./ดล.' },
        { time: '1 ชั่วโมงหลังดื่ม', value: '≥ 180 มก./ดล.' },
        { time: '2 ชั่วโมงหลังดื่ม', value: '≥ 155 มก./ดล. (CPG 2566; IADPSG เดิม 153)' }
      ],
      diagnosisTh: 'วินิจฉัยเป็นเบาหวานขณะตั้งครรภ์ (GDM) เมื่อพบค่าผิดปกติตั้งแต่ 1 ค่าขึ้นไป'
    },
    targets: [
      { timing: 'ก่อนอาหารเช้า และมื้ออื่นๆ (Fasting / Preprandial)', target: '60 - 95 มก./ดล.' },
      { timing: 'หลังอาหาร 1 ชั่วโมง', target: '≤ 140 มก./ดล.' },
      { timing: 'หลังอาหาร 2 ชั่วโมง', target: '≤ 120 มก./ดล.' },
      { timing: 'เวลากลางดึก (02.00 - 04.00 น.)', target: '≥ 60 มก./ดล.' }
    ]
  },

  // 10. Diabetic Foot Risk Stratification (CPG 2566 บทที่ 15 หน้า 165-174)
  footRiskCategories: [
    {
      level: 0,
      titleTh: 'ระดับ 0: ความเสี่ยงต่ำมาก (Very Low Risk)',
      criteriaTh: 'ไม่มีประวัติแผลที่เท้า/ตัดขา การรับความรู้สึก (LOPS) ปกติ และคลำชีพจรหลังเท้าได้ปกติ (ABI 0.9-1.3)',
      followUpTh: 'ตรวจประเมินเท้าอย่างละเอียดปีละ 1 ครั้ง สอนการตรวจและดูแลเท้าด้วยตนเอง'
    },
    {
      level: 1,
      titleTh: 'ระดับ 1: ความเสี่ยงต่ำ (Low Risk)',
      criteriaTh: 'ไม่มีประวัติแผล แต่ตรวจพบ LOPS ผิดปกติ หรือชีพจรเท้าเบาลง หรือ ABI ≤ 0.9 หรือ ≥ 1.3',
      followUpTh: 'ตรวจประเมินเท้าทุก 6-12 เดือน แนะนำการเลือกรองเท้าที่เหมาะสม ห้ามเดินเท้าเปล่า'
    },
    {
      level: 2,
      titleTh: 'ระดับ 2: ความเสี่ยงปานกลาง (Moderate Risk)',
      criteriaTh: 'ตรวจพบความผิดปกติตั้งแต่ 2 ใน 3 ข้อ: 1) เท้าผิดรูป 2) LOPS ผิดปกติ 3) ชีพจรเท้าเบา/PAD',
      followUpTh: 'ตรวจประเมินเท้าทุก 3-6 เดือน พิจารณาแผ่นรองเท้า/รองเท้าสั่งตัดพิเศษ ส่งพบทีมแพทย์เฉพาะทาง'
    },
    {
      level: 3,
      titleTh: 'ระดับ 3: ความเสี่ยงสูง (High Risk)',
      criteriaTh: 'LOPS ผิดปกติ และ/หรือชีพจรเท้าเบาลง หรือ ABI ≤ 0.9 หรือ ≥ 1.3 ร่วมกับข้อใดข้อหนึ่ง: เคยเป็นแผลที่เท้า เคยถูกตัดนิ้ว/เท้า/ขา หรือเป็นโรคไตวายระยะสุดท้าย (ESRD)',
      followUpTh: 'ตรวจประเมินเท้าทุก 1-3 เดือน ต้องใช้อุปกรณ์พยุงอุ้งเท้าและรองเท้าเฉพาะทางอย่างเคร่งครัด'
    }
  ]
};
