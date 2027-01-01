
// First treatment by ADA 2027 or ADA/EASD 2026 for the same patient: [English, Thai]. The Thai CPG steps are in the wizard itself.
const WIZARD_GUIDES = [
  { key: 'thai', en: 'Thai 2023', th: 'ไทย 2566' },
  { key: 'ada', en: 'ADA 2027', th: 'ADA 2027' },
  { key: 'easd', en: 'ADA/EASD 2026', th: 'ADA/EASD 2026' }
];
const intlAdvice = (guide, { a1c, fpg, symptoms, ascvd, hf, ckd, obesity, cost }) => {
  const recs = [];
  const add = (title, drug, why) => recs.push({ title, drug, why });
  if (guide === 'ada') {
    if (symptoms || a1c > 10 || fpg >= 300) {
      add(['Very high glucose or symptoms (9.20)', 'น้ำตาลสูงมากหรือมีอาการ (9.20)'], ['Consider starting insulin, even for a short time', 'พิจารณาเริ่มอินซูลิน แม้ใช้เพียงระยะสั้น'], ['Any one is enough: symptoms of high glucose, A1C > 10%, or glucose ≥ 300 mg/dL. Stronger reason if weight loss, ketosis or high triglycerides.', 'ข้อใดข้อหนึ่งก็พอ: มีอาการจากน้ำตาลสูง, A1C > 10% หรือน้ำตาล ≥ 300 มก./ดล. ยิ่งควรให้หากน้ำหนักลด มีคีโตน หรือไตรกลีเซอไรด์สูง']);
      add(['How to give the insulin (9.22, 9.23)', 'วิธีให้อินซูลิน (9.22, 9.23)'], ['Basal insulin 0.1-0.2 units/kg/day, with GLP-1-based therapy', 'Basal insulin 0.1-0.2 ยูนิต/กก./วัน ร่วมกับยากลุ่ม GLP-1'], ['Adjust to the glucose goal. Continue the other glucose-lowering drugs unless contraindicated. Once glucose is controlled, move to GLP-1-based therapy or an SGLT2 inhibitor if suitable.', 'ปรับขนาดตามเป้าหมายน้ำตาล ให้ยาลดน้ำตาลอื่นต่อหากไม่มีข้อห้าม เมื่อคุมน้ำตาลได้แล้ว เปลี่ยนเป็นยากลุ่ม GLP-1 หรือ SGLT2 inhibitor หากเหมาะสม']);
    }
    if (hf) add(['Heart failure (9.8)', 'หัวใจล้มเหลว (9.8)'], ['SGLT2 inhibitor', 'SGLT2 inhibitor'], ['For HFrEF and HFpEF, whatever the A1C.', 'ทั้ง HFrEF และ HFpEF ไม่ขึ้นกับค่า A1C']);
    if (hf && obesity) add(['If HFpEF with symptoms and obesity (9.9)', 'หากเป็น HFpEF ที่มีอาการร่วมกับโรคอ้วน (9.9)'], ['Add GLP-1-based therapy with proven heart failure benefit', 'เพิ่มยากลุ่ม GLP-1 ที่มีหลักฐานว่าได้ประโยชน์ในหัวใจล้มเหลว'], ['A GLP-1 RA or a dual GIP/GLP-1 RA.', 'GLP-1 RA หรือ dual GIP/GLP-1 RA']);
    if (ckd) add(['Chronic kidney disease (9.10, 9.11)', 'โรคไตเรื้อรัง (9.10, 9.11)'], ['SGLT2 inhibitor or GLP-1 RA with proven benefit', 'SGLT2 inhibitor หรือ GLP-1 RA ที่มีหลักฐานว่าได้ประโยชน์'], ['For eGFR 20-60 and/or albuminuria. If eGFR < 30, a GLP-1 RA is preferred for glucose control.', 'สำหรับ eGFR 20-60 และ/หรือมี albuminuria หาก eGFR < 30 เลือก GLP-1 RA เพื่อคุมน้ำตาล']);
    if (ascvd) add(['Heart or vessel disease (9.7)', 'โรคหัวใจและหลอดเลือด (9.7)'], ['GLP-1-based therapy or SGLT2 inhibitor with proven benefit', 'ยากลุ่ม GLP-1 หรือ SGLT2 inhibitor ที่มีหลักฐานว่าได้ประโยชน์'], ['Whatever the A1C.', 'ไม่ขึ้นกับค่า A1C']);
    if (!hf && !ckd && !ascvd) add(['No heart or kidney disease (9.6)', 'ไม่มีโรคหัวใจหรือโรคไต (9.6)'], ['SGLT2 inhibitor or GLP-1-based therapy, early', 'SGLT2 inhibitor หรือยากลุ่ม GLP-1 ตั้งแต่ระยะแรก'], ['Metformin is generally third-line; earlier if those two do not suit the patient.', 'Metformin โดยทั่วไปเป็นลำดับที่สาม; ใช้ก่อนได้หากยาสองกลุ่มนี้ไม่เหมาะกับผู้ป่วย']);
    if (obesity) add(['Obesity', 'โรคอ้วน'], ['Tirzepatide or semaglutide SC lower weight and glucose most', 'Tirzepatide หรือ semaglutide SC ลดน้ำหนักและน้ำตาลได้มากที่สุด'], ['Use insulin, sulfonylureas, glinides and thiazolidinediones with care: they can raise weight.', 'ใช้อินซูลิน sulfonylurea, glinide และ thiazolidinedione อย่างระมัดระวัง เพราะอาจทำให้น้ำหนักเพิ่ม']);
    if (a1c >= 8.5 || ascvd) add(['Start with two drugs?', 'เริ่มยา 2 ชนิดพร้อมกันหรือไม่'], ['Consider a combination from the start', 'พิจารณาให้ยาร่วมกันตั้งแต่แรก'], ['If A1C is 1.5-2.0% above the goal (8.5-9.0% for a goal of 7%), or in CVD or high CV risk whatever the A1C.', 'หาก A1C สูงกว่าเป้าหมาย 1.5-2.0% (คือ 8.5-9.0% เมื่อเป้าหมาย 7%) หรือมี CVD หรือเสี่ยง CVD สูง ไม่ขึ้นกับค่า A1C']);
    if (!symptoms && a1c <= 10 && fpg < 300) add(['Insulin (9.21)', 'อินซูลิน (9.21)'], ['Not first: GLP-1-based therapy is preferred to insulin', 'ยังไม่ใช่ตัวแรก: เลือกยากลุ่ม GLP-1 ก่อนอินซูลิน'], ['When there are no symptoms, A1C is 10% or less and glucose is below 300 mg/dL.', 'เมื่อไม่มีอาการ A1C ไม่เกิน 10% และน้ำตาลต่ำกว่า 300 มก./ดล.']);
    if (cost) add(['Cost limits (Table 9.2)', 'ข้อจำกัดด้านค่าใช้จ่าย (ตาราง 9.2)'], ['Low-cost: metformin, sulfonylureas, thiazolidinediones, human insulin', 'ราคาต่ำ: metformin, sulfonylurea, thiazolidinedione, human insulin'], ['US prices. Sulfonylureas and insulin can cause hypoglycaemia; thiazolidinediones raise the risk of heart failure.', 'ราคาในสหรัฐฯ sulfonylurea และอินซูลินทำให้น้ำตาลต่ำได้; thiazolidinedione เพิ่มความเสี่ยงหัวใจล้มเหลว']);
    return { recs, intro: ['ADA chooses the first drug by heart, kidney and weight problems, not by A1C steps.', 'ADA เลือกยาตัวแรกตามโรคหัวใจ โรคไต และน้ำหนักตัว ไม่ได้แบ่งขั้นตาม A1C'], follow: ['Check A1C at least 2 times a year; more often (such as every 3 months) if not at goal or treatment changed.', 'ตรวจ A1C อย่างน้อยปีละ 2 ครั้ง; ถี่ขึ้น (เช่น ทุก 3 เดือน) หากยังไม่ถึงเป้าหมายหรือปรับยา'] };
  }
  if (symptoms || a1c >= 10 || fpg >= 300) add(['Very high glucose or symptoms', 'น้ำตาลสูงมากหรือมีอาการ'], ['N/A: no cut-off for starting insulin found in this report', 'N/A: ไม่พบเกณฑ์เริ่มอินซูลินในรายงานนี้'], ['It says only to begin with basal insulin when insulin is needed. See the Thai and ADA 2027 advice.', 'ระบุเพียงให้เริ่มด้วย basal insulin เมื่อจำเป็นต้องใช้อินซูลิน ดูคำแนะนำของไทยและ ADA 2027']);
  if (hf) add(['Heart failure', 'หัวใจล้มเหลว'], ['SGLT2 inhibitor', 'SGLT2 inhibitor'], obesity ? ['If HFpEF with obesity: add semaglutide or tirzepatide for symptoms.', 'หากเป็น HFpEF ร่วมกับโรคอ้วน: เพิ่ม semaglutide หรือ tirzepatide เพื่อลดอาการ'] : ['To lower heart failure events.', 'เพื่อลดเหตุการณ์จากหัวใจล้มเหลว']);
  if (ckd) add(['Chronic kidney disease', 'โรคไตเรื้อรัง'], ['SGLT2 inhibitor with proven benefit; also GLP-1-based therapy', 'SGLT2 inhibitor ที่มีหลักฐานว่าได้ประโยชน์; ใช้ยากลุ่ม GLP-1 ด้วย'], ['SGLT2 inhibitor whatever the UACR, continued until kidney replacement therapy.', 'ให้ SGLT2 inhibitor ไม่ขึ้นกับค่า UACR ใช้ต่อจนถึงการบำบัดทดแทนไต']);
  if (ascvd) add(['Heart or vessel disease', 'โรคหัวใจและหลอดเลือด'], ['GLP-1-based therapy or SGLT2 inhibitor with proven benefit', 'ยากลุ่ม GLP-1 หรือ SGLT2 inhibitor ที่มีหลักฐานว่าได้ประโยชน์'], ['The benefit does not depend on metformin.', 'ประโยชน์ไม่ขึ้นกับการใช้ metformin']);
  if (!hf && !ckd && !ascvd) add(['No heart or kidney disease', 'ไม่มีโรคหัวใจหรือโรคไต'], ['Consider SGLT2 inhibitor or GLP-1-based therapy first', 'พิจารณา SGLT2 inhibitor หรือยากลุ่ม GLP-1 ก่อน'], ['Chosen by heart and kidney risk. Metformin may be used with them, but not if eGFR < 30.', 'เลือกตามความเสี่ยงหัวใจและไต ใช้ร่วมกับ metformin ได้ แต่ห้ามใช้ metformin หาก eGFR < 30']);
  if (obesity) add(['Obesity', 'โรคอ้วน'], ['Semaglutide or tirzepatide are the most effective for weight', 'Semaglutide หรือ tirzepatide ลดน้ำหนักได้มากที่สุด'], ['Tirzepatide lowers weight more than semaglutide.', 'Tirzepatide ลดน้ำหนักได้มากกว่า semaglutide']);
  if (ascvd || ckd || hf) add(['Start with two drugs?', 'เริ่มยา 2 ชนิดพร้อมกันหรือไม่'], ['Consider SGLT2 inhibitor plus GLP-1-based therapy early', 'พิจารณา SGLT2 inhibitor ร่วมกับยากลุ่ม GLP-1 ตั้งแต่ระยะแรก'], ['For CVD, CKD or heart failure, whatever the A1C.', 'สำหรับ CVD, CKD หรือหัวใจล้มเหลว ไม่ขึ้นกับค่า A1C']);
  if (cost) add(['Cost limits', 'ข้อจำกัดด้านค่าใช้จ่าย'], ['Low-cost: metformin, sulfonylureas, human insulin', 'ราคาต่ำ: metformin, sulfonylurea, human insulin'], ['The report lists these as low-cost but names no step for patients with cost limits.', 'รายงานจัดยาเหล่านี้เป็นยาราคาต่ำ แต่ไม่ได้ระบุขั้นตอนสำหรับผู้ป่วยที่มีข้อจำกัดด้านค่าใช้จ่าย']);
  return { recs, intro: ['ADA/EASD chooses the first drug by heart and kidney risk, not by A1C steps.', 'ADA/EASD เลือกยาตัวแรกตามความเสี่ยงหัวใจและไต ไม่ได้แบ่งขั้นตาม A1C'], follow: ['N/A: no figure for how often to check A1C found in this report.', 'N/A: ไม่พบตัวเลขความถี่ในการตรวจ A1C ในรายงานนี้'] };
};

