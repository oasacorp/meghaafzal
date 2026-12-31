/* levels, story, and quiz data */
(function (W) {
  "use strict";

  W.LEVELS = [
    {
      id: 0,
      name: "Malampuzha to Kasavu Night",
      shortName: "Kasavu Night",
      from: "Malampuzha Dam",
      to: "Anamala Serenity Homestay",
      theme: "kasavu",
      dressCode: "Cream & Gold Kasavu",
      sky: ["#4a90d9", "#9fd3f7", "#fde8c8"],
      hillColor: ["#3c6e47", "#2c5538"],
      goal: 880,
      time: 36,
      baseSpeed: 3.95,
      sign: "MALAMPUZHA",
      venue: "ANAMALA HOMESTAY",
      startDam: true,
      stops: [
        { at: 0.22, sign: "കവ", landmark: "KAVA VIEWPOINT" },
        { at: 0.42, sign: "മലമ്പുഴ ഗാർഡൻ", landmark: "ROPEWAY" },
        { at: 0.62, sign: "പാലക്കാട്", landmark: "PALAKKAD FORT" },
        { at: 0.80, sign: "തിരുവില്വാമല", landmark: "ANAMALA BRIDGE" }
      ],
      ambient: "golden"
    },
    {
      id: 1,
      name: "Ananganmala to Mayoon",
      shortName: "Mayoon Morning",
      from: "Ananganmala, Kothakurussi",
      to: "Anamala Serenity Homestay",
      theme: "mayoon",
      dressCode: "Marigold & Turmeric Palette",
      sky: ["#4ea8de", "#a8e0ff", "#fff3c4"],
      hillColor: ["#4f772d", "#31572c"],
      goal: 960,
      time: 38,
      baseSpeed: 4.1,
      sign: "ANANGANMALA",
      venue: "ANAMALA · MAYOON",
      stops: [
        { at: 0.18, sign: "അനങ്ങൻമല", landmark: "ANANGANMALA" },
        { at: 0.39, sign: "കോതകുറുശ്ശി", landmark: "ECO GATE" },
        { at: 0.60, sign: "ലക്കിടി", landmark: "NALUKETTU" },
        { at: 0.80, sign: "മായന്നൂർ", landmark: "CHAYA KADA" }
      ],
      ambient: "petals"
    },
    {
      id: 2,
      name: "Ottapalam Kalyan Silks Run",
      shortName: "Sangeeth Rescue",
      from: "Anamala, Thiruvilwamala",
      to: "Kalyan Silks, Ottapalam & Back",
      theme: "sangeeth",
      dressCode: "Emerald Green Rescue!",
      sky: ["#0284c7", "#38bdf8", "#e0f2fe"],
      hillColor: ["#3a7d44", "#245c36"],
      goal: 1020,
      time: 40,
      baseSpeed: 4.25,
      sign: "ANAMALA",
      venue: "BACK TO ANAMALA",
      stops: [
        { at: 0.18, sign: "വില്വാദ്രിനാഥ", landmark: "SIVA TEMPLE" },
        { at: 0.39, sign: "ഒറ്റപ്പാലം", landmark: "OTTAPALAM STATION" },
        { at: 0.60, sign: "കല്യാൺ സിൽക്സ്", landmark: "KALYAN SILKS" },
        { at: 0.80, sign: "മനിശ്ശേരി", landmark: "VARIKKASSERI MANA" }
      ],
      ambient: "breeze"
    },
    {
      id: 3,
      name: "Sangeeth to Mehendi Night",
      shortName: "Mehendi Night",
      from: "Anamala Serenity Homestay",
      to: "Kottayil Convention Centre",
      theme: "mehendi",
      dressCode: "Emerald Green & Gold",
      sky: ["#090d24", "#1e1b4b", "#3730a3"],
      hillColor: ["#162238", "#0e1726"],
      goal: 1080,
      time: 42,
      baseSpeed: 4.4,
      sign: "THIRUVILWAMALA",
      venue: "KOTTAYIL · MEHENDI",
      stops: [
        { at: 0.18, sign: "കാട്ടുകുളം", landmark: "WEDDING ARCH" },
        { at: 0.39, sign: "പാലപ്പുറം", landmark: "BUS STOP" },
        { at: 0.60, sign: "പത്തിരിപ്പാല", landmark: "TEMPLE GOPURAM" },
        { at: 0.80, sign: "പറളി", landmark: "KOTTAYIL CENTRE" }
      ],
      ambient: "fireflies",
      night: true
    },
    {
      id: 4,
      name: "Gandhinagar to Nikkah",
      shortName: "The Nikkah",
      from: "Gandhinagar, Palakkad",
      to: "Kottayil Convention Centre",
      theme: "nikkah",
      dressCode: "Blush, Cream & Royal Gold",
      sky: ["#f59e0b", "#fcd34d", "#fef3c7"],
      hillColor: ["#4c6b43", "#2d4c2b"],
      goal: 1140,
      time: 44,
      baseSpeed: 4.55,
      sign: "GANDHINAGAR",
      venue: "KOTTAYIL · NIKKAH",
      stops: [
        { at: 0.18, sign: "ഗാന്ധിനഗർ", landmark: "GANDHINAGAR GATE" },
        { at: 0.39, sign: "മുണ്ടൂർ റോഡ്", landmark: "COMPOUND HOUSES" },
        { at: 0.60, sign: "മാങ്കര", landmark: "PALACHARAKKU KADA" },
        { at: 0.80, sign: "ഇടത്തറ", landmark: "VAYANASALA" }
      ],
      ambient: "sparkles"
    }
  ];

  W.OUTFITS = {
    kasavu: {
      m: "#fbf3df", a: "#fbf3df", aBottom: "#fbf3df", trim: "#d9a93c", accent: "#c9a44f",
      veil: "#fdf7e7", veilEdge: "#d9a93c", style: "kasavu",
      glow: "rgba(217, 169, 60, 0.45)", badge: "#d9a93c"
    },
    mayoon: {
      m: "#f5c527", a: "#f5c527", aBottom: "#fff7e6", trim: "#c2185b", accent: "#1ca9a0",
      veil: "#c2185b", veilEdge: "#f5c527", style: "mayoon",
      glow: "rgba(245, 158, 11, 0.45)", badge: "#e86a17"
    },
    sangeeth: {
      m: "#046a4a", a: "#046a4a", aBottom: "#f5ead6", trim: "#d9a93c", accent: "#10b981",
      veil: "#059669", veilEdge: "#facc15", style: "emerald",
      glow: "rgba(16, 185, 129, 0.48)", badge: "#046a4a"
    },
    mehendi: {
      m: "#046a4a", a: "#03543f", aBottom: "#f5ead6", trim: "#facc15", accent: "#34d399",
      veil: "#047857", veilEdge: "#facc15", style: "emerald",
      glow: "rgba(52, 211, 153, 0.48)", badge: "#10b981"
    },
    nikkah: {
      m: "#f2b8c6", a: "#f6ead2", aBottom: "#f6ead2", trim: "#c9a44f", accent: "#5e101c",
      veil: "rgba(255, 250, 244, 0.94)", veilEdge: "#e8d5a8", style: "nikkah",
      glow: "rgba(242, 184, 198, 0.52)", badge: "#a87b24"
    },
    reception: {
      m: "#1d3b7a", a: "#14264c", aBottom: "#14264c", trim: "#93c5fd", accent: "#6fb3e0",
      veil: "rgba(188, 214, 242, 0.9)", veilEdge: "#6fb3e0", style: "reception",
      glow: "rgba(96, 165, 250, 0.48)", badge: "#2456a6"
    }
  };

  W.VEHICLES = {
    Cycle:      { icon: "🚲", name: "Cycle",      mult: 1.38, duration: 7.5, cost: 0,   shield: 0, color: "#dc2626", desc: "Free speed boost" },
    Skateboard: { icon: "🛹", name: "Skateboard", mult: 1.70, duration: 6.5, cost: 0,   shield: 0, color: "#f97316", desc: "Fast & nimble, free" },
    Bus:        { icon: "🚌", name: "KSRTC Bus",  mult: 2.10, duration: 7.5, cost: 80,  shield: 1, color: "#dc2626", desc: "Express ride + 1 bumper shield" },
    Auto:       { icon: "🛺", name: "Auto",       mult: 1.95, duration: 7.0, cost: 150, shield: 1, color: "#eab308", desc: "Kerala auto + 1 bumper shield" },
    Taxi:       { icon: "🚕", name: "Taxi",       mult: 2.35, duration: 6.0, cost: 250, shield: 2, color: "#facc15", desc: "Turbo ride + 2 bumper shields" }
  };

  W.COLLECTIBLES = {
    coin:    { icon: "🪙", label: "+₹20",    cash: 20, points: 20,  time: 0, color: "#facc15" },
    jasmine: { icon: "🌺", label: "+35",     cash: 0,  points: 35,  time: 0, color: "#f472b6" },
    chai:    { icon: "☕", label: "+1s",     cash: 0,  points: 40,  time: 1, color: "#d97706" },
    laddu:   { icon: "🍬", label: "+₹30",    cash: 30, points: 50,  time: 0, color: "#fb923c" },
    skyring: { icon: "💍", label: "+₹80!",   cash: 80, points: 120, time: 2, color: "#e11d48", skyOnly: true }
  };

  W.OBSTACLES = {
    hole:  { icon: "🕳️", name: "Pothole",        action: "Jump ▲",     pen: 1, msg: "Pothole! Watch your step" },
    cow:   { icon: "🐄", name: "Cow on Road",    action: "Jump ▲",     pen: 3, msg: "Moo! Kerala traffic jam" },
    light: { icon: "🚦", name: "Red Light",      action: "Jump ▲",     pen: 2, msg: "Caught at a red signal" },
    sign:  { icon: "🌿", name: "Low Tree Branch", action: "Duck ▼ / ▲×2", pen: 1, msg: "Duck under or double-jump over!" },
    rain:  { icon: "🌧️", name: "Raincloud",       action: "Duck ▼ / ▲×2", pen: 3, msg: "Duck for umbrella or double-jump the cloud!" }
  };

  W.PROLOGUE = [
    {
      title: "MES Medical College, Perinthalmanna",
      scene: "mes",
      text: "🎓 <b>MES Medical College, Perinthalmanna.</b> Between lecture halls, ward rounds, and canteen chai, Megha met Afzal."
    },
    {
      title: "One Day at a Time",
      scene: "ward",
      text: "💗 <b>One day at a time,</b> study partners became best friends — and best friends fell in love."
    },
    {
      title: "Ponnani Beach",
      scene: "beach",
      text: "💍 <b>The wedding is fixed!</b> Kasavu Night, Mayoon, Sangeeth, Mehendi, Nikkah, Reception — Palakkad, here we come."
    },
    {
      title: "Oh No — Late for the Wedding!",
      scene: "dam",
      text: "⏰ <b>On the big week,</b> one of them sneaked off to see Malampuzha Dam and lost track of time! Choose who, and sprint venue to venue!"
    }
  ];

  W.INTERLUDES = {
    1: {
      title: "Kasavu Night → Ananganmala",
      badge: "Thursday Night · Friday Dawn",
      steps: [
        {
          scene: "kasavu_party",
          text: "✨ <b>Kasavu Night</b> began in cream and gold — laughter, music, and celebrations under the Palakkad stars."
        },
        {
          scene: "ananganmala_sunrise",
          text: "🌄 Nobody slept early! At sunrise, Megha and Afzal slipped away to see <b>Ananganmala in Kothakurussi</b>... and stayed too long! Mayoon is already waiting!"
        }
      ]
    },
    2: {
      title: "Mayoon Splash → Kalyan Silks!",
      badge: "Friday Morning",
      steps: [
        {
          scene: "mayoon_splash",
          text: "💦 <b>Mayoon morning</b> burst into colour! Haldi on every face, kids charging in with water guns — nobody escaped dry!"
        },
        {
          scene: "dress_emergency",
          text: "👗 Oh no! In all the fun, the <b>Sangeeth emerald outfit</b> got splashed! Quick — dash to <b>Kalyan Silks in Ottapalam</b> and back before anyone notices!"
        }
      ]
    },
    3: {
      title: "Sangeeth & Neha’s Encore",
      badge: "Friday Evening",
      steps: [
        {
          scene: "sangeeth_songs",
          text: "🎶 <b>Sangeeth</b> filled the hall with music and applause as family and friends took the stage one by one."
        },
        {
          scene: "neha_encore",
          text: "🎤 Then <b>Neha</b> grabbed the mic and danced like the night belonged to her — song after song, encore after encore — until <b>Mehendi at Kottayil</b> was running late!"
        }
      ]
    },
    4: {
      title: "Mehendi → Second Show!",
      badge: "Friday Night · Saturday Morning",
      steps: [
        {
          scene: "mehendi_henna",
          text: "🌿 <b>Mehendi night</b> was sweet in every way — henna cones passed hand to hand, sweets disappeared, and cousins danced nonstop."
        },
        {
          scene: "theatre_second_show",
          text: "🎬 Nobody wanted to sleep! Cousins dragged them to the second show of <b>Operation Tral</b> at <b>Priyadarshini Theatre</b>. They woke up late — and Gandhinagar suddenly felt very far from Kottayil!"
        }
      ]
    }
  };

  W.TRAIN_PLACES = [
    "പാലക്കാട് ജംഗ്ഷൻ",
    "SHORANUR JN",
    "BHARATHAPUZHA BRIDGE",
    "THRISSUR",
    "VADAKKUNNATHAN",
    "PERIYAR BRIDGE",
    "ALUVA",
    "KOCHI METRO",
    "ERNAKULAM",
    "VEMBANAD",
    "KOLLAM JN",
    "VARKALA TUNNEL",
    "TRIVANDRUM CENTRAL",
    "PADMANABHASWAMY",
    "NAPIER MUSEUM",
    "SECRETARIAT",
    "KOVALAM LIGHTHOUSE"
  ];

  W.QUIZ_BANK = {"Medico":[{"q":"Normal adult heart rate range?","o":["40-60","60-100","100-140","140-180"],"a":1},{"q":"Normal body temperature approx?","o":["35C","37C","39C","41C"],"a":1},{"q":"Largest organ?","o":["Liver","Heart","Skin","Lung"],"a":2},{"q":"Insulin is made in?","o":["Liver","Pancreas","Kidney","Spleen"],"a":1},{"q":"Normal BP approx?","o":["90/60","120/80","140/100","160/110"],"a":1},{"q":"Vitamin D deficiency causes?","o":["Scurvy","Rickets","Beriberi","Pellagra"],"a":1},{"q":"First step in CPR?","o":["Check pulse","Call for help","Give water","Sit up"],"a":1},{"q":"Normal fasting glucose mg/dL?","o":["50-70","70-100","120-150","180-200"],"a":1},{"q":"Antibiotic for strep throat?","o":["Penicillin","Paracetamol","Insulin","Aspirin"],"a":0},{"q":"ECG flat line is called?","o":["V-tach","Asystole","AFib","Flutter"],"a":1},{"q":"Blood group universal donor?","o":["AB+","O-","A+","B-"],"a":1},{"q":"Normal respiratory rate adult?","o":["6-10","12-20","24-30","30-40"],"a":1},{"q":"Parkinson tremor type?","o":["Intention","Resting","Postural","Essential"],"a":1},{"q":"Dengue platelet low is called?","o":["Anaemia","Thrombocytopenia","Leukopenia","Polycythaemia"],"a":1},{"q":"Meningitis neck sign?","o":["Kernig","Murphy","McBurney","Babinski"],"a":0},{"q":"Insulin overdose causes?","o":["Hyperglycaemia","Hypoglycaemia","Ketosis","Dehydration"],"a":1},{"q":"Normal potassium mmol/L?","o":["1.5-2.5","3.5-5.0","5.5-7","7-9"],"a":1},{"q":"ST elevation MI treatment first?","o":["Aspirin","Antacid","Sedative","Diuretic"],"a":0},{"q":"Asthma rescue inhaler?","o":["Salbutamol","Insulin","Morphine","Diazepam"],"a":0},{"q":"Jaundice due to excess?","o":["Urea","Bilirubin","Glucose","Calcium"],"a":1},{"q":"Fracture neck femur common in?","o":["Children","Elderly","Athletes","Infants"],"a":1},{"q":"Normal haemoglobin female g/dL?","o":["8-10","12-15","16-19","20-22"],"a":1},{"q":"Sepsis lactate high means?","o":["Good perfusion","Tissue hypoxia","Dehydration only","Fever"],"a":1},{"q":"Warfarin antidote?","o":["Vitamin K","Protamine","Naloxone","Flumazenil"],"a":0},{"q":"Opioid antidote?","o":["Atropine","Naloxone","Adrenaline","Glucose"],"a":1},{"q":"Benzodiazepine antidote?","o":["Flumazenil","Naloxone","Vitamin K","Protamine"],"a":0},{"q":"Heparin antidote?","o":["Protamine","Vitamin K","Calcium","Insulin"],"a":0},{"q":"ECG sawtooth waves?","o":["AFib","Atrial flutter","V-tach","Heart block"],"a":1},{"q":"Wide QRS tachycardia likely?","o":["Sinus","Ventricular","Atrial","Junctional"],"a":1},{"q":"Pulmonary embolism gold standard imaging?","o":["X-ray","CT pulmonary angiogram","Ultrasound leg","ECG"],"a":1},{"q":"Stroke thrombolysis window hours?","o":["1","4.5","12","24"],"a":1},{"q":"DKA breathing pattern?","o":["Cheyne-Stokes","Kussmaul","Apnoea","Stridor"],"a":1},{"q":"Addison crisis treatment?","o":["Hydrocortisone","Insulin","Thyroxine","Adrenaline only"],"a":0},{"q":"Thyroid storm drug?","o":["Propranolol","Metformin","Warfarin","Aspirin"],"a":0},{"q":"Normal sodium mmol/L?","o":["120-130","135-145","150-160","160-170"],"a":1},{"q":"Hyperkalaemia ECG change?","o":["Flat T","Peaked T","U wave","Long QT"],"a":1},{"q":"Hypocalcaemia sign?","o":["Trousseau","Murphy","Kernig","Brudzinski"],"a":0},{"q":"CURB-65 used for?","o":["Stroke","Pneumonia severity","MI","Sepsis"],"a":1},{"q":"Glasgow coma eye opening max?","o":["2","3","4","5"],"a":2},{"q":"APGAR assessed at?","o":["Birth","1 year","Puberty","Old age"],"a":0},{"q":"Rh incompatibility affects?","o":["Mother","Baby","Father","None"],"a":1},{"q":"Malaria parasite in RBC seen as?","o":["Ring forms","Hyphae","Spores","Cysts"],"a":0},{"q":"TB drug causing orange urine?","o":["Isoniazid","Rifampicin","Ethambutol","Pyrazinamide"],"a":1},{"q":"HIV confirmatory test historically?","o":["ELISA","Western blot","PCR only","Culture"],"a":1},{"q":"Hepatitis B vaccine doses?","o":["1","2","3","5"],"a":2},{"q":"Normal pH blood?","o":["7.0","7.35-7.45","7.6","6.8"],"a":1},{"q":"First drug in anaphylaxis?","o":["Antihistamine","Steroid","Adrenaline IM","Salbutamol"],"a":2},{"q":"ECG: irregularly irregular, no P waves?","o":["AFib","Heart block","Sinus rhythm","Flutter"],"a":0},{"q":"Tall tented T waves suggest?","o":["Hypokalaemia","Hyperkalaemia","Hypocalcaemia","Anaemia"],"a":1},{"q":"GCS minimum score?","o":["0","1","3","5"],"a":2},{"q":"Normal platelet count lakh?","o":["0.5-1","5-8","10-12","1.5-4"],"a":3},{"q":"WBC normal range?","o":["1000-2000","4000-11000","15000-20000","500-900"],"a":1},{"q":"ESR raised in?","o":["Dehydration","Anaemia only","Inflammation","Fever only"],"a":2},{"q":"CRP marker of?","o":["Diabetes","Asthma","Inflammation","Anaemia"],"a":2},{"q":"Troponin raised in?","o":["Asthma","Pneumonia","Anaemia","MI"],"a":3},{"q":"BNP raised in?","o":["Liver failure","Renal stone","Heart failure","Asthma"],"a":2},{"q":"HbA1c reflects glucose of?","o":["3 days","3 weeks","3 months","1 year"],"a":2},{"q":"Fasting lipid LDL high risk for?","o":["Heart disease","Asthma","Arthritis","Migraine"],"a":0},{"q":"Vitamin B12 deficiency causes?","o":["Scurvy","Rickets","Megaloblastic anaemia","Beriberi"],"a":2},{"q":"Iron deficiency anaemia RBC?","o":["Microcytic","Macrocytic","Normocytic","Spherocytic"],"a":0},{"q":"Sickle cell inheritance?","o":["Autosomal recessive","Dominant","X linked","Mitochondrial"],"a":0},{"q":"Thalassemia affects?","o":["Haemoglobin","Platelets","WBC","Plasma"],"a":0},{"q":"DVT sign?","o":["Chest pain only","Calf swelling","Fever","Rash"],"a":1},{"q":"PE symptom?","o":["Leg pain","Headache","Vomiting","Sudden breathlessness"],"a":3},{"q":"Pneumonia consolidation sign?","o":["Wheeze","Bronchial breathing","Stridor","Silent chest"],"a":1},{"q":"COPD main cause?","o":["Smoking","Dust only","Virus","Allergy"],"a":0},{"q":"Tuberculosis cough duration?","o":["More than 2 weeks","2 days","5 days","1 week"],"a":0},{"q":"HIV window period test?","o":["Culture","X-ray","ECG","Antibody test"],"a":3},{"q":"Hepatitis A spread?","o":["Blood","Airborne","Sexual","Faecal oral"],"a":3},{"q":"Typhoid organism?","o":["E coli","Salmonella typhi","Vibrio","Shigella"],"a":1},{"q":"Cholera stool?","o":["Bloody","Black","Rice water","Clay"],"a":2},{"q":"Rabies incubation usually?","o":["Hours","1 day","Weeks to months","Years always"],"a":2},{"q":"Tetanus sign?","o":["Rash","Lockjaw","Diarrhoea","Jaundice"],"a":1},{"q":"Polio affects?","o":["Sensory","Autonomic","Motor neurons","Cerebellum"],"a":2},{"q":"Measles rash starts?","o":["Face","Feet","Trunk","Hands"],"a":0},{"q":"Chickenpox lesion?","o":["Pustules only","Ulcers","Vesicles","Nodules"],"a":2},{"q":"Mumps gland?","o":["Parotid","Thyroid","Adrenal","Pituitary"],"a":0},{"q":"Diphtheria membrane?","o":["Grey pseudomembrane","White patches","Black eschar","Red spots"],"a":0},{"q":"Pertussis cough?","o":["Whooping","Barking","Dry only","Productive"],"a":0},{"q":"Leprosy nerve?","o":["Radial only","Median only","Ulnar","Sciatic only"],"a":2},{"q":"Scabies itch worse at?","o":["Morning","Noon","Night","Evening"],"a":2},{"q":"Ringworm organism?","o":["Bacteria","Virus","Fungus","Protozoa"],"a":2},{"q":"Candidiasis common in?","o":["Asthma","Hypertension","Diabetes","Anaemia"],"a":2},{"q":"UTI common organism?","o":["E coli","Staph","Strep","Candida"],"a":0},{"q":"Pyelonephritis pain?","o":["Flank pain","Chest pain","Headache","Joint pain"],"a":0},{"q":"Kidney stone pain?","o":["Dull back","Burning chest","Colicky loin to groin","Headache"],"a":2},{"q":"Prostate enlargement symptom?","o":["Haemoptysis","Poor stream","Rash","Fever"],"a":1},{"q":"Ectopic pregnancy pain?","o":["Chest","Back","Shoulder only","Lower abdominal"],"a":3},{"q":"Pre-eclampsia sign?","o":["Low BP","Fever","Rash","High BP proteinuria"],"a":3},{"q":"Gestational diabetes screen?","o":["OGTT","HbA1c only","Fasting only","Urine only"],"a":0},{"q":"Postpartum haemorrhage drug?","o":["Oxytocin","Insulin","Aspirin","Morphine"],"a":0},{"q":"Neonatal jaundice treatment?","o":["Phototherapy","Antibiotics","Insulin","Diuretic"],"a":0},{"q":"Kernicterus due to?","o":["Glucose","Calcium","Urea","Bilirubin brain"],"a":3},{"q":"Croup cough?","o":["Barking","Whooping","Productive","Dry"],"a":0},{"q":"Bronchiolitis organism?","o":["Influenza","Measles","Adenovirus","RSV"],"a":3},{"q":"Febrile seizure age?","o":["6 months to 5 years","Newborn","10 years","Adult"],"a":0},{"q":"Meningococcal rash?","o":["Vesicular","Macular","Urticarial","Petechial"],"a":3},{"q":"Kawasaki disease affects?","o":["Elderly joints","Children vessels","Adult lungs","Newborn skin"],"a":1},{"q":"Rheumatic fever follows?","o":["Strep throat","Viral cold","UTI","Pneumonia"],"a":0},{"q":"Gout crystal?","o":["Calcium","Uric acid","Oxalate","Cholesterol"],"a":1}],"Kerala":[{"q":"Capital of Kerala?","o":["Kochi","Kozhikode","Thiruvananthapuram","Palakkad"],"a":2},{"q":"Kerala formed in year?","o":["1947","1956","1960","1972"],"a":1},{"q":"Highest peak Kerala?","o":["Anamudi","Agasthyamudi","Meesapulimala","Chembra"],"a":0},{"q":"Backwater famous place?","o":["Alappuzha","Palakkad","Wayanad","Idukki"],"a":0},{"q":"Kerala dance form?","o":["Bharatanatyam","Kathakali","Kuchipudi","Odissi"],"a":1},{"q":"Sadya served on?","o":["Plate","Banana leaf","Bowl","Tray"],"a":1},{"q":"Palakkad gap connects to?","o":["Karnataka","Tamil Nadu","Goa","Andhra"],"a":1},{"q":"Malampuzha dam river?","o":["Periyar","Bharathapuzha","Pamba","Chaliyar"],"a":1},{"q":"First Malayalam film?","o":["Vigathakumaran","Chemmeen","Neelakkuyil","Marthanda Varma"],"a":0},{"q":"Kerala literacy approx highest in?","o":["India","Asia","World","South Asia"],"a":0},{"q":"Snake boat race place?","o":["Alappuzha","Kochi","Thrissur","Kannur"],"a":0},{"q":"Thrissur Pooram temple?","o":["Vadakkunnathan","Sabarimala","Guruvayur","Padmanabha"],"a":0},{"q":"Sabarimala deity?","o":["Shiva","Ayyappa","Vishnu","Murugan"],"a":1},{"q":"Kerala state bird?","o":["Peacock","Great hornbill","Kingfisher","Parrot"],"a":1},{"q":"State flower?","o":["Lotus","Golden shower","Rose","Jasmine"],"a":1},{"q":"Spice garden district?","o":["Idukki","Alappuzha","Kasaragod","Pathanamthitta"],"a":0},{"q":"Munnar famous for?","o":["Coffee","Tea","Rubber","Coconut"],"a":1},{"q":"Wayanad wildlife sanctuary animal?","o":["Tiger","Elephant","Lion","Rhino"],"a":1},{"q":"Kochi old name?","o":["Cochin","Calicut","Quilon","Trivandrum"],"a":0},{"q":"Kozhikode old name?","o":["Cochin","Calicut","Quilon","Palghat"],"a":1},{"q":"Kollam old name?","o":["Quilon","Calicut","Cochin","Palghat"],"a":0},{"q":"Palakkad old name?","o":["Palghat","Quilon","Calicut","Cochin"],"a":0},{"q":"Vasco da Gama landed at?","o":["Kochi","Kappad","Kollam","Alappuzha"],"a":1},{"q":"Year Vasco landed?","o":["1498","1502","1524","1600"],"a":0},{"q":"Kerala monsoon starts month?","o":["April","June","August","October"],"a":1},{"q":"Onam month Malayalam?","o":["Chingam","Kanni","Thulam","Vrischikam"],"a":0},{"q":"Vishu is?","o":["Harvest new year","Boat race","Temple festival","Dance"],"a":0},{"q":"Mohiniyattam is?","o":["Dance","Music","Painting","Theatre"],"a":0},{"q":"Kalaripayattu is?","o":["Martial art","Dance","Cuisine","Festival"],"a":0},{"q":"Appam made from?","o":["Wheat","Rice batter","Maida","Rava"],"a":1},{"q":"Puttu steamed with?","o":["Coconut","Cheese","Egg","Fish"],"a":0},{"q":"Karimeen is?","o":["Fish","Bird","Flower","Fruit"],"a":0},{"q":"Toddy from?","o":["Coconut palm","Tea","Coffee","Banana"],"a":0},{"q":"Silent Valley in district?","o":["Palakkad","Wayanad","Idukki","Kannur"],"a":0},{"q":"Athirappilly falls river?","o":["Periyar","Chalakudy","Pamba","Bharathapuzha"],"a":1},{"q":"Bekal fort district?","o":["Kasaragod","Kannur","Kozhikode","Malappuram"],"a":0},{"q":"St Angelo fort?","o":["Kannur","Kochi","Kollam","Alappuzha"],"a":0},{"q":"Padmanabhapuram palace near?","o":["Thiruvananthapuram","Kochi","Palakkad","Thrissur"],"a":0},{"q":"Kerala High Court at?","o":["Thiruvananthapuram","Ernakulam","Thrissur","Kozhikode"],"a":1},{"q":"First woman governor Kerala?","o":["Sarojini Naidu","Jyothi Venkatachalam","Indira Gandhi","Sucheta"],"a":1},{"q":"EMS Namboodiripad was?","o":["First CM Kerala","Governor","President","Mayor"],"a":0},{"q":"Malayalam script derived from?","o":["Grantha","Devanagari","Tamil","Telugu"],"a":0},{"q":"Jnanpith Malayalam first?","o":["G Sankara Kurup","MT Vasudevan","ONV Kurup","Akkitham"],"a":0},{"q":"Chemmeen author?","o":["Thakazhi","MT","Basheer","Pottekkatt"],"a":0},{"q":"Basheer famous work?","o":["Balyakalasakhi","Chemmeen","Randamoozham","Khasak"],"a":0},{"q":"Randamoozham author?","o":["MT Vasudevan Nair","Thakazhi","Basheer","OV Vijayan"],"a":0},{"q":"Palakkad is famous for?","o":["Backwaters","Fort","Tea gardens","Lighthouse"],"a":1},{"q":"Kerala state festival?","o":["Pongal","Onam","Bihu","Ugadi"],"a":1},{"q":"Longest river in Kerala?","o":["Pamba","Chaliyar","Bharathappuzha","Periyar"],"a":3},{"q":"Malayalam film industry is called?","o":["Tollywood","Mollywood","Sandalwood","Kollywood"],"a":1},{"q":"Kerala districts count?","o":["12","16","10","14"],"a":3},{"q":"Largest district Kerala?","o":["Palakkad","Idukki","Wayanad","Kannur"],"a":0},{"q":"Smallest district?","o":["Kottayam","Pathanamthitta","Alappuzha","Ernakulam"],"a":2},{"q":"Longest river Kerala?","o":["Bharathapuzha","Periyar","Pamba","Chaliyar"],"a":1},{"q":"Second longest river?","o":["Pamba","Bharathapuzha","Achankovil","Manimala"],"a":1},{"q":"Largest lake Kerala?","o":["Vembanad","Ashtamudi","Sasthamkotta","Pookode"],"a":0},{"q":"Highest waterfall Kerala?","o":["Meenmutty","Athirappilly","Soochipara","Thusharagiri"],"a":1},{"q":"Meenmutty falls district?","o":["Idukki","Wayanad","Palakkad","Thrissur"],"a":1},{"q":"Soochipara falls district?","o":["Kannur","Kozhikode","Wayanad","Malappuram"],"a":2},{"q":"Pookode lake district?","o":["Idukki","Palakkad","Wayanad","Kottayam"],"a":2},{"q":"Edakkal caves district?","o":["Kannur","Thrissur","Palakkad","Wayanad"],"a":3},{"q":"Chembra peak district?","o":["Idukki","Malappuram","Wayanad","Kannur"],"a":2},{"q":"Banasura dam district?","o":["Idukki","Palakkad","Wayanad","Thrissur"],"a":2},{"q":"Idukki dam river?","o":["Pamba","Periyar","Chaliyar","Bharathapuzha"],"a":1},{"q":"Mullaperiyar dam district?","o":["Wayanad","Palakkad","Idukki","Kottayam"],"a":2},{"q":"Kumarakom district?","o":["Alappuzha","Ernakulam","Pathanamthitta","Kottayam"],"a":3},{"q":"Thekkady district?","o":["Wayanad","Palakkad","Idukki","Kannur"],"a":2},{"q":"Periyar tiger reserve at?","o":["Munnar","Thekkady","Wayanad","Silent Valley"],"a":1},{"q":"Eravikulam national park animal?","o":["Nilgiri tahr","Tiger","Elephant","Lion"],"a":0},{"q":"Neelakurinji blooms every?","o":["5 years","10 years","12 years","20 years"],"a":2},{"q":"Munnar district?","o":["Idukki","Wayanad","Palakkad","Thrissur"],"a":0},{"q":"Vagamon district?","o":["Kottayam","Idukki","Pathanamthitta","Ernakulam"],"a":1},{"q":"Ponmudi district?","o":["Kollam","Thiruvananthapuram","Pathanamthitta","Kottayam"],"a":1},{"q":"Kovalam beach district?","o":["Kollam","Alappuzha","Ernakulam","Thiruvananthapuram"],"a":3},{"q":"Varkala cliff district?","o":["Kollam","Alappuzha","Kozhikode","Thiruvananthapuram"],"a":3},{"q":"Jatayu earth centre district?","o":["Thiruvananthapuram","Kollam","Pathanamthitta","Alappuzha"],"a":1},{"q":"Munroe island district?","o":["Alappuzha","Ernakulam","Kottayam","Kollam"],"a":3},{"q":"Ashtamudi lake district?","o":["Kollam","Alappuzha","Kottayam","Ernakulam"],"a":0},{"q":"Sasthamkotta lake district?","o":["Pathanamthitta","Alappuzha","Kottayam","Kollam"],"a":3},{"q":"Sabarimala district?","o":["Pathanamthitta","Kottayam","Idukki","Kollam"],"a":0},{"q":"Aranmula boat race district?","o":["Pathanamthitta","Alappuzha","Kottayam","Ernakulam"],"a":0},{"q":"Champakulam boat race district?","o":["Kottayam","Ernakulam","Kollam","Alappuzha"],"a":3},{"q":"Nehru trophy boat race at?","o":["Kochi","Kollam","Alappuzha","Thrissur"],"a":2},{"q":"Fort Kochi district?","o":["Ernakulam","Thrissur","Alappuzha","Kottayam"],"a":0},{"q":"Mattancherry palace at?","o":["Thrissur","Kozhikode","Kannur","Kochi"],"a":3},{"q":"Cherai beach district?","o":["Thrissur","Alappuzha","Ernakulam","Kozhikode"],"a":2},{"q":"Athirappilly district?","o":["Ernakulam","Palakkad","Thrissur","Idukki"],"a":2},{"q":"Vazhachal falls district?","o":["Ernakulam","Thrissur","Palakkad","Wayanad"],"a":1},{"q":"Guruvayur district?","o":["Palakkad","Malappuram","Ernakulam","Thrissur"],"a":3},{"q":"Kodungallur district?","o":["Ernakulam","Thrissur","Palakkad","Malappuram"],"a":1},{"q":"Malampuzha district?","o":["Palakkad","Thrissur","Malappuram","Wayanad"],"a":0},{"q":"Silent Valley district?","o":["Wayanad","Malappuram","Thrissur","Palakkad"],"a":3},{"q":"Nelliyampathy district?","o":["Thrissur","Idukki","Wayanad","Palakkad"],"a":3},{"q":"Parambikulam district?","o":["Thrissur","Wayanad","Palakkad","Idukki"],"a":2},{"q":"Kottakkal district?","o":["Kozhikode","Palakkad","Thrissur","Malappuram"],"a":3},{"q":"Nilambur teak district?","o":["Wayanad","Kozhikode","Kannur","Malappuram"],"a":3},{"q":"Kappad beach district?","o":["Kannur","Malappuram","Kozhikode","Kasaragod"],"a":2},{"q":"Beypore district?","o":["Kannur","Kozhikode","Malappuram","Wayanad"],"a":1},{"q":"Muzhappilangad beach district?","o":["Kasaragod","Kozhikode","Kannur","Wayanad"],"a":2}],"Sports":[{"q":"How many players in a football team on field?","o":["9","10","11","12"],"a":2},{"q":"Football World Cup years gap?","o":["2","4","5","3"],"a":1},{"q":"Cricket overs in ODI per side?","o":["20","40","50","60"],"a":2},{"q":"T20 overs per side?","o":["10","20","30","50"],"a":1},{"q":"Tennis Grand Slams count?","o":["3","4","5","6"],"a":1},{"q":"Wimbledon surface?","o":["Clay","Grass","Hard","Carpet"],"a":1},{"q":"Badminton shuttlecock also called?","o":["Birdie","Puck","Ball","Disc"],"a":0},{"q":"Olympic rings count?","o":["4","5","6","7"],"a":1},{"q":"Marathon origin country?","o":["Rome","Greece","Egypt","Persia"],"a":1},{"q":"Chess pieces per player?","o":["12","14","16","18"],"a":2},{"q":"Checkmate means?","o":["Draw","King trapped","Queen lost","Time out"],"a":1},{"q":"FIFA headquarters country?","o":["France","Switzerland","England","Brazil"],"a":1},{"q":"Most World Cups football?","o":["Germany","Brazil","Argentina","Italy"],"a":1},{"q":"Cricket Ashes between?","o":["India Pakistan","England Australia","NZ SA","WI England"],"a":1},{"q":"IPL started year?","o":["2005","2008","2011","2015"],"a":1},{"q":"Sachin centuries international?","o":["82","100","110","51"],"a":1},{"q":"Usain Bolt event?","o":["Marathon","100m sprint","Long jump","Hurdles"],"a":1},{"q":"Michael Phelps sport?","o":["Athletics","Swimming","Gymnastics","Cycling"],"a":1},{"q":"Serena Williams sport?","o":["Tennis","Golf","Badminton","Squash"],"a":0},{"q":"PV Sindhu sport?","o":["Tennis","Badminton","Table tennis","Squash"],"a":1},{"q":"Neeraj Chopra event?","o":["Shot put","Javelin","Discus","Hammer"],"a":1},{"q":"Hockey team players on field?","o":["9","10","11","12"],"a":2},{"q":"Basketball players per team on court?","o":["4","5","6","7"],"a":1},{"q":"Volleyball players per team?","o":["5","6","7","8"],"a":1},{"q":"Table tennis points to win game?","o":["11","15","21","25"],"a":0},{"q":"Golf holes standard round?","o":["9","12","18","24"],"a":2},{"q":"Boxing rounds pro title?","o":["10","12","15","20"],"a":1},{"q":"F1 flag chequered means?","o":["Start","Finish","Danger","Pit"],"a":1},{"q":"Tour de France sport?","o":["Running","Cycling","Rowing","Skiing"],"a":1},{"q":"Winter Olympics gap years?","o":["2","4","5","3"],"a":1},{"q":"Paralympics for?","o":["Children","Athletes with disabilities","Veterans","Students"],"a":1},{"q":"Kabaddi players per team on court?","o":["5","6","7","8"],"a":2},{"q":"Kho kho players chasing?","o":["7","9","11","12"],"a":1},{"q":"Wrestling mat shape?","o":["Square","Circle","Rectangle","Triangle"],"a":1},{"q":"Judo origin country?","o":["China","Japan","Korea","Thailand"],"a":1},{"q":"Karate origin country?","o":["Japan","China","India","Korea"],"a":0},{"q":"Archery target colours count?","o":["3","5","7","9"],"a":1},{"q":"Shooting Olympic pistol distance m?","o":["10","25","50","100"],"a":0},{"q":"Weightlifting lifts?","o":["Snatch clean jerk","Deadlift squat","Bench press","Curl"],"a":0},{"q":"Triathlon order?","o":["Run swim bike","Swim bike run","Bike run swim","Swim run bike"],"a":1},{"q":"Decathlon events count?","o":["7","10","12","5"],"a":1},{"q":"Heptathlon events count?","o":["5","7","10","12"],"a":1},{"q":"Football penalty distance yards?","o":["10","12","15","18"],"a":1},{"q":"Cricket pitch length yards?","o":["20","22","24","26"],"a":1},{"q":"Tennis tiebreak points usually?","o":["5","7","10","12"],"a":1},{"q":"Badminton points to win game?","o":["15","21","25","11"],"a":1},{"q":"Cricket: LBW stands for?","o":["Leg Before Wicket","Long Ball Wide","Leg By Wicket","Last Ball Win"],"a":0},{"q":"Olympics held every how many years?","o":["2","3","4","5"],"a":2},{"q":"Which country invented kabaddi?","o":["Pakistan","India","Bangladesh","Nepal"],"a":1},{"q":"Marathon distance approx?","o":["26 km","32 km","42 km","50 km"],"a":2},{"q":"Football team players?","o":["9","10","11","12"],"a":2},{"q":"Cricket team players?","o":["10","11","12","9"],"a":1},{"q":"Hockey stick shape?","o":["Straight","Round","Flat","Curved"],"a":3},{"q":"Tennis net height centre?","o":["1.2m","0.914m","0.5m","1.5m"],"a":1},{"q":"Badminton net height?","o":["1.2m","1.55m","1.8m","2m"],"a":1},{"q":"Table tennis table length?","o":["2m","3m","2.74m","3.5m"],"a":2},{"q":"Basketball hoop height?","o":["2.5m","3.5m","4m","3.05m"],"a":3},{"q":"Volleyball net men height?","o":["2m","2.24m","2.43m","2.8m"],"a":2},{"q":"Olympics first modern year?","o":["1900","1880","1924","1896"],"a":3},{"q":"Olympics first city modern?","o":["London","Paris","Rome","Athens"],"a":3},{"q":"FIFA World Cup first year?","o":["1920","1940","1930","1950"],"a":2},{"q":"Cricket World Cup first year?","o":["1983","1975","1965","1992"],"a":1},{"q":"India cricket World Cup wins?","o":["1","2","3","4"],"a":1},{"q":"India T20 World Cup wins?","o":["1","2","3","0"],"a":1},{"q":"IPL teams count?","o":["10","8","9","12"],"a":0},{"q":"CSK captain known as?","o":["Kohli","Dhoni","Rohit","Rahul"],"a":1},{"q":"RCB home city?","o":["Chennai","Mumbai","Bengaluru","Delhi"],"a":2},{"q":"MI home city?","o":["Pune","Mumbai","Delhi","Kolkata"],"a":1},{"q":"KKR home city?","o":["Lucknow","Jaipur","Kolkata","Hyderabad"],"a":2},{"q":"SRH home city?","o":["Chennai","Bengaluru","Hyderabad","Mumbai"],"a":2},{"q":"Grand Slam clay court?","o":["Wimbledon","US Open","French Open","Australian Open"],"a":2},{"q":"Grand Slam grass?","o":["French Open","Wimbledon","US Open","Australian Open"],"a":1},{"q":"Australian Open city?","o":["Sydney","Melbourne","Perth","Brisbane"],"a":1},{"q":"US Open city?","o":["Los Angeles","New York","Chicago","Miami"],"a":1},{"q":"Davis Cup sport?","o":["Tennis","Golf","Badminton","Squash"],"a":0},{"q":"Thomas Cup sport?","o":["Tennis","Badminton","Table tennis","Hockey"],"a":1},{"q":"Uber Cup sport?","o":["Tennis","Volleyball","Basketball","Badminton"],"a":3},{"q":"Sudirman Cup sport?","o":["Tennis","Squash","Golf","Badminton"],"a":3},{"q":"Ryder Cup sport?","o":["Golf","Tennis","Cricket","Football"],"a":0},{"q":"Walker Cup sport?","o":["Tennis","Golf","Hockey","Rugby"],"a":1},{"q":"Ashes trophy sport?","o":["Football","Tennis","Golf","Cricket"],"a":3},{"q":"Ranji Trophy sport?","o":["Football","Hockey","Kabaddi","Cricket"],"a":3},{"q":"Durand Cup sport?","o":["Cricket","Football","Hockey","Tennis"],"a":1},{"q":"Santosh Trophy sport?","o":["Cricket","Football","Hockey","Kabaddi"],"a":1},{"q":"I-League sport?","o":["Cricket","Hockey","Basketball","Football"],"a":3},{"q":"ISL sport?","o":["Cricket","Kabaddi","Football","Hockey"],"a":2},{"q":"Pro Kabaddi teams?","o":["8","10","12","14"],"a":2},{"q":"PKL first season?","o":["2010","2014","2016","2020"],"a":1},{"q":"Asian Games gap?","o":["4 years","2 years","5 years","3 years"],"a":0},{"q":"Commonwealth Games gap?","o":["2 years","5 years","3 years","4 years"],"a":3},{"q":"SAF Games region?","o":["Southeast Asia","South Asia","Africa","Europe"],"a":1},{"q":"National Games India first?","o":["1947","1951","1982","1924"],"a":3},{"q":"Arjuna Award for?","o":["Cinema","Sports","Literature","Science"],"a":1},{"q":"Khel Ratna highest?","o":["Cinema","Music","Dance","Sports honour"],"a":3},{"q":"Dronacharya Award for?","o":["Players","Referees","Coaches","Fans"],"a":2},{"q":"Padma Shri field?","o":["Sports only","Various","Cinema only","Science only"],"a":1},{"q":"Marathon distance km?","o":["40","42.195","45","50"],"a":1},{"q":"Half marathon km?","o":["20","21.1","25","18"],"a":1},{"q":"Ironman swim km?","o":["3.8","2","5","1.5"],"a":0},{"q":"Olympic triathlon swim?","o":["3.8km","750m","5km","1.5km"],"a":3}],"General Knowledge":[{"q":"Largest planet?","o":["Saturn","Jupiter","Neptune","Mars"],"a":1},{"q":"Largest ocean?","o":["Atlantic","Indian","Pacific","Arctic"],"a":2},{"q":"Smallest continent?","o":["Europe","Australia","Africa","Asia"],"a":1},{"q":"Water chemical formula?","o":["CO2","H2O","O2","NaCl"],"a":1},{"q":"Sun rises in?","o":["West","East","North","South"],"a":1},{"q":"Days in leap year?","o":["364","365","366","367"],"a":2},{"q":"Months with 31 days count?","o":["5","6","7","8"],"a":2},{"q":"First President of India?","o":["Nehru","Rajendra Prasad","Radhakrishnan","Zakir Husain"],"a":1},{"q":"India independence year?","o":["1945","1947","1950","1952"],"a":1},{"q":"Republic Day India?","o":["15 Aug","26 Jan","2 Oct","14 Nov"],"a":1},{"q":"National animal India?","o":["Lion","Tiger","Elephant","Leopard"],"a":1},{"q":"National bird India?","o":["Parrot","Peacock","Eagle","Crane"],"a":1},{"q":"Currency of UK?","o":["Euro","Pound","Dollar","Franc"],"a":1},{"q":"Capital of France?","o":["London","Paris","Rome","Berlin"],"a":1},{"q":"Capital of Japan?","o":["Seoul","Tokyo","Beijing","Bangkok"],"a":1},{"q":"Longest river world?","o":["Amazon","Nile","Ganga","Yangtze"],"a":1},{"q":"Largest desert?","o":["Sahara","Gobi","Thar","Kalahari"],"a":0},{"q":"Mount Everest height approx m?","o":["7848","8848","9848","6848"],"a":1},{"q":"First woman PM India?","o":["Indira Gandhi","Sarojini Naidu","Pratibha Patil","Sonia Gandhi"],"a":0},{"q":"Computer brain called?","o":["RAM","CPU","Hard disk","Monitor"],"a":1},{"q":"WWW inventor?","o":["Bill Gates","Tim Berners-Lee","Steve Jobs","Elon Musk"],"a":1},{"q":"Light speed km/s approx?","o":["3000","30000","300000","3000000"],"a":2},{"q":"Gravity discovered by?","o":["Einstein","Newton","Galileo","Darwin"],"a":1},{"q":"Evolution theory by?","o":["Newton","Darwin","Pasteur","Mendel"],"a":1},{"q":"Penicillin discovered by?","o":["Fleming","Pasteur","Koch","Jenner"],"a":0},{"q":"Human bones adult count?","o":["106","206","306","406"],"a":1},{"q":"Largest mammal?","o":["Elephant","Blue whale","Giraffe","Hippo"],"a":1},{"q":"Fastest land animal?","o":["Lion","Cheetah","Horse","Deer"],"a":1},{"q":"Bird that cannot fly?","o":["Eagle","Penguin","Sparrow","Crow"],"a":1},{"q":"Photosynthesis gas released?","o":["CO2","Oxygen","Nitrogen","Hydrogen"],"a":1},{"q":"Boiling point water C?","o":["90","100","110","120"],"a":1},{"q":"Freezing point water C?","o":["0","10","-10","5"],"a":0},{"q":"Metal liquid at room temp?","o":["Iron","Mercury","Copper","Aluminium"],"a":1},{"q":"Diamond made of?","o":["Carbon","Silicon","Calcium","Iron"],"a":0},{"q":"UN headquarters city?","o":["London","New York","Paris","Geneva"],"a":1},{"q":"WHO headquarters?","o":["Geneva","New York","London","Paris"],"a":0},{"q":"Olympics symbol rings colour count?","o":["5","6","4","7"],"a":0},{"q":"Shakespeare language?","o":["French","English","Latin","German"],"a":1},{"q":"Mona Lisa painter?","o":["Van Gogh","Da Vinci","Picasso","Rembrandt"],"a":1},{"q":"Taj Mahal city?","o":["Delhi","Agra","Jaipur","Lucknow"],"a":1},{"q":"Great Wall country?","o":["Japan","China","Korea","Mongolia"],"a":1},{"q":"Pyramids country?","o":["Mexico","Egypt","Peru","Sudan"],"a":1},{"q":"Eiffel Tower city?","o":["Rome","Paris","London","Madrid"],"a":1},{"q":"Statue of Liberty city?","o":["Washington","New York","Boston","Chicago"],"a":1},{"q":"Smallest prime number?","o":["0","1","2","3"],"a":2},{"q":"Square root of 144?","o":["11","12","13","14"],"a":1},{"q":"Chemical symbol for gold?","o":["Gd","Go","Au","Ag"],"a":2},{"q":"How many continents?","o":["5","6","7","8"],"a":2},{"q":"First man on the Moon?","o":["Buzz Aldrin","Yuri Gagarin","Neil Armstrong","Michael Collins"],"a":2},{"q":"Currency of Japan?","o":["Won","Yuan","Ringgit","Yen"],"a":3},{"q":"Capital of Australia?","o":["Sydney","Canberra","Melbourne","Perth"],"a":1},{"q":"Capital of Canada?","o":["Toronto","Vancouver","Ottawa","Montreal"],"a":2},{"q":"Capital of Brazil?","o":["Rio","Sao Paulo","Brasilia","Salvador"],"a":2},{"q":"Capital of Egypt?","o":["Alexandria","Cairo","Giza","Luxor"],"a":1},{"q":"Capital of Russia?","o":["St Petersburg","Kiev","Moscow","Minsk"],"a":2},{"q":"Capital of China?","o":["Shanghai","Beijing","Hong Kong","Taipei"],"a":1},{"q":"Capital of Nepal?","o":["Pokhara","Kathmandu","Lalitpur","Biratnagar"],"a":1},{"q":"Capital of Bhutan?","o":["Paro","Punakha","Thimphu","Phuentsholing"],"a":2},{"q":"Capital of Sri Lanka legislative?","o":["Colombo","Sri Jayawardenepura Kotte","Kandy","Galle"],"a":1},{"q":"Capital of Bangladesh?","o":["Chittagong","Khulna","Dhaka","Rajshahi"],"a":2},{"q":"Capital of Pakistan?","o":["Islamabad","Karachi","Lahore","Rawalpindi"],"a":0},{"q":"Capital of Afghanistan?","o":["Kandahar","Herat","Mazar","Kabul"],"a":3},{"q":"Largest country area?","o":["Canada","Russia","China","USA"],"a":1},{"q":"Most populous country?","o":["China","USA","India","Indonesia"],"a":2},{"q":"Smallest country?","o":["Monaco","Vatican City","Malta","Maldives"],"a":1},{"q":"Longest wall?","o":["Berlin Wall","Great Wall China","Hadrian Wall","Kumbhalgarh"],"a":1},{"q":"Tallest building?","o":["Shanghai Tower","Burj Khalifa","Taipei 101","Petronas"],"a":1},{"q":"Burj Khalifa city?","o":["Abu Dhabi","Doha","Dubai","Riyadh"],"a":2},{"q":"Currency of China?","o":["Yen","Won","Yuan","Baht"],"a":2},{"q":"Currency of South Korea?","o":["Won","Yen","Yuan","Dong"],"a":0},{"q":"Currency of UAE?","o":["Dirham","Riyal","Dinar","Rupee"],"a":0},{"q":"Currency of Saudi?","o":["Dirham","Dinar","Riyal","Pound"],"a":2},{"q":"Currency of Qatar?","o":["Dirham","Dinar","Riyal","Rupee"],"a":2},{"q":"Chemical symbol sodium?","o":["So","Sd","N","Na"],"a":3},{"q":"Chemical symbol potassium?","o":["P","Po","K","Pt"],"a":2},{"q":"Chemical symbol iron?","o":["Ir","Fe","In","F"],"a":1},{"q":"Chemical symbol silver?","o":["Si","Sv","Ar","Ag"],"a":3},{"q":"Atomic number hydrogen?","o":["2","0","3","1"],"a":3},{"q":"Atomic number oxygen?","o":["6","8","10","16"],"a":1},{"q":"Planet closest sun?","o":["Venus","Mars","Earth","Mercury"],"a":3},{"q":"Hottest planet?","o":["Mercury","Mars","Jupiter","Venus"],"a":3},{"q":"Red planet?","o":["Venus","Jupiter","Saturn","Mars"],"a":3},{"q":"Ringed planet?","o":["Mars","Venus","Saturn","Mercury"],"a":2},{"q":"Dwarf planet?","o":["Mercury","Pluto","Moon","Titan"],"a":1},{"q":"Moon landing year?","o":["1965","1972","1969","1959"],"a":2},{"q":"First man space?","o":["Yuri Gagarin","Neil Armstrong","Buzz Aldrin","Valentina"],"a":0},{"q":"First woman space?","o":["Sally Ride","Kalpana Chawla","Valentina Tereshkova","Sunita Williams"],"a":2},{"q":"ISRO headquarters?","o":["Delhi","Hyderabad","Bengaluru","Chennai"],"a":2},{"q":"Chandrayaan-3 landing year?","o":["2020","2022","2024","2023"],"a":3},{"q":"Mangalyaan planet?","o":["Venus","Moon","Mars","Jupiter"],"a":2},{"q":"Father of Indian space?","o":["APJ Abdul Kalam","Homi Bhabha","Satish Dhawan","Vikram Sarabhai"],"a":3},{"q":"Missile man India?","o":["Vikram Sarabhai","Homi Bhabha","APJ Abdul Kalam","CV Raman"],"a":2},{"q":"Nobel Prize fields count original?","o":["4","6","5","3"],"a":2},{"q":"First Indian Nobel?","o":["CV Raman","Mother Teresa","Amartya Sen","Rabindranath Tagore"],"a":3},{"q":"Gitanjali author?","o":["Gandhi","Tagore","Nehru","Premchand"],"a":1},{"q":"Discovery of India author?","o":["Gandhi","Tagore","Nehru","Ambedkar"],"a":2},{"q":"Constitution India adopted?","o":["1947","1950","1952","1949"],"a":3},{"q":"Constitution came into force?","o":["1949","1950","1947","1952"],"a":1}],"Wedding":[{"q":"Where did Dr. Megha Aisha and Dr. Mohammed Afzal meet?","o":["MES Medical College, Perinthalmanna","Govt Medical College, Kozhikode","Amrita Hospital, Kochi","Medical College, Trivandrum"],"a":0},{"q":"On which date is the Nikkah ceremony?","o":["21 January 2027","22 January 2027","23 January 2027","26 January 2027"],"a":2},{"q":"What is the dress code for Sangeeth & Mehendi?","o":["Navy blue","Emerald green","Cream & gold kasavu","Marigold yellow"],"a":1},{"q":"Where are Kasavu Night, Mayoon & Sangeeth hosted?","o":["Al Saj Convention Centre","Kottayil Convention Centre","Anamala Serenity Homestay","Palakkad Fort"],"a":2},{"q":"Where is the Nikkah ceremony held?","o":["Anamala Serenity Homestay","Kottayil Convention Centre, Edathara","Al Saj Convention Centre","Malampuzha Gardens"],"a":1},{"q":"Which city hosts the Grand Reception on 26 Jan 2027?","o":["Palakkad","Kochi","Trivandrum","Kozhikode"],"a":2},{"q":"What is the dress code palette for the Reception?","o":["Emerald green","Marigold & pink","Kasavu gold","Formals · Navy blue palette"],"a":3},{"q":"Which venue hosts the Reception in Trivandrum?","o":["Al Saj Convention Centre","Kottayil Convention Centre","Kanakakunnu Palace","Anamala Homestay"],"a":0},{"q":"What should guests wear for Kasavu Night on 21 Jan?","o":["Formal suit","Mundu / Saree with kasavu","Navy blue formals","Emerald green"],"a":1},{"q":"Where did Afzal propose to Megha in the story?","o":["Malampuzha Dam","Ponnani Beach","Kovalam Beach","Fort Kochi"],"a":1},{"q":"Who stole the Sangeeth stage with encore after encore?","o":["Neha","Afzal","The DJ","The Bride"],"a":0},{"q":"Which second-show movie made them late for Nikkah?","o":["Drishyam","Operation Tral","Premam","Manichitrathazhu"],"a":1},{"q":"What time does the Nikkah ceremony begin on Saturday 23 Jan?","o":["8:30 AM","10:30 AM","12:00 PM","4:00 PM"],"a":1},{"q":"Which day of the week kicks off the celebrations with Kasavu Night?","o":["Wednesday 20 Jan","Thursday 21 Jan","Friday 22 Jan","Saturday 23 Jan"],"a":1},{"q":"What time does Mayoon start on Friday 22 Jan?","o":["7:00 AM","10:30 AM","4:00 PM","7:30 PM"],"a":0},{"q":"Which vibrant palette is the dress code for Mayoon?","o":["Navy blue","All white","Yellow, marigold, orange, green, turquoise & dark pink","Black & silver"],"a":2},{"q":"What time does Sangeeth begin on Friday evening?","o":["3:00 PM","5:00 PM","7:30 PM","9:00 PM"],"a":1},{"q":"Where is Mehendi held on Friday 22 Jan at 7:30 PM?","o":["Anamala Serenity Homestay","Kottayil Convention Centre","Al Saj Convention Centre","Malampuzha Gardens"],"a":1},{"q":"What is the dress code for the Nikkah ceremony?","o":["Mundu with kasavu","Formal Suit","Yellow & marigold","Emerald green"],"a":1},{"q":"At what time is the Reception at Al Saj Convention Centre?","o":["10:30 AM","12:00 PM Midday","5:00 PM","7:30 PM"],"a":1},{"q":"How many total venues host the wedding celebrations?","o":["Two","Three","Four","Five"],"a":1},{"q":"Which hill did Megha & Afzal sneak off to at sunrise after Kasavu Night?","o":["Munnar","Ananganmala, Kothakurussi","Nelliyampathy","Ponmudi"],"a":1},{"q":"Where did they dash to rescue the splashed Sangeeth outfit?","o":["Kalyan Silks, Ottapalam","Lulu Mall, Kochi","Palakkad Fort","Trivandrum Central"],"a":0},{"q":"Which theatre hosted the midnight second show after Mehendi?","o":["Aries Plex","Priyadarshini Theatre","Kairali Theatre","Sree Padmanabha"],"a":1},{"q":"Which railway junction do they catch the Trivandrum express from?","o":["Shoranur Jn","Olavakkode Junction","Ernakulam Jn","Kollam Jn"],"a":1},{"q":"Which dam visit made one of them late on wedding week?","o":["Idukki Dam","Malampuzha Dam","Banasura Dam","Mullaperiyar Dam"],"a":1}]};
})(window.WeddingGame = window.WeddingGame || {});
