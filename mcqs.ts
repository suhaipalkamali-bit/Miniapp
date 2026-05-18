export interface MCQOption {
  id: string;
  text: string;
}

export interface MCQQuestion {
  id: string;
  question: string;
  options: MCQOption[];
  correctOptionId: string;
  explanation: string;
}

export interface Topic {
  id: string;
  title: string;
  icon: string;
  questionCount: number;
  color: string;
  questions: MCQQuestion[];
}

export const topics: Topic[] = [
  {
    id: "cardiology",
    title: "Cardiology",
    icon: "Heart",
    questionCount: 5,
    color: "#DC2626",
    questions: [
      {
        id: "card-1",
        question: "A 58-year-old male presents with crushing substernal chest pain radiating to his left arm for the past 45 minutes. He is diaphoretic and nauseous. ECG shows ST-segment elevation in leads V1-V4. Which is the most appropriate immediate management?",
        options: [
          { id: "a", text: "Sublingual nitroglycerin and observation" },
          { id: "b", text: "Primary percutaneous coronary intervention (PCI)" },
          { id: "c", text: "Thrombolytic therapy with streptokinase" },
          { id: "d", text: "Beta-blocker therapy and elective cardiac catheterization" }
        ],
        correctOptionId: "b",
        explanation: "This patient has an acute ST-elevation myocardial infarction (STEMI) of the anterior wall (ST elevation in V1-V4 indicates LAD territory). Primary PCI within 90 minutes of first medical contact is the gold standard treatment. It achieves higher rates of TIMI 3 flow, lower rates of recurrent ischemia, stroke, and death compared to thrombolysis."
      },
      {
        id: "card-2",
        question: "A 45-year-old woman presents with progressive dyspnea on exertion, orthopnea, and paroxysmal nocturnal dyspnea. On exam, she has an S3 gallop, bilateral crackles, and elevated JVP. Echocardiogram shows an ejection fraction of 30% with global hypokinesis. Which medication class has been shown to reduce mortality in this condition?",
        options: [
          { id: "a", text: "Loop diuretics" },
          { id: "b", text: "ACE inhibitors" },
          { id: "c", text: "Digoxin" },
          { id: "d", text: "Calcium channel blockers" }
        ],
        correctOptionId: "b",
        explanation: "ACE inhibitors (or ARBs) are cornerstone therapy for HFrEF (Heart Failure with reduced Ejection Fraction). Landmark trials including CONSENSUS and SOLVD demonstrated significant reductions in mortality and hospitalization. ACE inhibitors reduce afterload, prevent ventricular remodeling, and inhibit the deleterious effects of the renin-angiotensin-aldosterone system."
      },
      {
        id: "card-3",
        question: "A 72-year-old male with atrial fibrillation on warfarin presents with acute-onset left-sided weakness and slurred speech. CT head shows no hemorrhage. INR is 2.8. Blood pressure is 185/110 mmHg. What is the next most appropriate step?",
        options: [
          { id: "a", text: "Immediate IV thrombolysis with alteplase" },
          { id: "b", text: "Rapid blood pressure control then thrombolysis" },
          { id: "c", text: "Withhold thrombolysis due to anticoagulation" },
          { id: "d", text: "Emergent mechanical thrombectomy" }
        ],
        correctOptionId: "c",
        explanation: "This patient has acute ischemic stroke while on therapeutic anticoagulation (INR 2.8). Current guidelines contraindicate IV thrombolysis if INR > 1.7 or if the patient has received warfarin within the therapeutic range. Blood pressure > 185/110 mmHg is also a contraindication. Mechanical thrombectomy may be considered if a large vessel occlusion is confirmed and the patient meets criteria."
      },
      {
        id: "card-4",
        question: "A 30-year-old athlete collapses suddenly during a basketball game. He has no prior medical history. His brother died suddenly at age 25. ECG shows left ventricular hypertrophy with deep S waves in V1 and tall R waves in V5-V6, with diffuse T-wave inversions. What is the most likely diagnosis?",
        options: [
          { id: "a", text: "Arrhythmogenic right ventricular cardiomyopathy" },
          { id: "b", text: "Dilated cardiomyopathy" },
          { id: "c", text: "Hypertrophic cardiomyopathy (HCM)" },
          { id: "d", text: "Brugada syndrome" }
        ],
        correctOptionId: "c",
        explanation: "Hypertrophic cardiomyopathy (HCM) is the most common cause of sudden cardiac death in young athletes. Classic features include asymmetric septal hypertrophy, dynamic LV outflow obstruction, and characteristic ECG findings of LVH with repolarization abnormalities. Family history of sudden death is present in approximately 50% of cases."
      },
      {
        id: "card-5",
        question: "A 65-year-old woman presents with palpitations and fatigue. ECG reveals an irregularly irregular rhythm with no discernible P waves and a ventricular rate of 120 bpm. She has a history of hypertension. CHA2DS2-VASc score is 4. What is the appropriate anticoagulation strategy?",
        options: [
          { id: "a", text: "Aspirin 81 mg daily" },
          { id: "b", text: "Warfarin with target INR 2.0-3.0" },
          { id: "c", text: "Apixaban 5 mg twice daily" },
          { id: "d", text: "No anticoagulation needed" }
        ],
        correctOptionId: "c",
        explanation: "This patient has atrial fibrillation with a CHA2DS2-VASc score of 4 (high stroke risk: age 65-74 = 1 point, female = 1 point, hypertension = 1 point, age ≥75 not applicable). Direct oral anticoagulants (DOACs) like apixaban are preferred over warfarin for non-valvular AF as they have lower rates of intracranial hemorrhage and similar or better efficacy."
      }
    ]
  },
  {
    id: "neurology",
    title: "Neurology",
    icon: "Brain",
    questionCount: 5,
    color: "#7C3AED",
    questions: [
      {
        id: "neuro-1",
        question: "A 55-year-old man presents with sudden onset of right-sided weakness and aphasia. CT scan shows a large hypodense area in the left MCA territory. The patient is 4.5 hours from symptom onset. Blood pressure is 160/95 mmHg. Which management is most appropriate?",
        options: [
          { id: "a", text: "IV tissue plasminogen activator (tPA) after lowering BP" },
          { id: "b", text: "IV tPA immediately without BP management" },
          { id: "c", text: "Aspirin 325 mg immediately" },
          { id: "d", text: "Withhold tPA; start aspirin after 24 hours" }
        ],
        correctOptionId: "d",
        explanation: "The CT already shows a large established infarct (hypodense area), which is a contraindication to IV tPA due to high risk of hemorrhagic transformation. The hypodensity indicates early signs of infarction, suggesting the stroke likely occurred earlier than reported. Aspirin should be started within 24-48 hours if no contraindication exists, but not within 24 hours if thrombolysis was given."
      },
      {
        id: "neuro-2",
        question: "A 28-year-old woman presents with optic neuritis in her right eye. MRI of the brain shows multiple periventricular white matter lesions perpendicular to the ventricles (Dawson fingers). CSF analysis reveals oligoclonal bands. What is the most likely diagnosis?",
        options: [
          { id: "a", text: "Acute disseminated encephalomyelitis (ADEM)" },
          { id: "b", text: "Multiple sclerosis" },
          { id: "c", text: "Neuromyelitis optica spectrum disorder" },
          { id: "d", text: "Sarcoidosis" }
        ],
        correctOptionId: "b",
        explanation: "Multiple sclerosis is characterized by demyelinating lesions in the CNS that are disseminated in space and time. Dawson fingers (ovoid lesions perpendicular to the ventricles) are pathognomonic. Oligoclonal bands in CSF (not serum) indicate intrathecal IgG synthesis, present in 85-95% of MS patients. Optic neuritis is a common presenting symptom."
      },
      {
        id: "neuro-3",
        question: "A 70-year-old man presents with a 2-year history of progressive resting tremor of the right hand, bradykinesia, and rigidity. He also reports constipation and orthostatic dizziness. What is the pathological hallmark of this condition?",
        options: [
          { id: "a", text: "Cortical Lewy bodies" },
          { id: "b", text: "Loss of dopaminergic neurons in substantia nigra pars compacta with Lewy bodies" },
          { id: "c", text: "Neurofibrillary tangles and amyloid plaques" },
          { id: "d", text: "Degeneration of striatal neurons" }
        ],
        correctOptionId: "b",
        explanation: "Parkinson disease is characterized by degeneration of dopaminergic neurons in the substantia nigra pars compacta. The pathological hallmark is the presence of Lewy bodies (intracytoplasmic inclusions containing alpha-synuclein) in surviving neurons. This leads to dopamine deficiency, causing the classic motor symptoms (TRAP: Tremor, Rigidity, Akinesia/Bradykinesia, Postural instability)."
      },
      {
        id: "neuro-4",
        question: "A 35-year-old man presents with recurrent severe unilateral headaches associated with ipsilateral lacrimation, nasal congestion, and ptosis. Attacks occur daily for 6 weeks, then remit for months. What is the most effective acute abortive treatment?",
        options: [
          { id: "a", text: "Oral sumatriptan" },
          { id: "b", text: "High-flow oxygen (100% at 12-15 L/min)" },
          { id: "c", text: "IV morphine" },
          { id: "d", text: "Acetaminophen" }
        ],
        correctOptionId: "b",
        explanation: "This is cluster headache (trigeminal autonomic cephalalgia). The description of severe unilateral orbital/temporal pain with cranial autonomic features (lacrimation, rhinorrhea, ptosis/miosis) in a circadian pattern is classic. High-flow oxygen (12-15 L/min via non-rebreather) is highly effective for acute abortive therapy, with response rates of 70-80%. Subcutaneous sumatriptan is also effective."
      },
      {
        id: "neuro-5",
        question: "A 40-year-old woman presents with diplopia that worsens in the evening. On exam, she has bilateral ptosis that improves after ice pack test, and weakness of extraocular muscles. Repetitive nerve stimulation shows decremental response. What is the underlying pathophysiology?",
        options: [
          { id: "a", text: "Demyelination of peripheral nerves" },
          { id: "b", text: "Autoantibodies against postsynaptic acetylcholine receptors" },
          { id: "c", text: "Antibodies against voltage-gated calcium channels" },
          { id: "d", text: "Motor neuron degeneration" }
        ],
        correctOptionId: "b",
        explanation: "Myasthenia gravis is an autoimmune disorder caused by antibodies against postsynaptic nicotinic acetylcholine receptors at the neuromuscular junction. This leads to fatigable muscle weakness (worsening with sustained activity, improving with rest). The ice pack test improves ptosis by cooling the tissue and slowing acetylcholinesterase activity. The decremental response on repetitive nerve stimulation is diagnostic."
      }
    ]
  },
  {
    id: "gastroenterology",
    title: "Gastroenterology",
    icon: "Stomach",
    questionCount: 5,
    color: "#059669",
    questions: [
      {
        id: "gi-1",
        question: "A 55-year-old man with a 30-pack-year smoking history presents with progressive dysphagia to solids, then liquids, over 6 months. He has lost 10 kg. Upper endoscopy reveals an ulcerated mass at 30 cm from the incisors. Biopsy shows adenocarcinoma. What is the most important next step in management?",
        options: [
          { id: "a", text: "Begin neoadjuvant chemoradiation immediately" },
          { id: "b", text: "Staging with CT chest/abdomen/pelvis and EUS" },
          { id: "c", text: "Surgical resection (esophagectomy)" },
          { id: "d", text: "Palliative stent placement" }
        ],
        correctOptionId: "b",
        explanation: "Before any treatment decision for esophageal adenocarcinoma (most common type in the Western world, associated with Barrett esophagus and smoking), proper staging is essential. CT with contrast evaluates for distant metastases, and EUS (Endoscopic Ultrasound) determines T-stage (depth of invasion) and N-stage (lymph node involvement). Staging guides whether curative resection, neoadjuvant therapy, or palliative approach is appropriate."
      },
      {
        id: "gi-2",
        question: "A 25-year-old woman presents with recurrent abdominal pain, bloating, and diarrhea for 2 years. Symptoms worsen with wheat-containing foods. Celiac serologies (tTG-IgA) are negative. duodenal biopsy shows normal villous architecture. What is the most likely diagnosis?",
        options: [
          { id: "a", text: "Celiac disease with false negative serology" },
          { id: "b", text: "Irritable bowel syndrome (IBS)" },
          { id: "c", text: "Crohn disease" },
          { id: "d", text: "Non-celiac gluten sensitivity" }
        ],
        correctOptionId: "d",
        explanation: "Non-celiac gluten sensitivity (NCGS) is characterized by gastrointestinal and/or extraintestinal symptoms triggered by gluten-containing foods in the absence of celiac disease (negative tTG-IgA, normal histology) or wheat allergy. Unlike celiac disease, there is no autoimmune mechanism or intestinal damage. Symptom improvement on gluten-free diet and recurrence on gluten challenge supports the diagnosis."
      },
      {
        id: "gi-3",
        question: "A 45-year-old man with alcoholic cirrhosis presents with confusion, asterixis, and lethargy. He had a large volume paracentesis 2 days ago. Ammonia level is elevated. What is the first-line pharmacological treatment?",
        options: [
          { id: "a", text: "Lactulose" },
          { id: "b", text: "Rifaximin" },
          { id: "c", text: "Neomycin" },
          { id: "d", text: "Metronidazole" }
        ],
        correctOptionId: "a",
        explanation: "This patient has hepatic encephalopathy (HE), likely precipitated by large volume paracentesis without albumin replacement (leading to electrolyte shifts and dehydration). Lactulose is the first-line treatment for HE. It acidifies the colonic contents, trapping ammonia as ammonium (NH4+), which is then excreted. The goal is 2-3 soft stools per day. Rifaximin is added as second-line or for recurrence prevention."
      },
      {
        id: "gi-4",
        question: "A 60-year-old man undergoes screening colonoscopy. A 12 mm pedunculated polyp is found in the sigmoid colon and removed via polypectomy. Pathology reveals high-grade dysplasia with focal invasion into the submucosa (Sm1). What is the most appropriate next step?",
        options: [
          { id: "a", text: "Repeat colonoscopy in 3 years" },
          { id: "b", text: "Surgical resection (segmental colectomy)" },
          { id: "c", text: "Endoscopic mucosal resection (EMR)" },
          { id: "d", text: "CT surveillance only" }
        ],
        correctOptionId: "b",
        explanation: "A pedunculated polyp with submucosal invasion (Sm1 or greater) is technically a T1 colorectal cancer. Once cancer invades the submucosa, there is risk of lymph node metastasis (approximately 6-12% for Sm1). Endoscopic removal alone is insufficient. Segmental surgical resection with lymphadenectomy is required for proper staging and to ensure complete removal with adequate margins."
      },
      {
        id: "gi-5",
        question: "A 30-year-old man presents with severe epigastric pain radiating to the back, nausea, and vomiting after heavy alcohol consumption. Serum lipase is 1200 U/L (normal < 60). CT abdomen shows diffuse pancreatic enlargement with peripancreatic fat stranding but no necrosis. What is the most important initial management?",
        options: [
          { id: "a", text: "Urgent ERCP" },
          { id: "b", text: "Aggressive IV fluid resuscitation with lactated Ringer's" },
          { id: "c", text: "Empiric broad-spectrum antibiotics" },
          { id: "d", text: "Immediate surgical debridement" }
        ],
        correctOptionId: "b",
        explanation: "This is acute pancreatitis (alcohol-induced), classified as mild (no organ failure, no necrosis on CT). The most critical initial management is aggressive IV fluid resuscitation, preferably with lactated Ringer's solution, started within the first 6-12 hours. Goal-directed therapy targets: HR < 120, MAP 65-85, urine output > 0.5 mL/kg/hr, and hematocrit fall indicating adequate hemodilution. ERCP is only indicated for cholangitis or biliary obstruction."
      }
    ]
  },
  {
    id: "pulmonology",
    title: "Pulmonology",
    icon: "Wind",
    questionCount: 5,
    color: "#0284C7",
    questions: [
      {
        id: "pulm-1",
        question: "A 68-year-old male with COPD (GOLD Grade D) presents with increased dyspnea, purulent sputum, and fever. He is on home oxygen at 2 L/min. Chest X-ray shows no infiltrate. Arterial blood gas on room air: pH 7.32, PaCO2 65 mmHg, PaO2 52 mmHg, HCO3 32 mEq/L. What is the best immediate management?",
        options: [
          { id: "a", text: "High-flow nasal cannula at 60 L/min" },
          { id: "b", text: "Controlled low-flow oxygen at 1-2 L/min with target SpO2 88-92%" },
          { id: "c", text: "Non-invasive positive pressure ventilation (BiPAP)" },
          { id: "d", text: "Immediate intubation and mechanical ventilation" }
        ],
        correctOptionId: "b",
        explanation: "This patient has acute-on-chronic hypercapnic respiratory failure (Type II respiratory failure) due to COPD exacerbation. The ABG shows compensated respiratory acidosis with hypoxemia. In COPD patients with chronic CO2 retention, oxygen must be delivered cautiously. High-concentration oxygen can suppress the hypoxic respiratory drive, worsen hypercapnia, and cause CO2 narcosis. Target SpO2 of 88-92% prevents both hypoxia and hyperoxia-induced hypercapnia."
      },
      {
        id: "pulm-2",
        question: "A 45-year-old woman presents with 3 months of dry cough, progressive dyspnea, and fatigue. HRCT shows bilateral ground-glass opacities with traction bronchiectasis, predominantly in the subpleural and basal regions. Autoantibodies including ANA and anti-Scl-70 are negative. Pulmonary function tests show restrictive pattern with decreased DLCO. What is the most likely diagnosis?",
        options: [
          { id: "a", text: "Sarcoidosis" },
          { id: "b", text: "Usual interstitial pneumonia (UIP) / Idiopathic pulmonary fibrosis" },
          { id: "c", text: "Non-specific interstitial pneumonia (NSIP)" },
          { id: "d", text: "Cryptogenic organizing pneumonia (COP)" }
        ],
        correctOptionId: "b",
        explanation: "The CT pattern described (subpleural and basal predominant reticular opacities, traction bronchiectasis, honeycombing) is classic for usual interstitial pneumonia (UIP) pattern, which is the radiographic/histologic hallmark of idiopathic pulmonary fibrosis (IPF). The restrictive physiology with reduced DLCO is consistent. IPF is a diagnosis of exclusion after ruling out connective tissue disease, environmental exposures, and drug toxicity."
      },
      {
        id: "pulm-3",
        question: "A 25-year-old man presents with sudden onset pleuritic chest pain and dyspnea after a 12-hour flight. He is tachypneic with RR 24/min. D-dimer is 1800 ng/mL. CT pulmonary angiography shows a filling defect in the right pulmonary artery. He is hemodynamically stable. What is the preferred treatment?",
        options: [
          { id: "a", text: "Thrombolytic therapy with alteplase" },
          { id: "b", text: "Unfractionated heparin IV" },
          { id: "c", text: "Apixaban 10 mg twice daily for 7 days, then 5 mg twice daily" },
          { id: "d", text: "IVC filter placement" }
        ],
        correctOptionId: "c",
        explanation: "This is acute pulmonary embolism (provoked by prolonged immobility/flight) in a hemodynamically stable patient (not massive PE). DOACs are now first-line for PE treatment. Apixaban is preferred due to lower bleeding risk and no monitoring needed, versus warfarin which requires bridging with heparin and INR monitoring. Thrombolysis is reserved for massive PE with hemodynamic compromise. IVC filter is for contraindication to anticoagulation."
      },
      {
        id: "pulm-4",
        question: "A 35-year-old man presents with worsening asthma symptoms requiring frequent rescue inhaler use and two courses of oral steroids in the past year. He is currently on medium-dose ICS-LABA. FeNO is 65 ppb. Total IgE is 450 IU/mL. He has allergic rhinitis and is sensitized to dust mites. What is the next step?",
        options: [
          { id: "a", text: "Increase ICS dose to high-dose" },
          { id: "b", text: "Add a LAMA (tiotropium)" },
          { id: "c", text: "Add omalizumab (anti-IgE monoclonal antibody)" },
          { id: "d", text: "Add oral montelukast" }
        ],
        correctOptionId: "c",
        explanation: "This patient has severe allergic asthma (Step 5 per GINA guidelines) not controlled on medium-dose ICS-LABA. Key features supporting anti-IgE therapy: elevated FeNO (eosinophilic inflammation), elevated total IgE, allergic sensitization, and frequent exacerbations. Omalizumab is indicated for severe allergic asthma when IgE is 30-700 IU/mL. It reduces exacerbations and steroid dependence. Dupilumab (anti-IL4R) or mepolizumab (anti-IL5) are alternatives."
      },
      {
        id: "pulm-5",
        question: "A 55-year-old man with a 40-pack-year smoking history presents with hemoptysis, cough, and weight loss. Chest CT shows a 4 cm spiculated mass in the right upper lobe with enlarged right hilar lymph nodes. PET-CT shows SUVmax 15 in the mass and SUV 8 in hilar nodes. Mediastinoscopy of station 4R lymph node shows small cell carcinoma. What is the next step?",
        options: [
          { id: "a", text: "Surgical lobectomy with lymph node dissection" },
          { id: "b", text: "Concurrent chemoradiation" },
          { id: "c", text: "Brain MRI and staging, then chemotherapy + immunotherapy" },
          { id: "d", text: "Palliative radiation only" }
        ],
        correctOptionId: "c",
        explanation: "This is limited-stage small cell lung cancer (SCLC) - tumor confined to hemithorax and ipsilateral mediastinal/hilar nodes. SCLC is treated as a systemic disease from diagnosis due to early micrometastases. Standard management: complete staging including brain MRI (SCLC has 10-15% brain metastases at presentation), then platinum-etoposide chemotherapy plus immunotherapy (atezolizumab or durvalumab). Concurrent chemoradiation is for very limited disease (T1-2 N0). Surgery has minimal role in SCLC."
      }
    ]
  },
  {
    id: "nephrology",
    title: "Nephrology",
    icon: "Droplets",
    questionCount: 5,
    color: "#0891B2",
    questions: [
      {
        id: "neph-1",
        question: "A 55-year-old diabetic man presents with peripheral edema and frothy urine. Urinalysis shows 4+ protein, no RBCs. Serum albumin is 2.2 g/dL. Creatinine is 1.8 mg/dL. Renal biopsy shows diffuse thickening of glomerular basement membrane with mesangial expansion. Immunofluorescence shows linear IgG staining. What is the diagnosis?",
        options: [
          { id: "a", text: "Minimal change disease" },
          { id: "b", text: "Membranous nephropathy" },
          { id: "c", text: "Diabetic nephropathy (nodular glomerulosclerosis)" },
          { id: "d", text: "Focal segmental glomerulosclerosis" }
        ],
        correctOptionId: "c",
        explanation: "The findings are classic for diabetic nephropathy. Long-standing diabetes causes diffuse GBM thickening and mesangial expansion (due to accumulation of mesangial matrix). In advanced cases, Kimmelstiel-Wilson nodules (nodular glomerulosclerosis) develop. The linear IgG staining along GBM is nonspecific in diabetes and represents trapped immunoglobulins, not true immune complex deposition (which would show granular pattern as in membranous nephropathy)."
      },
      {
        id: "neph-2",
        question: "A 28-year-old woman presents 5 days after pharyngitis with tea-colored urine, periorbital edema, and elevated BP (165/100). Urinalysis shows RBC casts and 2+ protein. Complement C3 is low, C4 is normal. ASO titer is elevated. Creatinine is 2.5 mg/dL (baseline 0.9). What is the expected course?",
        options: [
          { id: "a", text: "Rapid progression to ESRD requiring dialysis within months" },
          { id: "b", text: "Spontaneous recovery typically within 1-2 weeks" },
          { id: "c", text: "Progressive course over years to chronic kidney disease" },
          { id: "d", text: "Requires immunosuppressive therapy for recovery" }
        ],
        correctOptionId: "b",
        explanation: "This is post-streptococcal glomerulonephritis (PSGN), a classic post-infectious GN following group A streptococcal pharyngitis (or skin infection). The latency of 1-3 weeks after pharyngitis, low C3 with normal C4 (alternative pathway activation), RBC casts, and ASO positivity are diagnostic. PSGN is typically self-limited in children, with spontaneous recovery of renal function and complement levels within 1-2 weeks. Supportive care (BP control, diuretics) is the mainstay."
      },
      {
        id: "neph-3",
        question: "A 45-year-old man with ESRD on hemodialysis for 3 years presents with worsening bone pain and pruritus. Labs: Ca 8.2 mg/dL, Phosphate 7.5 mg/dL, PTH 850 pg/mL (normal 10-65), 25-OH Vitamin D 15 ng/mL. X-rays show subperiosteal resorption in the phalanges. What is the underlying mechanism?",
        options: [
          { id: "a", text: "Vitamin D deficiency causing osteomalacia" },
          { id: "b", text: "Secondary hyperparathyroidism due to hyperphosphatemia and hypocalcemia" },
          { id: "c", text: "Adynamic bone disease from oversuppressed PTH" },
          { id: "d", text: "Aluminum toxicity from dialysis water" }
        ],
        correctOptionId: "b",
        explanation: "This is renal osteodystrophy, specifically secondary hyperparathyroidism (high-turnover bone disease). In CKD, phosphate retention and decreased 1-alpha hydroxylase activity lead to hyperphosphatemia and low 1,25(OH)2D3, causing hypocalcemia. This stimulates parathyroid hyperplasia and excessive PTH secretion, causing osteitis fibrosa cystica (subperiosteal resorption, bone cysts). Treatment: phosphate binders, calcitriol or active vitamin D analogs, and cinacalcet."
      },
      {
        id: "neph-4",
        question: "A 60-year-old man is admitted for elective surgery. Pre-op labs show Na 118 mEq/L, K 4.0, Cl 85, HCO3 24, glucose 98, creatinine 0.9. He is asymptomatic. Plasma osmolality is 255 mOsm/kg. Urine osmolality is 450 mOsm/kg, urine Na 65 mEq/L. What is the most likely diagnosis?",
        options: [
          { id: "a", text: "Pseudohyponatremia from hyperlipidemia" },
          { id: "b", text: "Hypervolemic hyponatremia (cirrhosis/heart failure)" },
          { id: "c", text: "SIADH (Syndrome of Inappropriate ADH Secretion)" },
          { id: "d", text: "Hypovolemic hyponatremia from diuretic use" }
        ],
        correctOptionId: "c",
        explanation: "This is euvolemic hyponatremia consistent with SIADH. Key diagnostic criteria: hypotonic hyponatremia (plasma osm < 275), inappropriately concentrated urine (urine osm > 100, typically > 300), elevated urine Na (> 20-40 mEq/L indicating not hypovolemic), and absence of edema/ascites (euvolemic). The elevated urine Na and osmolality despite dilute plasma indicate inappropriate ADH-mediated water retention. Common causes include malignancy (SCLC), CNS disorders, and pulmonary disease."
      },
      {
        id: "neph-5",
        question: "A 50-year-old man presents with fatigue, nausea, and decreased urine output for 3 days after starting trimethoprim-sulfamethoxazole for a UTI. Creatinine is 4.2 mg/dL (baseline 1.0). Urinalysis shows muddy brown granular casts. BUN:Creatinine ratio is 8:1. FENa is 3.2%. What is the diagnosis?",
        options: [
          { id: "a", text: "Pre-renal azotemia from dehydration" },
          { id: "b", text: "Acute interstitial nephritis (AIN) from sulfa allergy" },
          { id: "c", text: "Acute tubular necrosis (ATN)" },
          { id: "d", text: "Post-renal obstruction" }
        ],
        correctOptionId: "c",
        explanation: "The muddy brown granular casts are pathognomonic for acute tubular necrosis (ATN). The FENa > 2% indicates intrinsic renal failure (not pre-renal). TMP-SMX can cause ATN via crystalluria and direct tubular toxicity, or through interstitial nephritis. AIN would typically show WBCs, WBC casts, and eosinophils in urine. The low BUN:Cr ratio and elevated FENa confirm intrinsic tubular damage rather than pre-renal or post-renal etiology."
      }
    ]
  },
  {
    id: "endocrinology",
    title: "Endocrinology",
    icon: "Activity",
    questionCount: 5,
    color: "#EA580C",
    questions: [
      {
        id: "endo-1",
        question: "A 45-year-old woman presents with weight loss, heat intolerance, palpitations, and tremor. TSH is 0.01 mIU/L (low), Free T4 is 2.8 ng/dL (high), and T3 is 350 ng/dL (high). Radioactive iodine uptake (RAIU) is diffusely elevated at 45% (normal 8-30%). TSAb (TRAb) is positive. What is the treatment of choice?",
        options: [
          { id: "a", text: "Methimazole for 12-18 months with possible remission" },
          { id: "b", text: "Radioactive iodine ablation (RAI)" },
          { id: "c", text: "Subtotal thyroidectomy" },
          { id: "d", text: "Propranolol alone until spontaneous remission" }
        ],
        correctOptionId: "a",
        explanation: "This is Graves disease (autoimmune hyperthyroidism with diffuse goiter, elevated RAIU, and positive TRAb/TSAb). First-line treatment in most patients is antithyroid drugs (methimazole or PTU). Methimazole is preferred due to better side effect profile. About 30-50% of patients achieve remission after 12-18 months of therapy. RAI is an option but causes permanent hypothyroidism. Surgery is reserved for large goiters, suspicious nodules, or failed medical therapy."
      },
      {
        id: "endo-2",
        question: "A 62-year-old man presents with polyuria (6 L/day), polydipsia, and nocturia 4-5 times nightly. Serum sodium is 148 mEq/L, glucose 110, creatinine 1.0. Urine specific gravity is 1.002. Water deprivation test shows no increase in urine osmolality. After DDAVP, urine osmolality increases to 650 mOsm/kg. What is the diagnosis?",
        options: [
          { id: "a", text: "Primary polydipsia" },
          { id: "b", text: "Nephrogenic diabetes insipidus" },
          { id: "c", text: "Central diabetes insipidus" },
          { id: "d", text: "Osmotic diuresis from hyperglycemia" }
        ],
        correctOptionId: "c",
        explanation: "Central diabetes insipidus (DI) is diagnosed by: dilute polyuria, hypernatremia, low urine specific gravity/osmolality, and a significant response to DDAVP (desmopressin). The increase in urine osmolality after DDAVP confirms intact renal response to ADH, localizing the problem to ADH deficiency (hypothalamic/pituitary). Nephrogenic DI would not respond to DDAVP. Primary polydipsia would show concentrated urine on water deprivation test."
      },
      {
        id: "endo-3",
        question: "A 55-year-old woman with type 2 diabetes (HbA1c 9.2%) and BMI 32 is started on a new medication. Two weeks later she presents with nausea, vomiting, abdominal pain, and rapid breathing. Labs: glucose 180 mg/dL, pH 7.25, HCO3 12, anion gap 22, lactate 4.5 mmol/L. Which medication was most likely started?",
        options: [
          { id: "a", text: "Metformin" },
          { id: "b", text: "Empagliflozin (SGLT2 inhibitor)" },
          { id: "c", text: "Glipizide (sulfonylurea)" },
          { id: "d", text: "Liraglutide (GLP-1 agonist)" }
        ],
        correctOptionId: "a",
        explanation: "Metformin-associated lactic acidosis (MALA) is a rare but serious complication, especially with renal impairment, hepatic disease, or hypoxic states. The presentation includes nausea, vomiting, abdominal pain, and high anion gap metabolic acidosis with elevated lactate. Note that the glucose is only mildly elevated (180), making DKA unlikely. Risk factors include: eGFR < 30, advanced age, heart failure, liver disease, and alcohol use. Metformin should be held in acute illness."
      },
      {
        id: "endo-4",
        question: "A 35-year-old woman presents with episodic headaches, palpitations, diaphoresis, and anxiety attacks. During an episode, blood pressure is 210/130. Between episodes, BP is normal. 24-hour urine metanephrines are elevated 3 times normal. CT abdomen shows a 4 cm right adrenal mass. What is the definitive treatment?",
        options: [
          { id: "a", text: "Alpha-blockade followed by surgical adrenalectomy" },
          { id: "b", text: "Beta-blockade immediately" },
          { id: "c", text: "MIBG scan and radiation therapy" },
          { id: "d", text: "Chemotherapy with cyclophosphamide, vincristine, dacarbazine" }
        ],
        correctOptionId: "a",
        explanation: "This is pheochromocytoma (classic triad: headache, palpitations, diaphoresis with hypertension). Elevated urine/plasma metanephrines and adrenal mass confirm the diagnosis. Definitive treatment is surgical resection after adequate alpha-adrenergic blockade (phenoxybenzamine or doxazosin) for 7-14 days. NEVER give beta-blockers first (unopposed alpha stimulation can cause hypertensive crisis). After alpha blockade, beta-blockers can be added for tachycardia control."
      },
      {
        id: "endo-5",
        question: "A 58-year-old man is found to have incidentally discovered adrenal mass on CT done for kidney stones. The mass is 2.5 cm, homogeneous, with Hounsfield units of 15 on non-contrast CT. He is asymptomatic with normal BP and electrolytes. Plasma metanephrines and overnight 1 mg dexamethasone suppression test are normal. What is the next step?",
        options: [
          { id: "a", text: "Immediate laparoscopic adrenalectomy" },
          { id: "b", text: "CT-guided adrenal biopsy" },
          { id: "c", text: "Repeat imaging in 6-12 months" },
          { id: "d", text: "Start metyrapone therapy" }
        ],
        correctOptionId: "c",
        explanation: "This is an adrenal incidentaloma with low-risk features: size < 4 cm, homogeneous, HU ≤ 10 (lipid-rich suggesting adenoma), and no hormonal hyperfunction. According to guidelines, adrenal masses < 4 cm with benign imaging characteristics (HU ≤ 10) and negative hormonal workup can be followed with repeat imaging in 6-12 months. Biopsy is contraindicated (risk of seeding if pheochromocytoma). Surgery is reserved for: size > 4-6 cm, functional tumors, or suspicious imaging features."
      }
    ]
  },
  {
    id: "hematology",
    title: "Hematology",
    icon: "TestTube",
    questionCount: 5,
    color: "#BE123C",
    questions: [
      {
        id: "heme-1",
        question: "A 28-year-old African American man presents with severe pain in his lower back and legs. He has a history of similar episodes. Labs: Hb 7.2 g/dL, MCV 78 fL, reticulocytes 8%, bilirubin 3.5 mg/dL (indirect 3.2), LDH elevated. Peripheral smear shows sickle cells and target cells. What is the acute management?",
        options: [
          { id: "a", text: "Exchange transfusion" },
          { id: "b", text: "Aggressive IV hydration, analgesia, and oxygen" },
          { id: "c", text: "Hydroxyurea immediately" },
          { id: "d", text: "Corticosteroids" }
        ],
        correctOptionId: "b",
        explanation: "This is sickle cell disease with vaso-occlusive crisis (pain crisis). The hemolytic anemia (low Hb, high retic, indirect hyperbilirubinemia) and typical smear findings confirm the diagnosis. Management of acute pain crisis: aggressive IV hydration (prevents further sickling), adequate analgesia (often IV opioids), oxygen if hypoxic, and treatment of triggers (infection, dehydration). Exchange transfusion is for acute chest syndrome, stroke, or priapism. Hydroxyurea is for chronic prevention, not acute crisis."
      },
      {
        id: "heme-2",
        question: "A 65-year-old man presents with fatigue and easy bruising. CBC: WBC 45,000 with 70% blasts, Hb 8.5, platelets 35,000. Peripheral smear shows Auer rods in myeloblasts. Flow cytometry shows CD13+, CD33+, MPO+, HLA-DR+, CD34+. Cytogenetics show t(15;17). What is the treatment?",
        options: [
          { id: "a", text: "Induction chemotherapy with 7+3 (cytarabine + anthracycline)" },
          { id: "b", text: "All-trans retinoic acid (ATRA) + arsenic trioxide" },
          { id: "c", text: "Azacitidine (hypomethylating agent)" },
          { id: "d", text: "Imatinib (tyrosine kinase inhibitor)" }
        ],
        correctOptionId: "b",
        explanation: "This is acute promyelocytic leukemia (APL), AML M3 subtype, characterized by t(15;17) translocation creating PML-RARA fusion gene. Auer rods are characteristic (faggot cells). ATRA + arsenic trioxide (ATO) is now first-line therapy for low/intermediate-risk APL, replacing traditional chemotherapy. ATRA differentiates the malignant promyelocytes. The combination achieves > 90% complete remission. Watch for differentiation syndrome (fever, SOB, fluid retention) starting 2-10 days after ATRA."
      },
      {
        id: "heme-3",
        question: "A 55-year-old woman presents with prolonged bleeding after dental extraction. She has a history of heavy menstrual bleeding. Labs: PT 12 sec (normal), aPTT 65 sec (elevated), platelets 250,000. Mixing study corrects the aPTT to normal. Factor VIII level is 8% (normal 50-150). vWF antigen and activity are normal. What is the diagnosis?",
        options: [
          { id: "a", text: "von Willebrand disease" },
          { id: "b", text: "Hemophilia A" },
          { id: "c", text: "Acquired hemophilia A (autoimmune Factor VIII inhibitor)" },
          { id: "d", text: "Lupus anticoagulant" }
        ],
        correctOptionId: "b",
        explanation: "This is hemophilia A (Factor VIII deficiency) in a female, likely due to X-inactivation skewing or Turner syndrome mosaicism. The isolated prolonged aPTT that corrects on mixing study indicates a factor deficiency (not inhibitor). Normal PT rules out extrinsic/common pathway issues. Low Factor VIII with normal vWF confirms hemophilia A. Acquired hemophilia would show failure to correct on mixing study (inhibitor present). Treatment: Factor VIII replacement or DDAVP for mild cases."
      },
      {
        id: "heme-4",
        question: "A 70-year-old man presents with fatigue, weight loss, and early satiety. Physical exam shows massive splenomegaly (crossing midline). CBC: Hb 10.5, WBC 85,000 with left shift, basophils 3%, platelets 650,000. Peripheral smear shows predominantly mature neutrophils with few blasts. BCR-ABL1 (p210) is positive by PCR. What is the treatment?",
        options: [
          { id: "a", text: "Imatinib 400 mg daily (tyrosine kinase inhibitor)" },
          { id: "b", text: "Hydroxyurea for cytoreduction" },
          { id: "c", text: "Allogeneic stem cell transplant" },
          { id: "d", text: "Induction chemotherapy" }
        ],
        correctOptionId: "a",
        explanation: "This is chronic myeloid leukemia (CML) in chronic phase. Classic features: leukocytosis with left shift, basophilia, thrombocytosis, and massive splenomegaly. BCR-ABL1 fusion gene (Philadelphia chromosome) confirms the diagnosis. Tyrosine kinase inhibitors (TKIs) like imatinib, dasatinib, or nilotinib are first-line therapy and have revolutionized CML treatment, achieving deep molecular responses. Stem cell transplant is reserved for TKI failure or blast crisis."
      },
      {
        id: "heme-5",
        question: "A 35-year-old woman presents with pallor, jaundice, and dark urine. She reports her urine turns dark with cold exposure. Labs: Hb 9.0, MCV 102, reticulocytes 12%, LDH elevated, haptoglobin undetectable. Direct antiglobulin test (DAT/Coombs) is positive for complement C3d only. Cold agglutinin titer is 1:2048. What is the underlying cause?",
        options: [
          { id: "a", text: "Warm autoimmune hemolytic anemia" },
          { id: "b", text: "Cold agglutinin disease (CAD)" },
          { id: "c", text: "Paroxysmal nocturnal hemoglobinuria (PNH)" },
          { id: "d", text: "Hereditary spherocytosis" }
        ],
        correctOptionId: "b",
        explanation: "Cold agglutinin disease is characterized by hemolysis triggered by cold exposure (acrocyanosis, Raynaud phenomenon, hemoglobinuria with cold). The DAT is positive for C3d only (not IgG), and cold agglutinin titers are elevated. The hemolysis is complement-mediated via IgM autoantibodies binding to RBCs at cold temperatures. May be primary (clonal lymphoproliferative disorder) or secondary (Mycoplasma pneumoniae, EBV, lymphoma). Treatment: avoid cold, rituximab; sutimlimab (C1s inhibitor) is newly approved."
      }
    ]
  },
  {
    id: "infectious-disease",
    title: "Infectious Disease",
    icon: "ShieldAlert",
    questionCount: 5,
    color: "#7C2D12",
    questions: [
      {
        id: "id-1",
        question: "A 35-year-old man with HIV (CD4 180) presents with headache, fever, and confusion for 1 week. CSF shows opening pressure 280 mm H2O, WBC 50 (lymphocytic), protein 120, glucose 25 (serum glucose 100). India ink stain is positive. What is the treatment?",
        options: [
          { id: "a", text: "Amphotericin B + flucytosine for induction" },
          { id: "b", text: "High-dose fluconazole monotherapy" },
          { id: "c", text: "IV acyclovir" },
          { id: "d", text: "Ceftriaxone + vancomycin" }
        ],
        correctOptionId: "a",
        explanation: "This is cryptococcal meningitis, the most common cause of meningitis in HIV patients with CD4 < 200. India ink positive CSF with lymphocytic pleocytosis, low glucose, and high opening pressure are diagnostic. Treatment: induction with amphotericin B + flucytosine for 2 weeks, followed by consolidation with fluconazole 400-800 mg daily for 8 weeks, then maintenance fluconazole 200 mg daily until CD4 > 100 for > 6 months on ART. Serial LPs may be needed for elevated intracranial pressure."
      },
      {
        id: "id-2",
        question: "A 25-year-old woman presents with fever, sore throat, and fatigue. Physical exam shows pharyngeal erythema with white exudates, palatal petechiae, and bilateral cervical lymphadenopathy. Splenomegaly is present. WBC 15,000 with 50% lymphocytes and 10% atypical lymphocytes. Heterophile antibody test is positive. What is the most concerning complication?",
        options: [
          { id: "a", text: "Bacterial superinfection requiring antibiotics" },
          { id: "b", text: "Splenic rupture" },
          { id: "c", text: "Hemolytic anemia" },
          { id: "d", text: "Guillain-Barre syndrome" }
        ],
        correctOptionId: "b",
        explanation: "This is infectious mononucleosis caused by Epstein-Barr virus (EBV). The classic triad of fever, pharyngitis, and lymphadenopathy with atypical lymphocytosis and positive heterophile antibody confirms the diagnosis. Splenic rupture is the most feared complication (occurring in 0.1-0.5% of cases), typically in the second or third week of illness. Patients should avoid contact sports and heavy lifting for at least 3-4 weeks. Splenic rupture may be spontaneous or follow minor trauma."
      },
      {
        id: "id-3",
        question: "A 55-year-old man presents with fever, chills, and productive cough for 5 days. Chest X-ray shows right lower lobe consolidation. Sputum Gram stain shows Gram-positive diplococci. He has no drug allergies. According to IDSA/ATS guidelines, what is the empiric treatment?",
        options: [
          { id: "a", text: "Azithromycin monotherapy" },
          { id: "b", text: "Amoxicillin 1 g three times daily" },
          { id: "c", text: "Ceftriaxone + azithromycin" },
          { id: "d", text: "Vancomycin + piperacillin-tazobactam" }
        ],
        correctOptionId: "c",
        explanation: "This is community-acquired pneumonia (CAP) with pneumococcal etiology (Gram-positive diplococci = Streptococcus pneumoniae). IDSA/ATS guidelines recommend empiric therapy with a beta-lactam (ceftriaxone, cefotaxime, or ampicillin-sulbactam) PLUS a macrolide (azithromycin) or doxycycline for hospitalized patients. This covers typical and atypical pathogens. Dual therapy has been shown to reduce mortality compared to beta-lactam alone in hospitalized CAP patients."
      },
      {
        id: "id-4",
        question: "A 40-year-old man presents with fever, night sweats, and weight loss for 2 months. He has a chronic cough with hemoptysis. Chest X-ray shows bilateral upper lobe cavitary infiltrates. Sputum AFB smear is positive. What is the standard treatment for drug-susceptible disease?",
        options: [
          { id: "a", text: "Isoniazid + rifampin for 6 months" },
          { id: "b", text: "RIPE regimen: rifampin, isoniazid, pyrazinamide, ethambutol for 2 months, then rifampin + isoniazid for 4 months" },
          { id: "c", text: "Rifampin + ethambutol for 9 months" },
          { id: "d", text: "Streptomycin + isoniazid for 12 months" }
        ],
        correctOptionId: "b",
        explanation: "This is pulmonary tuberculosis. The standard first-line treatment for drug-susceptible TB is the RIPE regimen: Rifampin, Isoniazid, Pyrazinamide, and Ethambutol for 2 months (intensive phase), followed by Rifampin and Isoniazid for 4 months (continuation phase), totaling 6 months. Pyridoxine (vitamin B6) is given with isoniazid to prevent peripheral neuropathy. Directly observed therapy (DOT) is recommended to ensure compliance and prevent resistance."
      },
      {
        id: "id-5",
        question: "A 30-year-old man who recently returned from sub-Saharan Africa presents with cyclical fevers (every 48 hours), chills, rigors, and profuse sweating. Peripheral smear shows ring-stage trophozoites in RBCs with multiple parasites per cell and banana-shaped gametocytes. What is the treatment?",
        options: [
          { id: "a", text: "Chloroquine" },
          { id: "b", text: "Artemisinin-based combination therapy (ACT)" },
          { id: "c", text: "Atovaquone-proguanil" },
          { id: "d", text: "Quinine + doxycycline" }
        ],
        correctOptionId: "b",
        explanation: "This is Plasmodium falciparum malaria (tertian fever every 48 hours, multiple parasites per RBC, banana gametocytes). P. falciparum malaria from sub-Saharan Africa is almost universally chloroquine-resistant. WHO recommends artemisinin-based combination therapy (ACT) as first-line treatment for uncomplicated falciparum malaria: artemether-lumefantrine, artesunate-amodiaquine, or artesunate-mefloquine. IV artesunate is used for severe malaria. Quinine + doxycycline is an alternative but less preferred due to side effects."
      }
    ]
  },
  {
    id: "surgery",
    title: "General Surgery",
    icon: "Scissors",
    questionCount: 5,
    color: "#4F46E5",
    questions: [
      {
        id: "surg-1",
        question: "A 45-year-old man presents with severe epigastric pain radiating to the back, nausea, and vomiting. Serum lipase is 2400 U/L. CT abdomen shows gallstones in the gallbladder, a mildly enlarged pancreas with peripancreatic fluid, and no necrosis. His Ranson score at 48 hours is 3. What is the recommended timing of cholecystectomy?",
        options: [
          { id: "a", text: "During the same admission after clinical improvement" },
          { id: "b", text: "After 6 weeks of recovery" },
          { id: "c", text: "Emergently within 24 hours" },
          { id: "d", text: "ERCP and sphincterotomy only, no cholecystectomy" }
        ],
        correctOptionId: "a",
        explanation: "This is mild acute gallstone pancreatitis (Ranson 0-2 = mild, 3-5 = moderate). For mild biliary pancreatitis, same-admission cholecystectomy (within 24-72 hours of clinical improvement) is recommended. This approach significantly reduces recurrent biliary events (pancreatitis, cholecystitis, cholangitis) compared to interval cholecystectomy. ERCP with sphincterotomy is reserved for patients with cholangitis or persistent biliary obstruction. Delayed surgery misses the opportunity and leads to high readmission rates."
      },
      {
        id: "surg-2",
        question: "A 65-year-old man presents with a painful, non-reducible bulge in the right groin that developed after lifting a heavy object. On exam, there is a tender mass in the right inguinal canal that does not reduce with pressure. He has nausea and has not passed flatus for 12 hours. Vital signs: HR 110, BP 140/90, T 37.8°C. What is the next step?",
        options: [
          { id: "a", text: "Manual reduction (taxis) and elective repair" },
          { id: "b", text: "Emergent surgical exploration and repair" },
          { id: "c", text: "CT scan to characterize the hernia" },
          { id: "d", text: "Nasogastric tube decompression and observation" }
        ],
        correctOptionId: "b",
        explanation: "This is an incarcerated (possibly strangulated) inguinal hernia with signs of bowel obstruction (nausea, no flatus) and possible strangulation (tender, non-reducible, tachycardia, low-grade fever). Strangulation is a surgical emergency requiring emergent exploration to prevent bowel necrosis, perforation, and sepsis. Attempted manual reduction is contraindicated with signs of strangulation. CT scan would delay definitive treatment. The airway, breathing, circulation (ABC) approach applies: resuscitate and operate emergently."
      },
      {
        id: "surg-3",
        question: "A 50-year-old woman is diagnosed with a 1.2 cm papillary thyroid carcinoma confined to the right lobe on FNA biopsy. No lymphadenopathy on ultrasound. No distant metastases. She has no prior neck radiation. What is the recommended surgical treatment?",
        options: [
          { id: "a", text: "Total thyroidectomy" },
          { id: "b", text: "Isthmusectomy only" },
          { id: "c", text: "Hemithyroidectomy (lobectomy + isthmusectomy)" },
          { id: "d", text: "Radioactive iodine ablation without surgery" }
        ],
        correctOptionId: "c",
        explanation: "For low-risk papillary thyroid carcinoma (< 4 cm, confined to one lobe, no extrathyroidal extension, no nodal/distant metastases), hemithyroidectomy (lobectomy + isthmusectomy) is now recommended per ATA guidelines. This minimizes surgical complications (recurrent laryngeal nerve injury, hypoparathyroidism) while maintaining equivalent survival. Total thyroidectomy is reserved for: tumor > 4 cm, extrathyroidal extension, bilateral disease, or planned radioactive iodine therapy. Lifetime thyroid hormone replacement is required after total thyroidectomy."
      },
      {
        id: "surg-4",
        question: "A 35-year-old woman presents with right upper quadrant pain, fever (39°C), and jaundice. Ultrasound shows gallbladder wall thickening, pericholecystic fluid, and a gallstone impacted in the cystic duct. Common bile duct diameter is 8 mm. Labs: WBC 16,000, bilirubin 4.2 mg/dL (direct 3.5), alkaline phosphatase 280 U/L. What is the diagnosis?",
        options: [
          { id: "a", text: "Acute hepatitis" },
          { id: "b", text: "Mirizzi syndrome" },
          { id: "c", text: "Acute cholecystitis with choledocholithiasis" },
          { id: "d", text: "Acute pancreatitis" }
        ],
        correctOptionId: "c",
        explanation: "This is acute cholecystitis with concurrent choledocholithiasis and cholangitis (Charcot triad: fever, RUQ pain, jaundice). The ultrasound findings support cholecystitis (wall thickening, pericholecystic fluid, impacted stone), while the elevated direct bilirubin and ALP with dilated CBD indicate bile duct obstruction from a common bile duct stone. Management: ERCP with stone extraction for the CBD stone, followed by laparoscopic cholecystectomy during the same admission (ideally within 72 hours)."
      },
      {
        id: "surg-5",
        question: "A 60-year-old man undergoes laparoscopic right hemicolectomy for colon cancer. On postoperative day 3, he develops fever (38.5°C), tachycardia, and abdominal distension. WBC is 18,000. CT abdomen shows anastomotic leak with fluid collection containing air. He is hemodynamically stable. What is the management?",
        options: [
          { id: "a", text: "IV antibiotics and percutaneous drainage" },
          { id: "b", text: "Immediate re-exploration and diverting ileostomy" },
          { id: "c", text: "Observation with NPO and TPN" },
          { id: "d", text: "Endoscopic stent placement across the leak" }
        ],
        correctOptionId: "a",
        explanation: "Anastomotic leak after colorectal surgery occurs in 1-19% of cases. For a hemodynamically stable patient with a contained leak (pericolonic abscess), the management is IV antibiotics (covering gram-negatives and anaerobes) and percutaneous CT-guided drainage of the abscess. This controls sepsis and allows the leak to heal. Surgery (re-exploration, washout, possible diversion) is reserved for patients with diffuse peritonitis, hemodynamic instability, or failure of conservative management."
      }
    ]
  }
];

// Utility functions
export function getTopicById(id: string): Topic | undefined {
  return topics.find(t => t.id === id);
}

export function getAllQuestions(): MCQQuestion[] {
  return topics.flatMap(t => t.questions);
}

export function getTotalQuestionCount(): number {
  return topics.reduce((acc, t) => acc + t.questionCount, 0);
}