// --- Modal 1: T2D Starting Drugs Wizard (CPG 2566 แผนภูมิที่ 1 และ 2) ---
const StartingWizardModal = ({ isOpen, onClose, lang }) => {
  const [a1cInput, setA1cInput] = useState('8.5');
  const [fpgInput, setFpgInput] = useState('170');
  const [hasSymptoms, setHasSymptoms] = useState(false);
  const [hasAscvd, setHasAscvd] = useState(false);
  const [hasHf, setHasHf] = useState(false);
  const [hasCkd, setHasCkd] = useState(false);
  const [hasObesity, setHasObesity] = useState(false);
  const [hasCostLimit, setHasCostLimit] = useState(false);
  const [showGuidelines, setShowGuidelines] = useState(false);
  const [guide, setGuide] = useState('thai');

  if (!isOpen) return null;

  const a1c = parseFloat(a1cInput) || 0;
  const fpg = parseFloat(fpgInput) || 0;
  const hasHighRiskComorbidity = hasAscvd || hasHf || hasCkd || hasObesity;
  // Chart 1 (CPG 2566 p. 84) tier for the values entered; the top tier needs symptoms of high glucose
  const tierIdx = hasSymptoms && (a1c >= 10 || fpg >= 300) ? 3 : a1c >= 9 || fpg >= 200 ? 2 : a1c >= 8 || fpg >= 160 ? 1 : 0;

  // Decision Logic based on Thai CPG 2566 Diagram 1 & 2
  let pathwayType = '';
  let recommendations = [];
  let escalation = '';
  let rationale = '';

  const insulinStart = {
    priority: tx("การรักษาเริ่มต้น (Immediate Initiation)"),
    drugGroup: tx("ยาเม็ดลดน้ำตาล (± GLP-1 analog) ร่วมกับฉีดอินซูลิน NPH ก่อนนอน (21.00-23.00 น.) หรือ LAA หรือ ULAA หรือ Premixed insulin วันละ 1-2 ครั้ง ก่อนอาหารเช้าและ/หรือเย็น"),
    reasonTh: 'ขนาดอินซูลินเริ่มต้น 0.1 - 0.2 ยูนิต/กก. หรือ 10 ยูนิตก่อนนอน ตรวจน้ำตาลตอนเช้าเพื่อปรับยาทุก 3-7 วันจนได้ FPG 80-130 มก./ดล.',
    reasonEn: 'Start Basal insulin 0.1-0.2 U/kg or 10 units at bedtime. Titrate by 2-4 units every 3-7 days until FPG 80-130 mg/dL.'
  };

  if (hasHighRiskComorbidity && !hasCostLimit) {
    pathwayType = 'diagram2';
    rationale = lang === 'th' 
      ? 'ผู้ป่วยมีโรคร่วมสำคัญ (ASCVD / Heart Failure / CKD / โรคอ้วนรุนแรง) และไม่มีปัญหาค่าใช้จ่าย ตามแนวทาง CPG 2566 แผนภูมิที่ 2 แนะนำให้เลือกยากลุ่ม SGLT2i หรือ GLP-1 RA เป็นยาหลัก เพื่อผลลดอัตราตายและปกป้องอวัยวะ' 
      : 'Patient has high-risk comorbidities (ASCVD, Heart Failure, CKD, or Severe Obesity) without cost constraints. Per Thai CPG 2566 Diagram 2, prioritize SGLT2i or GLP-1 RA with proven organ benefit.';

    if (hasHf) {
      recommendations.push({
        priority: tx("อันดับ 1 (First Choice in Heart Failure)"),
        drugGroup: tx("SGLT-2 Inhibitor (Dapagliflozin 10 mg หรือ Empagliflozin 10 mg)"),
        reasonTh: 'มีหลักฐานชัดเจนในการลดอัตราการนอนโรงพยาบาลจากภาวะหัวใจล้มเหลว (HF hospitalization) และลดการเสียชีวิต ทั้งใน HFrEF และ HFpEF',
        reasonEn: 'Robust evidence reducing HF hospitalizations and cardiovascular mortality across HFrEF and HFpEF.'
      });
    }
    if (hasCkd) {
      recommendations.push({
        priority: tx("อันดับ 1 ในโรคไตเรื้อรัง (CKD with eGFR < 60 or UACR ≥ 200 mg/g)"),
        drugGroup: tx("SGLT-2 Inhibitor (Dapagliflozin หรือ Empagliflozin)"),
        reasonTh: 'ชะลอการลดลงของอัตราการกรองของไต (eGFR) และลดอัตราการเกิดไตวายระยะสุดท้าย (ESRD) ได้ชัดเจน สามารถเริ่มยาได้ถ้า eGFR ≥ 20-25 มล./นาที',
        reasonEn: 'Significantly slows eGFR decline and reduces progression to ESRD. Can be initiated if eGFR ≥ 20-25 mL/min.'
      });
      recommendations.push({
        priority: tx("ยาทางเลือก หรือใช้ร่วม (Alternative or Add-on)"),
        drugGroup: 'GLP-1 Receptor Agonist (Semaglutide, Dulaglutide, Liraglutide)',
        reasonTh: 'กรณีมีข้อจำกัดในการใช้ SGLT2i หรือต้องการชะลอไตเสื่อมและลดโปรตีนรั่วเพิ่มเติม ปลอดภัยใน eGFR ≥ 15 มล./นาที',
        reasonEn: 'Preferred alternative if SGLT2i intolerant, or for additional albuminuria reduction. Safe down to eGFR ≥ 15 mL/min.'
      });
    }
    if (hasAscvd) {
      recommendations.push({
        priority: tx("อันดับ 1 ในโรคหลอดเลือดหัวใจ (ASCVD)"),
        drugGroup: tx("GLP-1 Receptor Agonist หรือ SGLT-2 Inhibitor (ชนิดที่มีหลักฐานลด MACE)"),
        reasonTh: 'GLP-1 RA (Semaglutide SC, Dulaglutide, Liraglutide) หรือ SGLT2i (Empagliflozin, Dapagliflozin) มีการศึกษาทางคลินิกลดอัตราการเกิดกล้ามเนื้อหัวใจขาดเลือด หลอดเลือดสมอง และอัตราการเสียชีวิตจากโรคหัวใจ',
        reasonEn: 'Proven reduction in 3P-MACE, stroke, MI, and CV death in large landmark cardiovascular outcome trials.'
      });
    }
    if (hasObesity && !hasAscvd && !hasHf && !hasCkd) {
      recommendations.push({
        priority: tx("อันดับ 1 ในโรคอ้วนรุนแรง (BMI ≥ 30 kg/m²)"),
        drugGroup: tx("GLP-1 Receptor Agonist (Semaglutide SC, Liraglutide) หรือ SGLT-2 Inhibitor"),
        reasonTh: 'ช่วยลดน้ำหนักตัวได้อย่างมีนัยสำคัญ ควบคู่ไปกับการควบคุมระดับน้ำตาล',
        reasonEn: 'Substantial weight loss efficacy with excellent glycemic control and low hypoglycemia risk.'
      });
    }
    escalation = lang === 'th' 
      ? 'อาจพิจารณาให้ร่วมกับยา Metformin หากไม่มีข้อห้ามใช้ (eGFR ≥ 30) และสามารถปรับเพิ่มยาขนานอื่นหาก A1C ยังไม่บรรลุเป้าหมายใน 3 เดือน' 
      : 'May be combined with Metformin if eGFR ≥ 30 mL/min. Escalate to combination therapy if A1C target not met in 3 months.';
    // Chart 1 top tier (very high glucose with symptoms) also applies with a comorbidity: insulin comes first
    if (tierIdx === 3) {
      recommendations.unshift(insulinStart);
      rationale += lang === 'th'
        ? ' ระดับน้ำตาลสูงมากร่วมกับมีอาการ: เริ่มอินซูลินด้วย (แผนภูมิที่ 1)'
        : ' Very high glucose with symptoms: start insulin as well (chart 1).';
    }
  } else {
    // Diagram 1
    pathwayType = 'diagram1';
    if (tierIdx === 3) {
      rationale = lang === 'th'
        ? 'ระดับน้ำตาลในเลือดสูงมาก (A1C ≥ 10.0% หรือ FPG ≥ 300 มก./ดล.) ร่วมกับมีอาการจากน้ำตาลสูงชัดเจน: มีภาวะขาดอินซูลินสัมพัทธ์สูง เสี่ยงต่อการเกิดภาวะฉุกเฉินน้ำตาลสูง'
        : 'Severe hyperglycemia (A1C ≥ 10% or FPG ≥ 300 mg/dL) with symptoms: marked insulin deficiency requiring immediate insulin initiation.';
      recommendations.push(insulinStart);
      escalation = lang === 'th'
        ? 'เมื่อระดับน้ำตาลลดลงและอาการดีขึ้น อาจพิจารณาลดหรือปรับเปลี่ยนเป็นยาเม็ดลดน้ำตาลในภายหลัง'
        : 'Once glucotoxicity resolves and BG normalizes, may taper insulin or transition to oral agents.';
    } else if (tierIdx === 2) {
      rationale = lang === 'th'
        ? 'ระดับน้ำตาลเริ่มต้นสูงปานกลางถึงมาก (A1C ≥ 9.0% หรือ FPG ≥ 200 มก./ดล.): การใช้ยาชนิดเดียวมีโอกาสไม่บรรลุเป้าหมายสูง CPG 2566 แนะนำเริ่มยาเม็ด 2 ชนิดพร้อมกันตั้งแต่แรก'
        : 'Moderate-high baseline hyperglycemia (A1C ≥ 9% or FPG ≥ 200 mg/dL): Monotherapy unlikely to achieve goal. Start dual combination immediately.';
      recommendations.push({
        priority: tx("การรักษาเริ่มต้น (Dual Combination Therapy)"),
        drugGroup: tx("Metformin + ยาขนานที่ 2 (Sulfonylurea หรือ Glitazone/TZD)"),
        reasonTh: 'ยาทางเลือกอื่นสำหรับขนานที่ 2: DPP-4 inhibitor, SGLT-2 inhibitor, GLP-1 analog, Alpha-GI หรือ Repaglinide',
        reasonEn: 'Metformin + 2nd agent (Sulfonylurea or TZD; alternatives: DPP-4i, SGLT2i, GLP-1 RA, AGI, Glinide).'
      });
      escalation = lang === 'th'
        ? 'ติดตามผลทุก 1-4 สัปดาห์ และตรวจ A1C ทุก 3 เดือน หากยังไม่ถึงเป้าหมาย ให้เพิ่มยาเป็น 3 ชนิด หรือเริ่ม Basal Insulin'
        : 'Recheck A1C at 3 months. If not at goal, escalate to triple oral therapy or add Basal Insulin.';
    } else if (a1c >= 8.0 || fpg >= 160) {
      rationale = lang === 'th'
        ? 'ระดับน้ำตาล FPG ≥ 160 มก./ดล. หรือ A1C ≥ 8.0%: แนะนำเริ่มยา Metformin ทันที ควบคู่กับการปรับเปลี่ยนพฤติกรรมชีวิต'
        : 'FPG ≥ 160 mg/dL or A1C ≥ 8.0%: Initiate Metformin monotherapy immediately alongside lifestyle modification.';
      recommendations.push({
        priority: tx("ยาขนานแรก (First-line Monotherapy)"),
        drugGroup: tx("Metformin (เริ่ม 500 มก. วันละ 2 ครั้ง หรือ 850 มก. วันละครั้ง พร้อมอาหาร เพิ่มทีละ 500 มก./สัปดาห์ หรือ 850 มก. ทุก 2 สัปดาห์ สูงสุด 2,550 มก./วัน ตามฉลากยาสหรัฐฯ)"),
        reasonTh: 'ราคาประหยัด ปลอดภัยสูง ไม่ทำให้น้ำหนักเพิ่ม และไม่ทำให้น้ำตาลต่ำเมื่อใช้เดี่ยวๆ',
        reasonEn: 'Inexpensive, safe, weight-neutral, minimal hypoglycemia risk.'
      });
      escalation = lang === 'th'
        ? 'หากยังไม่ได้ตามเป้าหมายใน 3 เดือน ให้เพิ่มยาชนิดที่ 2 (Combination therapy: SU, TZD, DPP-4i, SGLT2i, GLP-1 RA)'
        : 'If A1C remains above target at 3 months, add a second agent (SU, TZD, DPP-4i, SGLT2i, GLP-1 RA).';
    } else {
      rationale = lang === 'th'
        ? 'ระดับน้ำตาลเริ่มต้นต่ำกว่าเกณฑ์วิกฤต (FPG < 160 มก./ดล. หรือ A1C < 8.0%): สามารถทดลองปรับเปลี่ยนพฤติกรรมชีวิตก่อนได้ไม่เกิน 3 เดือน'
        : 'Mild hyperglycemia (FPG < 160 mg/dL or A1C < 8.0%): Lifestyle modification trial for up to 3 months.';
      recommendations.push({
        priority: tx("การรักษาเริ่มต้น (Initial Step)"),
        drugGroup: tx("ปรับเปลี่ยนพฤติกรรมชีวิตอย่างเคร่งครัด (Lifestyle Modification: โภชนบำบัด + ออกกำลังกาย 150 นาที/สัปดาห์)"),
        reasonTh: 'ลดน้ำหนักตัวอย่างน้อยร้อยละ 5-7 ของน้ำหนักตั้งต้น ไม่เกิน 3 เดือน หาก A1C ยัง ≥ 7.0% ให้เริ่มยา Metformin',
        reasonEn: 'Dietary therapy, exercise ≥ 150 min/week, weight loss ≥ 5-7%. If A1C remains ≥ 7% at 3 months, initiate Metformin.'
      });
      escalation = lang === 'th'
        ? 'หากครบ 3 เดือนยังควบคุมไม่ได้ตามเป้าหมาย (A1C ≥ 7.0%) ให้เริ่มยา Metformin'
        : 'Initiate Metformin if glycemic target is not achieved after 3 months.';
    }
  }

  // Another guideline picked: same patient, that guideline's advice
  if (guide !== 'thai') {
    const pick = (pair) => pair[lang === 'th' ? 1 : 0];
    const adv = intlAdvice(guide, { a1c, fpg, symptoms: hasSymptoms, ascvd: hasAscvd, hf: hasHf, ckd: hasCkd, obesity: hasObesity, cost: hasCostLimit });
    rationale = pick(adv.intro);
    escalation = pick(adv.follow);
    recommendations = adv.recs.map((x) => ({ priority: pick(x.title), drugGroup: pick(x.drug), reasonTh: x.why[1], reasonEn: x.why[0] }));
  }

  // No glucose value at all: no advice from glucose (a comorbidity choice does not depend on it)
  const noGlucose = !(a1c > 0) && !(fpg > 0);
  const noAdvice = noGlucose && !(hasHighRiskComorbidity && !hasCostLimit);
  if (noAdvice) {
    rationale = lang === 'th' ? 'N/A: ใส่ค่า HbA1c หรือ FPG' : 'N/A: enter HbA1c or FPG.';
    escalation = 'N/A';
    recommendations = [];
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-teal-50/50 dark:bg-slate-800/40">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-teal-600 text-white shadow-sm shadow-teal-600/30">
              <GuideStartIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {lang === 'th' ? 'แนวทางเลือกยาเริ่มต้นในเบาหวานชนิดที่ 2' : 'T2D Starting Drug Selection Wizard'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {guide !== 'thai'
                  ? (lang === 'th' ? 'กำลังแสดงแนวทาง ' : 'Showing ') + WIZARD_GUIDES.find((g) => g.key === guide).en
                  : lang === 'th' ? 'อิงตามแผนภูมิที่ 1 และ 2 แนวทางเวชปฏิบัติโรคเบาหวาน 2566' : 'Based on Thai CPG 2023 Algorithms 1 & 2'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {/* Inputs Section */}
          <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-3 flex items-center gap-1.5">
              <ActivityIcon className="w-4 h-4" />
              <span>{lang === 'th' ? '1. ข้อมูลระดับน้ำตาลและอาการของผู้ป่วย' : '1. Glycemic Parameters & Symptoms'}</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  HbA1c (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={a1cInput}
                  onChange={(e) => setA1cInput(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder={tx("เช่น 8.5")}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Fasting Glucose / FPG (mg/dL)
                </label>
                <input
                  type="number"
                  value={fpgInput}
                  onChange={(e) => setFpgInput(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  placeholder={tx("เช่น 170")}
                />
              </div>

              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 w-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <input
                    type="checkbox"
                    checked={hasSymptoms}
                    onChange={(e) => setHasSymptoms(e.target.checked)}
                    className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                  />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {lang === 'th' ? 'มีอาการน้ำตาลสูงชัดเจน' : 'Severe Hyperglycemic Symptoms'}
                  </span>
                </label>
              </div>
            </div>

            {/* Comorbidities Section */}
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-2 mt-4 flex items-center gap-1.5">
              <ShieldCheckIcon className="w-4 h-4" />
              <span>{lang === 'th' ? '2. โรคร่วมและการทำงานของไต (Comorbidities)' : '2. Key Clinical Comorbidities'}</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
              <label className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                hasAscvd ? 'bg-rose-50 border-rose-300 dark:bg-rose-950/40 dark:border-rose-800' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
              }`}>
                <input type="checkbox" checked={hasAscvd} onChange={(e) => setHasAscvd(e.target.checked)} className="mt-0.5 text-rose-600 rounded" />
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {lang === 'th' ? 'โรคหลอดเลือดหัวใจ (ASCVD)' : 'Atherosclerotic CVD (ASCVD)'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">CAD, Post-MI, Stroke, TIA, PAD, Revascularization</div>
                </div>
              </label>

              <label className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                hasHf ? 'bg-sky-50 border-sky-300 dark:bg-sky-950/40 dark:border-sky-800' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
              }`}>
                <input type="checkbox" checked={hasHf} onChange={(e) => setHasHf(e.target.checked)} className="mt-0.5 text-sky-600 rounded" />
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {lang === 'th' ? 'หัวใจล้มเหลว (Heart Failure)' : 'Heart Failure (HFrEF / HFpEF)'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{tx("ประวัติหรือมีอาการหัวใจวาย หอบเหนื่อย ขาบวม")}</div>
                </div>
              </label>

              <label className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                hasCkd ? 'bg-emerald-50 border-emerald-300 dark:bg-emerald-950/40 dark:border-emerald-800' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
              }`}>
                <input type="checkbox" checked={hasCkd} onChange={(e) => setHasCkd(e.target.checked)} className="mt-0.5 text-emerald-600 rounded" />
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {lang === 'th' ? 'โรคไตเรื้อรัง (CKD / Albuminuria)' : 'Chronic Kidney Disease (CKD)'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{tx("eGFR < 60 มล./นาที และ/หรือ UACR ≥ 200 มก./กรัม")}</div>
                </div>
              </label>

              <label className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                hasObesity ? 'bg-purple-50 border-purple-300 dark:bg-purple-950/40 dark:border-purple-800' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
              }`}>
                <input type="checkbox" checked={hasObesity} onChange={(e) => setHasObesity(e.target.checked)} className="mt-0.5 text-purple-600 rounded" />
                <div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {lang === 'th' ? 'โรคอ้วนรุนแรง (BMI ≥ 30 kg/m²)' : 'Severe Obesity (BMI ≥ 30 kg/m²)'}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{tx("ต้องการลดน้ำหนักตัวอย่างเร่งด่วน")}</div>
                </div>
              </label>
            </div>

            {/* Cost limitation toggle */}
            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'th' ? 'มีข้อจำกัดเรื่องค่าใช้จ่าย / สิทธิการรักษาเบิกได้เฉพาะยาในบัญชีฯ (NLEM only):' : 'Cost limitations / Restricted to NLEM medications:'}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasCostLimit}
                  onChange={(e) => setHasCostLimit(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-amber-600"></div>
              </label>
            </div>
          </div>

          {/* Results Output Box */}
          <div className="bg-gradient-to-br from-teal-500/10 to-emerald-500/10 dark:from-teal-950/30 dark:to-emerald-950/30 p-5 rounded-2xl border border-teal-200 dark:border-teal-800">
            <div className="mb-4 grid grid-cols-[3fr_3fr_4fr] gap-1 p-1 rounded-xl bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-800" role="group" aria-label={lang === 'th' ? 'เลือกแนวทาง' : 'Choose guideline'} data-guide-toggle>
              {WIZARD_GUIDES.map((g) => (
                <button key={g.key} type="button" onClick={() => setGuide(g.key)} aria-pressed={guide === g.key} data-guideline={g.key}
                  className={`min-h-[44px] px-1 rounded-lg text-xs font-bold transition-colors ${guide === g.key ? 'bg-teal-700 text-white' : 'text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800'}`}>
                  {lang === 'th' ? g.th : g.en}
                </button>
              ))}
            </div>

            {guide === 'thai' && !noAdvice && (
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold px-3 py-1 bg-teal-600 text-white rounded-full">
                {pathwayType === 'diagram2' 
                  ? (lang === 'th' ? 'แผนภูมิที่ 2: ผู้ป่วยที่มีโรคร่วมสำคัญ' : 'CPG Diagram 2: High-Risk Comorbidities') 
                  : (lang === 'th' ? 'แผนภูมิที่ 1: ขั้นตอนการรักษาทั่วไป' : 'CPG Diagram 1: General T2D Pathway')}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {lang === 'th' ? 'ระดับคำแนะนำ: สูงมาก (++ / ระดับ 1)' : 'Recommendation: Strong (++ / Level 1)'}
              </span>
            </div>
            )}

            <p className="text-xs text-slate-700 dark:text-slate-300 font-medium mb-4 leading-relaxed bg-white/70 dark:bg-slate-900/70 p-3 rounded-xl border border-teal-100 dark:border-teal-900/50">
              {rationale}
            </p>

            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2 uppercase tracking-wider">
              {lang === 'th' ? 'ยาที่แนะนำให้เริ่ม:' : 'Recommended Drug Regimen:'}
            </h4>

            <div className="space-y-2.5 mb-4">
              {recommendations.map((rec, i) => (
                <div key={i} className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-teal-200/70 dark:border-teal-800/70 shadow-sm">
                  <div className="text-[11px] font-bold text-teal-700 dark:text-teal-400 mb-1">
                    {rec.priority}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                    {rec.drugGroup}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {lang === 'th' ? rec.reasonTh : rec.reasonEn}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-900 text-xs text-amber-800 dark:text-amber-300">
              <span className="font-bold block mb-0.5">{lang === 'th' ? 'ขั้นตอนการติดตามและปรับยาต่อเนิ่อง:' : 'Escalation & Follow-up:'}</span>
              {escalation}
            </div>
            {guide !== 'thai' && (
              <p className="mt-3 text-xs text-slate-600 dark:text-slate-300" data-guide-source>
                {lang === 'th' ? 'ที่มา: ' : 'Source: '}
                {(guide === 'ada' ? [SRC.ada2027Goals, SRC.ada2027Drugs] : [SRC.easd2026]).map((x, i) => (
                  <React.Fragment key={x.url}>{i > 0 && '; '}<a href={x.url} target="_blank" rel="noopener noreferrer" className="underline text-indigo-700 dark:text-indigo-300">{lang === 'th' ? x.th : x.en}</a></React.Fragment>
                ))}
                {lang === 'th' ? ' ค่าเริ่มต้นของแอปนี้คือ CPG 2566 ของไทย ตรวจสอบทะเบียนยาและสิทธิการรักษาในไทยก่อนใช้' : '. The Thai CPG stays this app\'s default. Check Thai registration and coverage before use.'}
              </p>
            )}
          </div>

          {/* Chart 1 tiers (CPG 2566 p. 84) */}
          {guide === 'thai' && <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60" data-wizard-tiers>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">{lang === 'th' ? 'แผนภูมิที่ 1: ระดับน้ำตาลเมื่อวินิจฉัยและการเริ่มยา' : 'Chart 1: glucose at diagnosis and first treatment'}</h4>
            <div className="space-y-2">
              {guidelinesData.startingAlgorithm.glycemicTiers.map((t, i) => (
                <div key={t.tier} data-tier={t.tier} data-current={!noGlucose && i === tierIdx ? '1' : '0'}
                  className={`p-2.5 rounded-xl border text-xs ${!noGlucose && i === tierIdx ? 'border-teal-500 ring-1 ring-teal-500 bg-teal-50 dark:bg-teal-950/40' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900'}`}>
                  <span className="block font-bold text-slate-800 dark:text-slate-100">{lang === 'th' ? t.conditionTh : t.conditionEn}</span>
                  <span className="block mt-0.5 leading-snug text-slate-600 dark:text-slate-300">{lang === 'th' ? t.actionTh : t.actionEn}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[10px] text-slate-500 dark:text-slate-400" data-source>{lang === 'th' ? 'ที่มา: CPG 2566 แผนภูมิที่ 1 หน้า 84 (กรอบที่เน้น = ตามค่าที่กรอก)' : 'Source: CPG 2566 chart 1, p. 84 (highlighted = from the values entered)'}</p>
          </div>}

          {/* Thai CPG beside ADA/EASD 2026 and ADA 2027 */}
          <FoldSection id="start-compare" tone="indigo" icon={CompareIcon} open={showGuidelines} onToggle={() => setShowGuidelines((v) => !v)}
            title={lang === 'th' ? 'เทียบแนวทางไทยกับต่างประเทศ' : 'Thai guideline compared with ADA and EASD'}>
            <p className="mb-3 text-slate-600 dark:text-slate-300">{lang === 'th' ? 'แอปนี้ใช้ CPG 2566 เป็นหลัก ส่วนอีกสองแนวทางแสดงไว้เพื่อเปรียบเทียบ (เบาหวานชนิดที่ 2 ผู้ใหญ่ที่ไม่ตั้งครรภ์)' : 'This app starts from the Thai CPG 2566 (2023). The other two are shown for comparison (type 2 diabetes, non-pregnant adults).'}</p>
            <div className="space-y-3" data-guideline-compare>
              {guidelinesData.compare.map((row, i) => (
                <div key={i} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden">
                  <h4 className="px-3 py-2 text-sm font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800">{lang === 'th' ? row.topicTh : row.topicEn}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-700">
                    {[['thai', lang === 'th' ? 'ไทย 2566 (ค่าเริ่มต้น)' : 'Thai 2023 (default)'], ['easd', 'ADA/EASD 2026'], ['ada', 'ADA 2027']].map(([k, name]) => (
                      <div key={k} className={`p-3 ${k === 'thai' ? 'bg-teal-50 dark:bg-teal-950/40' : ''}`}>
                        <span className={`block text-xs font-bold ${k === 'thai' ? 'text-teal-800 dark:text-teal-300' : 'text-slate-500 dark:text-slate-400'}`}>{name}</span>
                        <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{lang === 'th' ? row[k][1] : row[k][0]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <SourceLine lang={lang} items={[SRC.cpgGoals, SRC.easd2026, SRC.ada2027Goals, SRC.ada2027Drugs, SRC.ada2027Cv, SRC.ada2027Older]} />
          </FoldSection>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex justify-end">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors">
            {lang === 'th' ? 'ปิดหน้าต่าง' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Modal 2: Insulin Titration & Calculator (CPG 2566 บทที่ 7 & 10) ---
const InsulinCalculatorModal = ({ isOpen, onClose, lang }) => {
  const [weightInput, setWeightInput] = useState('60');
  const [calcMode, setCalcMode] = useState('basal'); // 'basal', 'basal_bolus', 'correction', 'ckd'
  const [tddInput, setTddInput] = useState(''); // empty = 0.5 U/kg estimate, shown beside the box
  const [currentBg, setCurrentBg] = useState('220');
  const [targetBg, setTargetBg] = useState('110');
  const [carbGrams, setCarbGrams] = useState('45');
  const [egfrInput, setEgfrInput] = useState('40');

  if (!isOpen) return null;

  // An empty box or a negative number is "unknown" (N/A), never a stand-in value; 0 g carbohydrate and eGFR 0 are real values
  const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) && n >= 0 ? n : null; };
  const NA = 'N/A';
  const weight = num(weightInput) || null;
  const tddTyped = num(tddInput) || null;
  const tddEst = weight ? Math.round(weight * 0.5) || null : null;
  const tdd = tddInput.trim() ? tddTyped : tddEst;
  const bg = num(currentBg) || null;
  const target = num(targetBg) || null;
  const carbs = num(carbGrams);
  const egfr = num(egfrInput);

  // Calculations
  const basalLow = weight ? (weight * 0.1).toFixed(1) : NA;
  const basalHigh = weight ? (weight * 0.2).toFixed(1) : NA;

  // Basal-Bolus
  const tddEstLow = weight ? (weight * 0.4).toFixed(0) : NA;
  const tddEstHigh = weight ? (weight * 0.6).toFixed(0) : NA;
  // CPG 2566 p. 85: about 30-40% of the total daily dose as basal (midpoint used)
  const basalPart = tdd ? (tdd * 0.35).toFixed(0) : NA;
  const prandialPerMeal = tdd ? (Math.round(tdd * 0.65) / 3).toFixed(0) : NA;

  // ICR & ISF
  // A TDD so large that the ratio rounds to 0 is a typing slip: N/A, not a division by 0
  const icr = (tdd && Math.round(500 / tdd)) || NA; // Rule of 500: 1 U covers X grams
  const isfAnalog = (tdd && Math.round(1800 / tdd)) || NA; // Rule of 1800 for analogs
  const isfRegular = (tdd && Math.round(1500 / tdd)) || NA; // Rule of 1500 for regular insulin

  // Doses for meal + correction: none while glucose is low (<= 70, as in the hypoglycaemia tool) or a value is missing
  const lowBg = bg !== null && bg <= 70;
  const canDose = !lowBg && icr !== NA && isfAnalog !== NA && bg !== null && target !== null && carbs !== null;
  const carbBolus = canDose ? (carbs / icr).toFixed(1) : null;
  const correctionBolus = canDose ? (bg > target ? ((bg - target) / isfAnalog).toFixed(1) : 0) : null;
  const totalMealDose = canDose ? Math.round((parseFloat(carbBolus) + parseFloat(correctionBolus)).toFixed(1)) : null;

  // CKD Dose Adjustment
  let ckdDoseFactor = 1.0;
  let ckdExplanation = '';
  if (egfr === null) {
    ckdDoseFactor = null;
    ckdExplanation = lang === 'th' ? 'ใส่ค่า eGFR เพื่อดูผล' : 'Enter an eGFR to see the result.';
  } else if (egfr < 10) {
    ckdDoseFactor = 0.5;
    ckdExplanation = lang === 'th' 
      ? 'eGFR < 10 มล./นาที หรือผู้ป่วยฟอกไต: ลดขนาดอินซูลินเริ่มต้นลงร้อยละ 50 เนื่องจากไตแทบไม่สามารถทำลายอินซูลินได้ จากนั้นปรับตามระดับน้ำตาล (CPG 2566 หน้า 100)' 
      : 'eGFR < 10 mL/min or Dialysis: Reduce the starting insulin dose by 50% (very low clearance), then adjust to glucose readings (CPG 2566, p. 100).';
  } else if (egfr <= 50) {
    ckdDoseFactor = 0.75;
    ckdExplanation = lang === 'th' 
      ? 'eGFR 10-50 มล./นาที: ลดขนาดอินซูลินเริ่มต้นลงร้อยละ 25 เพื่อป้องกันน้ำตาลต่ำรุนแรง จากนั้นปรับตามระดับน้ำตาล (CPG 2566 หน้า 100)' 
      : 'eGFR 10-50 mL/min: Reduce the starting insulin dose by 25% to prevent severe hypoglycemia, then adjust to glucose readings (CPG 2566, p. 100).';
  } else {
    ckdExplanation = lang === 'th' 
      ? 'eGFR > 50 มล./นาที: ไม่ต้องลดขนาดอินซูลินเริ่มต้นตามค่าไต' 
      : 'eGFR > 50 mL/min: No renal reduction of the starting insulin dose.';
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-blue-50/50 dark:bg-slate-800/40">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-blue-600 text-white shadow-sm shadow-blue-600/30">
              <GuideInsulinIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {lang === 'th' ? 'โปรแกรมคำนวณและปรับขนาดอินซูลิน (Insulin Titration)' : 'Insulin Initiation & Titration Calculator'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'th' ? 'อิงตามเกณฑ์ CPG 2566 บทที่ 7, บทที่ 9 และบทที่ 10' : 'Based on Thai CPG 2023 Chapters 7, 9 & 10'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Calculator Mode Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 px-5 pt-3 bg-slate-50/70 dark:bg-slate-800/20 overflow-x-auto hide-scrollbar gap-2">
          {[
            { key: 'basal', labelTh: '1. เริ่ม Basal Insulin (T2D)', labelEn: '1. Basal Initiation' },
            { key: 'basal_bolus', labelTh: '2. แผน Basal-Bolus', labelEn: '2. Basal-Bolus Regimen' },
            { key: 'correction', labelTh: '3. คำนวณ ICR & ISF (Bolus)', labelEn: '3. ICR & ISF Calculator' },
            { key: 'ckd', labelTh: '4. ปรับขนาดในโรคไต (CKD)', labelEn: '4. Renal Adjustment' },
            { key: 'tables', labelTh: '5. ตารางอินซูลินและ GLP-1', labelEn: '5. Insulin & GLP-1 tables' }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setCalcMode(tab.key)}
              className={`px-3.5 py-2 text-xs font-bold rounded-t-xl transition-colors border-b-2 whitespace-nowrap ${
                calcMode === tab.key
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
              }`}
            >
              {lang === 'th' ? tab.labelTh : tab.labelEn}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {/* Patient Weight Input */}
          <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
            <WeightScaleIcon className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {lang === 'th' ? 'น้ำหนักตัวผู้ป่วย (กก. / kg):' : 'Patient Body Weight (kg):'}
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value)}
                  className="w-32 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-base font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-xs text-slate-500">
                  {tddEst
                    ? (lang === 'th' ? `ประมาณขนาด TDD เริ่มต้น (0.5 U/kg): ${tddEst} ยูนิต/วัน` : `Est. initial TDD (0.5 U/kg): ${tddEst} U/day`)
                    : (lang === 'th' ? 'ใส่น้ำหนักตัว' : 'Enter the body weight')}
                </span>
              </div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mt-2 mb-1" htmlFor="ins-tdd">
                {lang === 'th' ? 'อินซูลินรวมต่อวัน TDD (ยูนิต) สำหรับแท็บ 2 และ 3:' : 'Total daily dose, TDD (U), for tabs 2 and 3:'}
              </label>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <input id="ins-tdd" data-ins-tdd type="number" value={tddInput} placeholder={tddEst ? String(tddEst) : ''}
                  onChange={(e) => setTddInput(e.target.value)}
                  className="w-32 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-base font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500" />
                <span className="text-xs text-slate-500">
                  {tddInput.trim()
                    ? (lang === 'th' ? 'ใช้ค่าที่กรอก' : 'Using the value typed')
                    : (lang === 'th' ? 'เว้นว่าง = ใช้ค่าประมาณ 0.5 U/kg' : 'Empty = the 0.5 U/kg estimate')}
                </span>
              </div>
            </div>
          </div>

          {/* TAB 1: BASAL INITIATION */}
          {calcMode === 'basal' && (
            <div className="space-y-4">
              <div className="bg-blue-50/60 dark:bg-blue-950/40 p-4 rounded-2xl border border-blue-200 dark:border-blue-900">
                <h4 className="text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300 mb-2">
                  {lang === 'th' ? 'ขนาดเริ่มต้นของ Basal Insulin ในผู้ป่วยเบาหวานชนิดที่ 2' : 'Initial Basal Insulin Dosing in T2D'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-blue-100 dark:border-blue-800">
                    <span className="text-xs text-slate-500 block mb-0.5">{lang === 'th' ? 'ตามน้ำหนัก (0.1 - 0.2 ยูนิต/กก./วัน):' : 'Weight-based (0.1 - 0.2 U/kg/day):'}</span>
                    <span className="text-xl font-bold text-blue-600 dark:text-blue-400">{basalLow} - {basalHigh}{tx(" ยูนิต/วัน")}</span>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-blue-100 dark:border-blue-800">
                    <span className="text-xs text-slate-500 block mb-0.5">{lang === 'th' ? 'ขนาดคงที่เริ่มต้น (Fixed Start):' : 'Standard Fixed Start:'}</span>
                    <span className="text-xl font-bold text-slate-800 dark:text-slate-200">{tx("10 ยูนิต ก่อนนอน")}</span>
                  </div>
                </div>

                <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 leading-relaxed">
                  <p><strong>{tx("ตัวเลือกยาฉีด:")}</strong></p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                    <li><strong>NPH:</strong>{tx(" ฉีดก่อนนอน 21.00-23.00 น.")}</li>
                    <li><strong>LAA (Glargine U100 / Detemir):</strong>{tx(" ฉีดตอนเย็นหรือก่อนนอน (glargine U100 ฉีดก่อนอาหารเช้าได้) พิจารณาใช้เมื่อเกิดน้ำตาลต่ำบ่อยจาก NPH")}</li>
                    <li><strong>ULAA (Degludec / Glargine U300):</strong>{tx(" ฉีดวันละครั้งเวลาเดิม เลื่อนได้ไม่เกิน 8-16 ชม. (degludec) และ 3 ชม. (glargine U300) พิจารณาในผู้ที่เกิดน้ำตาลต่ำบ่อยหรือต้องการความสะดวกในการฉีด")}</li>
                  </ul>
                </div>
              </div>

              {/* Titration Rules */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                  <TimerIcon className="w-4 h-4 text-teal-600" />
                  <span>{lang === 'th' ? 'เกณฑ์การปรับขนาดยา (Titration Algorithm - CPG 2566)' : 'Titration Rules'}</span>
                </h4>
                <div className="text-xs text-slate-600 dark:text-slate-300 space-y-2 leading-relaxed">
                  <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200 dark:border-emerald-800">
                    <span className="font-bold text-emerald-800 dark:text-emerald-300 block">{tx("เป้าหมายน้ำตาลอดอาหารตอนเช้า (Fasting Target): 80 - 130 มก./ดล.")}</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>{tx("ตรวจระดับน้ำตาลปลายนิ้วตอนเช้าขณะอดอาหารอย่างน้อยสัปดาห์ละ 3 ครั้ง")}</li>
                    <li>{tx("หากค่าน้ำตาลเช้าเฉลี่ย ")}<strong>{tx("> 130 มก./ดล.")}</strong>{tx(": ปรับเพิ่ม Basal Insulin ครั้งละ ")}<strong>{tx("2 - 4 ยูนิต ทุก 3 - 7 วัน")}</strong>{tx(" จนบรรลุเป้าหมาย")}</li>
                    <li>{tx("หากเกิดภาวะน้ำตาลต่ำ: ")}<strong>{tx("หาสาเหตุก่อน ถ้าไม่พบสาเหตุให้ลดขนาดยาลงร้อยละ 10-20")}</strong></li>
                    <li>{tx("หากขนาดยา Basal Insulin เกิน ")}<strong>{tx("0.5 ยูนิต/กก./วัน")}</strong>{tx(" แล้ว A1C ยังไม่ถึงเป้าหมาย: พิจารณาเริ่ม Basal-Plus (เพิ่มยาฉีดออกฤทธิ์เร็ว 1 มื้อ) หรือ Basal-Bolus")}</li>
                  </ul>
                  <p className="text-[10px] leading-snug text-slate-500 dark:text-slate-400" data-source>{lang === 'th' ? 'ที่มา: CPG 2566 หน้า 30 และ 83-84 (เป้าหมาย, 0.1-0.2 ยูนิต/กก., เพิ่ม 2-4 ยูนิตทุก 3-7 วัน); ADA/EASD consensus 2018 รูปที่ 7 (เริ่ม 10 ยูนิต/วัน, ลดร้อยละ 10-20 เมื่อน้ำตาลต่ำ); ADA/EASD consensus 2022 (basal มักเกิน 0.5 ยูนิต/กก. ก่อนต้องเพิ่มยาก่อนอาหาร)' : 'Sources: CPG 2566 p. 30 and 83-84 (target, 0.1-0.2 U/kg, +2-4 U every 3-7 days); ADA/EASD consensus 2018, figure 7 (start 10 U/day; lower 10-20% for hypoglycaemia); ADA/EASD consensus 2022 (basal typically > 0.5 U/kg before mealtime insulin is added)'}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BASAL-BOLUS REGIMEN */}
          {calcMode === 'basal_bolus' && (
            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-3">
                  {lang === 'th' ? 'การคำนวณสัดส่วน Total Daily Dose (TDD) สำหรับ Basal-Bolus' : 'Basal-Bolus TDD Partitioning'}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] text-slate-500 block">{tx("TDD ทั้งวัน (0.4 - 0.6 U/kg)")}</span>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">{tddEstLow} - {tddEstHigh}{tx(" ยูนิต/วัน")}</span>
                  </div>
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl border border-indigo-200 dark:border-indigo-800">
                    <span className="text-[11px] text-indigo-700 dark:text-indigo-300 block font-semibold">Basal Insulin (30-40% TDD, CPG)</span>
                    <span className="text-lg font-bold text-indigo-700 dark:text-indigo-400">~{basalPart}{tx(" ยูนิต ก่อนนอน")}</span>
                  </div>
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-800">
                    <span className="text-[11px] text-amber-700 dark:text-amber-300 block font-semibold">Prandial Insulin (60-70% TDD)</span>
                    <span className="text-lg font-bold text-amber-700 dark:text-amber-400">~{prandialPerMeal}{tx(" ยูนิต/มื้อ (3 มื้อ)")}</span>
                  </div>
                </div>

                <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 space-y-2 leading-relaxed">
                  <p><strong>{tx("ตัวอย่างตารางการฉีด 4 เข็มต่อวัน (Multiple Daily Injections - MDI):")}</strong></p>
                  <div className="grid grid-cols-4 gap-2 text-center pt-1 font-semibold">
                    <div className="p-2 bg-amber-50 dark:bg-amber-950/50 rounded-lg border border-amber-200 dark:border-amber-900">
                      <span className="block text-[10px] text-slate-500">{tx("ก่อนอาหารเช้า")}</span>
                      <span className="text-amber-700 dark:text-amber-300">{prandialPerMeal} U (RI/RAA)</span>
                    </div>
                    <div className="p-2 bg-amber-50 dark:bg-amber-950/50 rounded-lg border border-amber-200 dark:border-amber-900">
                      <span className="block text-[10px] text-slate-500">{tx("ก่อนอาหารเที่ยง")}</span>
                      <span className="text-amber-700 dark:text-amber-300">{prandialPerMeal} U (RI/RAA)</span>
                    </div>
                    <div className="p-2 bg-amber-50 dark:bg-amber-950/50 rounded-lg border border-amber-200 dark:border-amber-900">
                      <span className="block text-[10px] text-slate-500">{tx("ก่อนอาหารเย็น")}</span>
                      <span className="text-amber-700 dark:text-amber-300">{prandialPerMeal} U (RI/RAA)</span>
                    </div>
                    <div className="p-2 bg-indigo-50 dark:bg-indigo-950/50 rounded-lg border border-indigo-200 dark:border-indigo-900">
                      <span className="block text-[10px] text-slate-500">{tx("ก่อนนอน (21-23น.)")}</span>
                      <span className="text-indigo-700 dark:text-indigo-300">{basalPart} U (NPH/LAA)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ICR & ISF */}
          {calcMode === 'correction' && (
            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-1.5">
                  <CalculatorIcon className="w-4 h-4 text-blue-600" />
                  <span>{lang === 'th' ? 'การคำนวณอัตราส่วนคาร์โบไฮเดรต (ICR) และความไวอินซูลิน (ISF)' : 'Carb Ratio & Sensitivity Factors'}</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] text-slate-500 block font-semibold">{tx("กฎ 500 (Insulin-to-Carb Ratio: ICR)")}</span>
                    <span className="text-lg font-bold text-teal-600 dark:text-teal-400">1 U : {icr}{tx(" กรัมคาร์โบไฮเดรต")}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">{tx("สูตร: 500 ÷ TDD (")}{tdd ?? 'N/A'} U)</p>
                  </div>
                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[11px] text-slate-500 block font-semibold">{tx("กฎ 1800 (Insulin Sensitivity Factor: ISF)")}</span>
                    <span className="text-lg font-bold text-blue-600 dark:text-blue-400">{tx("1 U ลดน้ำตาล ")}{isfAnalog}{tx(" มก./ดล.")}</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">{tx("สูตร: 1800 ÷ TDD (หรือ 1500 ÷ TDD สำหรับ RI = ")}{isfRegular}{tx(" มก./ดล.)")}</p>
                  </div>
                </div>

                <p className="mb-3 text-[10px] leading-snug text-slate-500 dark:text-slate-400" data-source>{lang === 'th' ? 'ที่มา: กฎ 500, 1800 และ 1500 เป็นค่าประมาณเริ่มต้นที่ไม่มีใน CPG 2566 (Toyoshima 2015 Diabetol Metab Syndr; Stoller 2002 Postgrad Med) ค่าจริงของแต่ละคนอาจต่างไป (Hegab 2019 Pediatr Diabetes) ให้ปรับตามผลน้ำตาล' : 'Sources: the 500, 1800 and 1500 rules are starting estimates not given in CPG 2566 (Toyoshima 2015, Diabetol Metab Syndr; Stoller 2002, Postgrad Med); individual values can differ (Hegab 2019, Pediatr Diabetes), so adjust to glucose results'}</p>

                {/* Live Bolus Calculator */}
                <div className="p-4 bg-teal-50/50 dark:bg-teal-950/30 rounded-xl border border-teal-200 dark:border-teal-800 space-y-3">
                  <span className="text-xs font-bold text-teal-800 dark:text-teal-300 block">
                    {lang === 'th' ? 'คำนวณขนาดยาฉีดก่อนมื้ออาหาร (Meal + Correction Bolus):' : 'Pre-meal Bolus Dose Calculator:'}
                  </span>

                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">{tx("ค่าน้ำตาลขณะนี้")}</label>
                      <input type="number" value={currentBg} onChange={e => setCurrentBg(e.target.value)} className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 dark:bg-slate-900 font-bold" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">{tx("ค่าน้ำตาลเป้าหมาย")}</label>
                      <input type="number" value={targetBg} onChange={e => setTargetBg(e.target.value)} className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 dark:bg-slate-900 font-bold" />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">{tx("คาร์บมื้อนี้ (กรัม)")}</label>
                      <input type="number" value={carbGrams} onChange={e => setCarbGrams(e.target.value)} className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 dark:bg-slate-900 font-bold" />
                    </div>
                  </div>

                  {canDose ? (
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-teal-200 dark:border-teal-800 text-xs flex items-center justify-between" data-meal-dose>
                      <div>
                        <span className="text-slate-500 block">{tx("ยาตามมื้ออาหาร: ")}{carbBolus}{tx(" U + ยาปรับแก้: ")}{correctionBolus} U</span>
                        <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{tx("ขนาดยาฉีดที่แนะนำมื้อนี้:")}</span>
                      </div>
                      <span className="text-2xl font-extrabold text-teal-600 dark:text-teal-400">{totalMealDose}{tx(" ยูนิต")}</span>
                    </div>
                  ) : (
                    <p className={`p-3 rounded-xl border text-sm font-bold ${lowBg ? 'bg-rose-50 border-rose-300 text-rose-800 dark:bg-rose-950 dark:border-rose-800 dark:text-rose-200' : 'bg-white border-slate-200 text-slate-700 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-200'}`} data-meal-dose role="alert">
                      {lowBg
                        ? (lang === 'th' ? 'น้ำตาล ≤ 70 มก./ดล.: ไม่คำนวณขนาดยา ให้แก้ภาวะน้ำตาลต่ำก่อน (กฎ 15)' : 'Glucose ≤ 70 mg/dL: no dose is calculated. Treat the low glucose first (Rule of 15).')
                        : (lang === 'th' ? 'N/A: ใส่ค่าน้ำตาลขณะนี้ ค่าเป้าหมาย คาร์บ (ใส่ 0 ได้) และ TDD หรือน้ำหนัก' : 'N/A: enter current glucose, target, carbohydrate (0 is allowed) and TDD or weight.')}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CKD DOSE ADJUSTMENT */}
          {calcMode === 'ckd' && (
            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
                  {lang === 'th' ? 'การลดขนาดอินซูลินเริ่มต้นในผู้ป่วยโรคไตเรื้อรัง' : 'Starting Insulin Dose in CKD'}
                </h4>

                <div className="mb-4">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {tx("ค่า eGFR ของผู้ป่วย (มล./นาที/1.73 ตร.ม.):")}
                  </label>
                  <input
                    type="number"
                    value={egfrInput}
                    onChange={(e) => setEgfrInput(e.target.value)}
                    className="w-40 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-base font-bold text-slate-900 dark:text-white"
                  />
                </div>

                <div className={`p-4 rounded-2xl border mb-3 ${
                  egfr === null
                    ? 'bg-slate-50 border-slate-300 dark:bg-slate-800/60 dark:border-slate-700'
                    : egfr < 10 
                    ? 'bg-rose-50 border-rose-300 dark:bg-rose-950/40 dark:border-rose-900' 
                    : egfr <= 50 
                      ? 'bg-amber-50 border-amber-300 dark:bg-amber-950/40 dark:border-amber-900' 
                      : 'bg-emerald-50 border-emerald-300 dark:bg-emerald-950/40 dark:border-emerald-900'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      {lang === 'th' ? 'ผลการคำนวณสัดส่วนขนาดยา:' : 'Dose Modification Factor:'}
                    </span>
                    <span className="text-base font-extrabold text-slate-900 dark:text-white">
                      {ckdDoseFactor === null ? 'N/A' : ckdDoseFactor === 1.0 ? tx("100% (ขนาดยาปกติ)") : txf("ลดลงเหลือ {}% ของขนาดเริ่มต้นปกติ", [ckdDoseFactor * 100])}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                    {ckdExplanation}
                  </p>
                </div>

                <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400 space-y-1.5">
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">{tx("ข้อควรระวังในผู้ป่วยฟอกเลือด (Hemodialysis):")}</span>
                  <p>{tx("• ตรวจระดับน้ำตาลก่อนและหลังฟอกเลือดทุกครั้ง เพื่อป้องกันและแก้ไขภาวะน้ำตาลต่ำ")}</p>
                  <p>{tx("• หลีกเลี่ยง glipizide และ gliclazide เพราะน้ำตาลผันแปรระหว่างฟอกเลือด ใช้ glinide หรือ DPP-4 inhibitor ร่วมกับอินซูลินได้")}</p>
                  <p>{tx("• ระวังการใช้ pioglitazone เพราะบวมน้ำและหัวใจล้มเหลว")}</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: INSULIN AND GLP-1 TABLES (CPG 2566 Tables 2-3, p. 80-81) */}
          {calcMode === 'tables' && (
            <div className="space-y-4" data-insulin-tables>
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">{lang === 'th' ? 'อินซูลินในประเทศไทยและเวลาการออกฤทธิ์' : 'Insulins in Thailand and their time course'}</h4>
                <div className="overflow-x-auto relative rounded-xl border border-slate-200 dark:border-slate-700">
                  <table className="w-full min-w-[640px] text-xs border-separate border-spacing-0">
                    <thead><tr className="bg-white dark:bg-slate-900 text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <th className="px-2 py-1.5 text-left">{lang === 'th' ? 'ชนิด' : 'Type'}</th><th className="px-2 py-1.5 text-left">{lang === 'th' ? 'เริ่มออกฤทธิ์' : 'Onset'}</th><th className="px-2 py-1.5 text-left">{lang === 'th' ? 'สูงสุด' : 'Peak'}</th><th className="px-2 py-1.5 text-left">{lang === 'th' ? 'ระยะเวลา' : 'Duration'}</th><th className="px-2 py-1.5 text-left">{lang === 'th' ? 'วิธีใช้' : 'How it is used'}</th>
                    </tr></thead>
                    <tbody>
                      {guidelinesData.insulinsTable.map((r, i) => { const g = GD().insulinsTable[i]; return (
                        <tr key={i}>
                          <td className="px-2 py-1.5 border-t border-slate-200 dark:border-slate-700 align-top min-w-[170px]"><span className="block font-semibold text-slate-800 dark:text-slate-100">{lang === 'th' ? r.categoryTh : r.categoryEn}</span><span className="block text-[10px] text-slate-500 dark:text-slate-400">{r.brands}</span></td>
                          <td className="px-2 py-1.5 border-t border-slate-200 dark:border-slate-700 align-top text-slate-700 dark:text-slate-300">{g.onset}</td>
                          <td className="px-2 py-1.5 border-t border-slate-200 dark:border-slate-700 align-top text-slate-700 dark:text-slate-300">{g.peak}</td>
                          <td className="px-2 py-1.5 border-t border-slate-200 dark:border-slate-700 align-top text-slate-700 dark:text-slate-300">{g.duration}</td>
                          <td className="px-2 py-1.5 border-t border-slate-200 dark:border-slate-700 align-top min-w-[180px] text-slate-600 dark:text-slate-300 leading-snug">{lang === 'th' ? r.notesTh : r.notesEn}</td>
                        </tr>); })}
                    </tbody>
                  </table>
                </div>
                <p className="mt-1.5 text-[10px] text-slate-500 dark:text-slate-400" data-source>{lang === 'th' ? 'ที่มา: CPG 2566 ตารางที่ 2 หน้า 80; วิธีใช้จากหน้า 83-85 และ 142' : 'Source: CPG 2566 Table 2, p. 80; use from p. 83-85 and 142'}</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">{lang === 'th' ? 'ยา GLP-1 analog ในประเทศไทยและการบริหารยา' : 'GLP-1 analogs in Thailand and how they are given'}</h4>
                <div className="overflow-x-auto relative rounded-xl border border-slate-200 dark:border-slate-700">
                  <table className="w-full min-w-[560px] text-xs border-separate border-spacing-0">
                    <thead><tr className="bg-white dark:bg-slate-900 text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      <th className="px-2 py-1.5 text-left">{lang === 'th' ? 'ยา' : 'Drug'}</th><th className="px-2 py-1.5 text-left">Half-life</th><th className="px-2 py-1.5 text-left">{lang === 'th' ? 'ขนาดที่ใช้รักษา' : 'Therapeutic dose'}</th><th className="px-2 py-1.5 text-left">{lang === 'th' ? 'ความถี่' : 'Frequency'}</th>
                    </tr></thead>
                    <tbody>
                      {GD().glp1Table.map((r, i) => (
                        <tr key={i}>
                          <td className="px-2 py-1.5 border-t border-slate-200 dark:border-slate-700 align-top min-w-[170px] font-semibold text-slate-800 dark:text-slate-100">{r.name}</td>
                          <td className="px-2 py-1.5 border-t border-slate-200 dark:border-slate-700 align-top text-slate-700 dark:text-slate-300 whitespace-nowrap">{r.halfLife}</td>
                          <td className="px-2 py-1.5 border-t border-slate-200 dark:border-slate-700 align-top min-w-[160px] text-slate-700 dark:text-slate-300 leading-snug">{r.dose}</td>
                          <td className="px-2 py-1.5 border-t border-slate-200 dark:border-slate-700 align-top text-slate-700 dark:text-slate-300 whitespace-nowrap">{r.frequency}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-1.5 text-[10px] text-slate-500 dark:text-slate-400" data-source>{lang === 'th' ? 'ที่มา: CPG 2566 ตารางที่ 3 หน้า 81 (ขนาดเริ่มต้นและการปรับขนาดดูที่การ์ดยา ตามเอกสารกำกับยา)' : 'Source: CPG 2566 Table 3, p. 81 (start and titration doses are on the drug cards, from the product labels)'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex justify-end">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors">
            {lang === 'th' ? 'ปิดหน้าต่าง' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ADA/KDIGO consensus report 2022, Table 4 (from US package inserts), and cirrhosis advice: [English, Thai].
// Cell tone: g no change or usual dose, y change or caution, r do not use, n no source.
const NO_CHANGE = ['g', 'No dose change', 'ไม่ต้องปรับขนาดยา'];
const NOT_REC = ['r', 'Not recommended', 'ไม่แนะนำให้ใช้'];
const KDIGO_ROWS = [
  { drug: 'Metformin', cells: [['y', 'Reduce to 1,000 mg/day', 'ลดเหลือ 1,000 มก./วัน'], ['r', 'Contraindicated', 'ห้ามใช้'], ['r', 'Contraindicated', 'ห้ามใช้']] },
  { drug: 'Insulin', cells: Array(3).fill(['y', 'Start low and increase slowly to avoid hypoglycaemia', 'เริ่มขนาดต่ำและเพิ่มช้าๆ เพื่อเลี่ยงน้ำตาลต่ำ']) },
  { drug: 'Dapagliflozin', differs: true, cells: [['g', '10 mg daily', '10 มก. วันละครั้ง'], ['y', 'eGFR 25-29: 10 mg daily. eGFR < 25: do not start; may continue if tolerated until dialysis', 'eGFR 25-29: 10 มก. วันละครั้ง; eGFR < 25: ไม่เริ่มยา แต่ใช้ต่อได้หากทนยาได้จนถึงฟอกไต'], ['y', 'Do not start; may continue if tolerated until dialysis', 'ไม่เริ่มยา แต่ใช้ต่อได้หากทนยาได้จนถึงฟอกไต']] },
  { drug: 'Empagliflozin', differs: true, cells: [['g', '10 mg daily', '10 มก. วันละครั้ง'], ['y', 'eGFR 20-29: 10 mg daily (not for glucose control). eGFR < 20: do not start; may continue if tolerated until dialysis', 'eGFR 20-29: 10 มก. วันละครั้ง (ไม่ใช่เพื่อคุมน้ำตาล); eGFR < 20: ไม่เริ่มยา แต่ใช้ต่อได้หากทนยาได้จนถึงฟอกไต'], ['y', 'Do not start; may continue if tolerated until dialysis', 'ไม่เริ่มยา แต่ใช้ต่อได้หากทนยาได้จนถึงฟอกไต']] },
  { drug: 'Canagliflozin', differs: true, cells: [['g', 'Maximum 100 mg daily', 'ไม่เกิน 100 มก./วัน'], ...Array(2).fill(['y', 'Do not start; may continue 100 mg daily if tolerated until dialysis', 'ไม่เริ่มยา แต่ใช้ 100 มก./วัน ต่อได้หากทนยาได้จนถึงฟอกไต'])] },
  { drug: 'Ertugliflozin', cells: Array(3).fill(NOT_REC) },
  { drug: 'Semaglutide, dulaglutide, liraglutide', differs: true, cells: Array(3).fill(NO_CHANGE) },
  { drug: 'Exenatide', cells: [['y', 'Caution when starting or increasing the dose; avoid the once-weekly form', 'ระวังเมื่อเริ่มหรือเพิ่มขนาดยา; เลี่ยงชนิดสัปดาห์ละครั้ง'], NOT_REC, NOT_REC] },
  { drug: 'Lixisenatide', cells: [NO_CHANGE, NO_CHANGE, NOT_REC] },
  { drug: 'Linagliptin', cells: Array(3).fill(NO_CHANGE) },
  { drug: 'Sitagliptin', cells: [['g', 'Maximum 50 mg daily', 'ไม่เกิน 50 มก./วัน'], ...Array(2).fill(['g', 'Maximum 25 mg daily', 'ไม่เกิน 25 มก./วัน'])] },
  { drug: 'Alogliptin', cells: [['g', 'Maximum 12.5 mg daily', 'ไม่เกิน 12.5 มก./วัน'], ...Array(2).fill(['g', 'Maximum 6.25 mg daily', 'ไม่เกิน 6.25 มก./วัน'])] },
  { drug: 'Saxagliptin', cells: Array(3).fill(['g', 'Maximum 2.5 mg daily', 'ไม่เกิน 2.5 มก./วัน']) },
  { drug: 'Glimepiride', differs: true, cells: Array(3).fill(['y', 'Start at 1 mg daily and increase slowly', 'เริ่ม 1 มก./วัน และเพิ่มช้าๆ']) },
  { drug: 'Glipizide', cells: Array(3).fill(['y', 'Start low (such as 2.5 mg once daily) and increase slowly', 'เริ่มขนาดต่ำ (เช่น 2.5 มก. วันละครั้ง) และเพิ่มช้าๆ']) },
  { drug: 'Glibenclamide (glyburide)', cells: Array(3).fill(NOT_REC) },
  { drug: 'Pioglitazone', cells: Array(3).fill(NO_CHANGE) },
  { drug: 'Acarbose, miglitol', cells: [NO_CHANGE, NOT_REC, NOT_REC] }
];
// Columns: Child-Pugh A, B / C. src says where each row comes from.
const CIRRHOSIS_ROWS = [
  { drug: 'Insulin', src: ['ADA/EASD 2026; US label (Lantus)', 'ADA/EASD 2026; ฉลากสหรัฐฯ (Lantus)'], cells: [['g', 'Can be used; check glucose often and adjust the dose', 'ใช้ได้; ตรวจน้ำตาลบ่อยและปรับขนาดยา'], ['g', 'Preferred if decompensated. Check glucose often: hypoglycaemia risk is higher', 'ยาที่ควรเลือกเมื่อเป็นระยะ decompensated ตรวจน้ำตาลบ่อย เพราะเสี่ยงน้ำตาลต่ำมากขึ้น']] },
  { drug: 'Linagliptin', src: ['US label (drug-level study in A, B and C)', 'ฉลากสหรัฐฯ (ศึกษาระดับยาใน A, B และ C)'], cells: [NO_CHANGE, NO_CHANGE] },
  { drug: 'Sitagliptin', src: ['EU and US labels', 'ฉลากยุโรปและสหรัฐฯ'], cells: [NO_CHANGE, ['y', 'B: no dose change. C: not studied, use with care', 'B: ไม่ต้องปรับขนาดยา; C: ไม่มีการศึกษา ใช้ด้วยความระมัดระวัง']] },
  { drug: 'Alogliptin', src: ['US label', 'ฉลากสหรัฐฯ'], cells: [['y', 'No dose change; caution (reports of liver failure)', 'ไม่ต้องปรับขนาดยา; ใช้ด้วยความระมัดระวัง (มีรายงานตับวาย)'], ['y', 'B: no dose change, with caution. C: not studied', 'B: ไม่ต้องปรับขนาดยา ใช้ด้วยความระมัดระวัง; C: ไม่มีการศึกษา']] },
  { drug: 'Vildagliptin', src: ['EU label', 'ฉลากยุโรป'], cells: [['r', 'Do not use in liver impairment', 'ห้ามใช้ในภาวะตับบกพร่อง'], ['r', 'Do not use in liver impairment', 'ห้ามใช้ในภาวะตับบกพร่อง']] },
  { drug: 'Empagliflozin', src: ['EASL 2024; US label', 'EASL 2024; ฉลากสหรัฐฯ'], cells: [['g', 'Can be used', 'ใช้ได้'], ['y', 'B: can be used. C: no guideline advice; drug level about 75% higher', 'B: ใช้ได้; C: ไม่มีคำแนะนำในแนวทาง; ระดับยาสูงขึ้นประมาณ 75%']] },
  { drug: 'Dapagliflozin', src: ['EASL 2024; EU label', 'EASL 2024; ฉลากยุโรป'], cells: [['g', 'Can be used', 'ใช้ได้'], ['y', 'B: can be used. C: no guideline advice; label starts at 5 mg, then 10 mg if tolerated', 'B: ใช้ได้; C: ไม่มีคำแนะนำในแนวทาง; ฉลากให้เริ่ม 5 มก. แล้วเพิ่มเป็น 10 มก. หากทนยาได้']] },
  { drug: 'Canagliflozin', src: ['EASL 2024; US label', 'EASL 2024; ฉลากสหรัฐฯ'], cells: [['g', 'Can be used', 'ใช้ได้'], ['y', 'B: can be used. C: not recommended (not studied)', 'B: ใช้ได้; C: ไม่แนะนำให้ใช้ (ไม่มีการศึกษา)']] },
  { drug: 'Semaglutide, dulaglutide, liraglutide', src: ['EASL 2024; US and EU labels', 'EASL 2024; ฉลากสหรัฐฯ และยุโรป'], cells: [['g', 'Can be used', 'ใช้ได้'], ['y', 'Little experience. Labels: no dose change, use with caution', 'ข้อมูลจำกัด ฉลาก: ไม่ต้องปรับขนาดยา ใช้ด้วยความระมัดระวัง']] },
  { drug: 'Tirzepatide', src: ['US label (drug-level study only)', 'ฉลากสหรัฐฯ (ศึกษาเฉพาะระดับยา)'], cells: [['y', 'No dose change. Guideline: N/A', 'ไม่ต้องปรับขนาดยา แนวทาง: N/A'], ['y', 'No dose change. Guideline: N/A', 'ไม่ต้องปรับขนาดยา แนวทาง: N/A']] },
  { drug: 'Metformin', src: ['EASL 2024; US label', 'EASL 2024; ฉลากสหรัฐฯ'], cells: [['y', 'Can be used if compensated with good kidney function. The US label advises against use in any liver impairment', 'ใช้ได้หากเป็นระยะ compensated และไตทำงานดี ฉลากสหรัฐฯ ไม่แนะนำในภาวะตับบกพร่องทุกระดับ'], ['r', 'Do not use if decompensated: risk of lactic acidosis', 'ห้ามใช้เมื่อเป็นระยะ decompensated: เสี่ยง lactic acidosis']] },
  { drug: 'Sulfonylureas', src: ['EASL 2024; US label (glipizide)', 'EASL 2024; ฉลากสหรัฐฯ (glipizide)'], cells: [['y', 'Caution: hypoglycaemia. Glipizide may start at 2.5 mg', 'ระวังน้ำตาลต่ำ Glipizide อาจเริ่มที่ 2.5 มก.'], ['r', 'Avoid if decompensated: hypoglycaemia', 'หลีกเลี่ยงเมื่อเป็นระยะ decompensated: น้ำตาลต่ำ']] },
  { drug: 'Repaglinide', src: ['EU label', 'ฉลากยุโรป'], cells: [['y', 'Not studied; drug level is higher', 'ไม่มีการศึกษา; ระดับยาสูงขึ้น'], ['r', 'Moderate: not recommended. Severe: contraindicated', 'ปานกลาง: ไม่แนะนำ รุนแรง: ห้ามใช้']] },
  { drug: 'Pioglitazone', src: ['US label', 'ฉลากสหรัฐฯ'], cells: [['y', 'No dose change; check liver tests first, use with caution', 'ไม่ต้องปรับขนาดยา; ตรวจการทำงานของตับก่อน ใช้ด้วยความระมัดระวัง'], ['n', 'Label: no dose change, with caution. Guideline: N/A. Can cause fluid retention', 'ฉลาก: ไม่ต้องปรับขนาดยา ใช้ด้วยความระมัดระวัง แนวทาง: N/A อาจทำให้บวมน้ำ']] },
  { drug: 'Acarbose', src: ['US label', 'ฉลากสหรัฐฯ'], cells: [['r', 'Contraindicated in cirrhosis', 'ห้ามใช้ในโรคตับแข็ง'], ['r', 'Contraindicated in cirrhosis', 'ห้ามใช้ในโรคตับแข็ง']] }
];
const CELL_TONE = {
  g: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200',
  y: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200',
  r: 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200',
  n: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
};
// Drug rows with one coloured cell per column; neighbours that say the same are joined. only = index of the single column to show
const StageTable = ({ rows, heads, joined, only, lang, name }) => {
  const th = lang === 'th';
  return (
    <div className="space-y-2" data-stage-table={name}>
      {rows.map((row) => {
        const cells = [];
        row.cells.forEach((c, i) => {
          if (only !== null && i !== only) return;
          const last = cells[cells.length - 1];
          if (last && last.c[0] === c[0] && last.c[1] === c[1]) last.to = i; else cells.push({ c, from: i, to: i });
        });
        const cols = only === null ? heads.length : 1;
        return (
          <div key={row.drug} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2.5" data-stage-row={row.drug}>
            <div className="flex flex-wrap items-baseline gap-x-2 mb-1.5">
              <span className="text-sm font-bold text-slate-900 dark:text-white">{row.drug}</span>
              {row.differs && <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">{th ? 'ต่างจาก CPG ไทย' : 'Differs from Thai CPG'}</span>}
              {row.src && <span className="text-xs text-slate-500 dark:text-slate-400">{row.src[th ? 1 : 0]}</span>}
            </div>
            <div className={`grid grid-cols-1 gap-1 ${cols === 3 ? 'sm:grid-cols-3' : cols === 2 ? 'sm:grid-cols-2' : ''}`}>
              {cells.map(({ c, from, to }) => (
                <div key={from} data-tone={c[0]} className={`rounded-lg px-2.5 py-1.5 text-xs leading-snug ${CELL_TONE[c[0]]} ${to - from === 2 ? 'sm:col-span-3' : to - from === 1 ? 'sm:col-span-2' : ''}`}>
                  <span className="block font-bold opacity-80">{(joined[`${from}-${to}`] || heads[from])[th ? 1 : 0]}</span>
                  <span className="block font-semibold">{th ? c[2] : c[1]}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// --- Modal 3: CKD Renal Adjustment Matrix (CPG 2566 ตารางที่ 2 หน้า 98) ---
const CkdMatrixModal = ({ isOpen, onClose, lang }) => {
  const [userEgfr, setUserEgfr] = useState('');
  const numEgfr = parseFloat(userEgfr);
  const isFiltering = !isNaN(numEgfr) && numEgfr >= 0;
  const [view, setView] = useState('cpg'); // 'cpg' | 'kdigo' | 'liver'
  const th = lang === 'th';
  // Column for the eGFR typed in; null = show every column (nothing typed, or eGFR above the table's range)
  const stage = !isFiltering ? null : view === 'kdigo'
    ? (numEgfr >= 45 ? null : numEgfr >= 30 ? 0 : numEgfr >= 15 ? 1 : 2)
    : (numEgfr >= 60 ? null : numEgfr >= 30 ? 0 : numEgfr >= 15 ? 1 : 2);
  const showCol = (i) => stage === null || stage === i;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-emerald-50/50 dark:bg-slate-800/40">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-600 text-white shadow-sm shadow-emerald-600/30">
              <GuideKidneyIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {view === 'liver'
                  ? (th ? 'ยาลดระดับน้ำตาลในผู้ป่วยโรคตับแข็ง (cirrhosis)' : 'Diabetes Drugs in Cirrhosis')
                  : th ? 'ตารางการปรับยาลดระดับน้ำตาลในผู้ป่วยโรคไตเรื้อรัง (CKD)' : 'Renal Dose Adjustment Matrix (CKD Stages 3-5 & Dialysis)'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {view === 'liver'
                  ? (th ? 'จากแนวทาง EASL 2024, ADA/EASD 2026 และฉลากยา' : 'From EASL 2024, ADA/EASD 2026 and drug labels')
                  : view === 'kdigo'
                    ? (th ? 'รายงาน ADA/KDIGO 2022 ตารางที่ 4 (ข้อมูลจากฉลากยาสหรัฐฯ)' : 'ADA/KDIGO report 2022, Table 4 (from US drug labels)')
                    : th ? 'ตามแนวทางเวชปฏิบัติสำหรับโรคเบาหวาน 2566 ตารางที่ 2 หน้า 98' : 'Based on Thai CPG 2023 Table 2 (Chapter 9)'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Kidney by the Thai CPG or ADA/KDIGO, or cirrhosis */}
        <div className="px-4 pt-3 bg-slate-50 dark:bg-slate-800/50">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800" role="group" aria-label={th ? 'เลือกตาราง' : 'Choose table'} data-kidney-toggle>
            {[['cpg', 'Kidney: Thai CPG', 'ไต: CPG ไทย'], ['kdigo', 'Kidney: ADA/KDIGO', 'ไต: ADA/KDIGO'], ['liver', 'Cirrhosis', 'ตับแข็ง']].map(([k, en, thai]) => (
              <button key={k} type="button" onClick={() => setView(k)} aria-pressed={view === k} data-view={k}
                className={`min-h-[44px] px-1 rounded-lg text-xs font-bold leading-tight transition-colors ${view === k ? 'bg-emerald-700 text-white' : 'text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-800'}`}>
                {th ? thai : en}
              </button>
            ))}
          </div>
        </div>

        {/* Live Filter Bar */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          {view !== 'liver' && <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {lang === 'th' ? 'ทดสอบกรองตามค่า eGFR ของผู้ป่วย:' : 'Filter by Patient eGFR:'}
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                value={userEgfr}
                onChange={e => setUserEgfr(e.target.value)}
                placeholder={tx("เช่น 28")}
                className="w-24 px-3 py-1.5 text-xs font-bold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl"
              />
              <span className="text-xs text-slate-500">{tx("มล./นาที")}</span>
            </div>
            {isFiltering && (
              <p className="w-full text-xs font-semibold text-slate-600 dark:text-slate-300" data-egfr-note>
                {stage !== null
                  ? (th ? 'แสดงเฉพาะคอลัมน์ของ eGFR นี้ ลบตัวเลขเพื่อดูทุกระยะ' : 'Showing only the column for this eGFR. Clear the box to see every stage.')
                  : view === 'kdigo'
                    ? (th ? 'ตารางนี้เริ่มที่ eGFR < 45' : 'This table starts at eGFR < 45.')
                    : (th ? 'ตารางนี้เริ่มที่ eGFR < 60' : 'This table starts at eGFR < 60.')}
              </p>
            )}
          </div>}

          <div className="flex items-center gap-2 text-xs">
            <span className="flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>{tx(" ปกติ")}</span>
            <span className="flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>{tx(" ปรับขนาดยา")}</span>
            <span className="flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-400"><span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>{tx(" ห้ามใช้")}</span>
          </div>
        </div>

        {/* Table Body */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1">
          {view === 'kdigo' && <>
            <StageTable name="kdigo" lang={lang} only={stage} rows={KDIGO_ROWS} heads={[['eGFR 30-44', 'eGFR 30-44'], ['eGFR 15-29', 'eGFR 15-29'], ['eGFR < 15', 'eGFR < 15']]}
              joined={{ '0-1': ['eGFR 15-44', 'eGFR 15-44'], '1-2': ['eGFR < 30', 'eGFR < 30'], '0-2': ['eGFR < 45', 'eGFR < 45'] }} />
            <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">{th ? 'ตารางนี้มาจากฉลากยาสหรัฐฯ ปี 2022 ไม่ใช่คำแนะนำของรายงานเอง ยาบางตัวไม่มีในคู่มือนี้ ค่าเริ่มต้นของแอปคือ CPG ไทย' : 'These doses come from US drug labels as of 2022, not from the report\'s own advice. Some drugs are not in this guide. The Thai CPG stays the default.'}</p>
            <SourceLine lang={lang} items={[SRC.adaKdigo2022]} />
          </>}
          {view === 'liver' && <>
            <StageTable name="liver" lang={lang} only={null} rows={CIRRHOSIS_ROWS} heads={[['Child-Pugh A', 'Child-Pugh A'], ['Child-Pugh B / C', 'Child-Pugh B / C']]} joined={{ '0-1': ['Child-Pugh A, B and C', 'Child-Pugh A, B และ C'] }} />
            <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">{th ? 'แนวทางใช้คำว่า decompensated แทนระดับ Child-Pugh สำหรับอินซูลิน metformin และ sulfonylurea ตารางนี้จัดไว้ในช่อง B / C ไม่พบคำแนะนำเรื่องนี้ในส่วนของ CPG 2566 ที่เปิดอ่านได้' : 'For insulin, metformin and sulfonylureas the guidelines say "decompensated" and not a Child-Pugh class; that advice is shown under B / C. No advice on this was found in the part of CPG 2566 that could be read.'}</p>
            <SourceLine lang={lang} items={[SRC.easl2024, SRC.easd2026, ...['insulin_glargine_u100', 'linagliptin', 'sitagliptin', 'alogliptin', 'vildagliptin', 'empagliflozin', 'canagliflozin', 'semaglutide_sc', 'dulaglutide', 'liraglutide', 'tirzepatide', 'metformin_ir', 'glipizide', 'repaglinide', 'pioglitazone', 'acarbose'].map((k) => DRUG_LABEL[k]), ['EU product information: Januvia', emaPi('januvia')], ['EU product information: Forxiga', emaPi('forxiga')]]} />
          </>}
          {view === 'cpg' && <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                  <th className="p-3">{tx("กลุ่มยา")}</th>
                  <th className="p-3">{tx("ชื่อยา (Drug)")}</th>
                  {showCol(0) && <th className="p-3">{tx("ระยะที่ 3 (eGFR 30-59)")}</th>}
                  {showCol(1) && <th className="p-3">{tx("ระยะที่ 4 (eGFR 15-29)")}</th>}
                  {showCol(2) && <th className="p-3">{tx("ระยะที่ 5 และ 5D (ฟอกไต)")}</th>}
                  <th className="p-3">{tx("ผลข้างเคียงเด่น")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {GD().ckdDosingTable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-semibold text-slate-500 dark:text-slate-400">{row.class}</td>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{row.drug}</td>
                    {showCol(0) && <td className="p-3 text-slate-700 dark:text-slate-300">{row.ckd3}</td>}
                    {showCol(1) && <td className="p-3 text-slate-700 dark:text-slate-300">
                      <span className={guidelinesData.ckdDosingTable[idx].ckd4.includes('ห้ามใช้') ? 'text-rose-600 dark:text-rose-400 font-bold' : ''}>
                        {row.ckd4}
                      </span>
                    </td>}
                    {showCol(2) && <td className="p-3 text-slate-700 dark:text-slate-300">
                      <span className={guidelinesData.ckdDosingTable[idx].ckd5_hd.includes('ห้ามใช้') ? 'text-rose-600 dark:text-rose-400 font-bold' : guidelinesData.ckdDosingTable[idx].ckd5_hd.includes('ไม่ต้องปรับ') ? 'text-emerald-600 dark:text-emerald-400 font-bold' : ''}>
                        {row.ckd5_hd}
                      </span>
                    </td>}
                    <td className="p-3 text-slate-500 dark:text-slate-400 italic">{row.sideEffect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex justify-end">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors">
            {lang === 'th' ? 'ปิดหน้าต่าง' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
