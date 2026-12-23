// Composition and uses for each product, keyed by catalog slug.
// Sources: USK Pharma's product pages on uskpharma.in, or (for products without a page)
// the text printed on the product packaging. Strengths are omitted where neither source states them.
// Every `name` must exist in salts.js.
export const compositions = {
  "usonac-sp-tablet": {
    salts: [
      { name: "Aceclofenac", strength: "100 mg" },
      { name: "Paracetamol", strength: "325 mg" },
      { name: "Serratiopeptidase", strength: "15 mg" },
    ],
    uses: ["Muscle pain", "Joint pain", "Pain and swelling after surgery"],
  },
  "usonac-p-tablet": {
    salts: [
      { name: "Aceclofenac", strength: "100 mg" },
      { name: "Paracetamol", strength: "325 mg" },
    ],
    uses: ["Arthritis pain", "Muscle and back pain", "Toothache"],
  },
  "apius-syrup": {
    salts: [
      { name: "Cyproheptadine", strength: "2 mg / 5 ml" },
      { name: "Tricholine Citrate", strength: "275 mg / 5 ml" },
      { name: "Sorbitol", strength: "2 g / 5 ml" },
    ],
    uses: ["Loss of appetite"],
  },
  "rab-d-dsr-capsule": {
    salts: [
      { name: "Domperidone", strength: "30 mg" },
      { name: "Rabeprazole", strength: "20 mg" },
    ],
    uses: ["Acid reflux (GERD)", "Peptic ulcers"],
  },
  "utifer-sr-tablet": {
    salts: [{ name: "Nitrofurantoin", strength: "100 mg (sustained release)" }],
    uses: ["Urinary tract infections"],
  },
  "koffcet-d-cough-syrup": {
    salts: [
      { name: "Dextromethorphan", strength: "15 mg / 5 ml" },
      { name: "Phenylephrine", strength: "5 mg / 5 ml" },
      { name: "Chlorpheniramine Maleate", strength: "2 mg / 5 ml" },
    ],
    uses: ["Dry cough", "Runny or blocked nose", "Sneezing and watery eyes from colds, flu or allergies"],
    note: "Sugar-free",
  },
  "koffcet-a-syrup": {
    salts: [
      { name: "Ambroxol", strength: "15 mg" },
      { name: "Guaifenesin", strength: "50 mg" },
      { name: "Menthol", strength: "0.5 mg" },
      { name: "Terbutaline", strength: "1.25 mg" },
    ],
    uses: ["Cough with mucus"],
  },
  "rebwibe-20mg-tablet": {
    salts: [{ name: "Rabeprazole", strength: "20 mg" }],
    uses: ["Acid reflux (GERD)", "Peptic ulcers", "Zollinger-Ellison syndrome"],
  },
  "usokast-l-tablet": {
    salts: [
      { name: "Levocetirizine", strength: "5 mg" },
      { name: "Montelukast", strength: "10 mg" },
    ],
    uses: ["Sneezing and runny nose from allergies", "Hay fever", "Allergic skin conditions"],
  },
  "usokast-l-kid-tablet": {
    salts: [
      { name: "Levocetirizine", strength: "2.5 mg" },
      { name: "Montelukast", strength: "4 mg" },
    ],
    uses: ["Sneezing and runny nose from allergies", "Hay fever", "Allergic skin conditions"],
    note: "Dispersible tablet for children",
  },
  "ursowibe-300-tablet": {
    salts: [{ name: "Ursodeoxycholic Acid", strength: "300 mg" }],
    uses: ["Gallbladder stones", "Primary biliary cirrhosis (a liver condition)"],
  },
  "rabwibe-o-tablet": {
    salts: [{ name: "Ondansetron" }, { name: "Rabeprazole" }],
    uses: ["Nausea and vomiting", "Acid reflux (GERD)", "Peptic ulcers"],
  },
  "rabwibe-l-capsule": {
    salts: [
      { name: "Rabeprazole", strength: "20 mg" },
      { name: "Levosulpiride", strength: "75 mg (sustained release)" },
    ],
    uses: ["Acid reflux (GERD)", "Intestinal ulcers", "Irritable bowel syndrome"],
  },
  "usogel-a-suspension": {
    salts: [
      { name: "Magaldrate", strength: "540 mg" },
      { name: "Simethicone", strength: "50 mg" },
      { name: "Oxetacaine", strength: "10 mg" },
    ],
    uses: ["Acidity", "Heartburn", "Stomach ulcer pain"],
  },
  "mesawibe-sachet": {
    salts: [{ name: "Mesalazine", strength: "2 g" }],
    uses: ["Ulcerative colitis", "Crohn's disease"],
  },
  "rasica-oz-suspension": {
    salts: [
      { name: "Racecadotril", strength: "15 mg" },
      { name: "Ofloxacin", strength: "50 mg" },
    ],
    uses: ["Diarrhoea caused by bacterial infection"],
  },
  "rasica-oz-tablet": {
    salts: [
      { name: "Ofloxacin", strength: "200 mg" },
      { name: "Ornidazole", strength: "500 mg" },
    ],
    uses: ["Bacterial and parasitic infections"],
  },
  "rasica-oz-dry-syrup": {
    salts: [
      { name: "Ofloxacin", strength: "50 mg" },
      { name: "Ornidazole", strength: "125 mg" },
      { name: "Racecadotril", strength: "15 mg" },
    ],
    uses: ["Diarrhoea", "Dysentery"],
  },
  "l-nine-tablet": {
    salts: [
      { name: "L-Methylfolate", strength: "1 mg" },
      { name: "Methylcobalamin", strength: "1500 mcg" },
      { name: "Pyridoxal-5-Phosphate", strength: "500 mcg" },
    ],
    uses: ["Vitamin B deficiency"],
  },
  "mefina-plus-suspension": {
    salts: [{ name: "Mefenamic Acid" }, { name: "Paracetamol" }],
    uses: ["Pain relief", "Fever"],
  },
  "usospas-mf-tablet": {
    salts: [
      { name: "Drotaverine", strength: "80 mg" },
      { name: "Mefenamic Acid", strength: "250 mg" },
    ],
    uses: ["Abdominal pain and cramps"],
  },
  "ucef-o-tablet": {
    salts: [
      { name: "Cefixime", strength: "200 mg" },
      { name: "Ofloxacin", strength: "200 mg" },
    ],
    uses: ["Bacterial infections"],
  },
  "usoclav-lb-625-tablet": {
    salts: [
      { name: "Amoxicillin", strength: "500 mg" },
      { name: "Potassium Clavulanate", strength: "125 mg" },
      { name: "Lactobacillus Acidophilus", strength: "60 million spores" },
    ],
    uses: ["Sinus, ear and chest infections", "Pneumonia and bronchitis", "Urinary tract infections"],
  },
  "la-la-capsule": {
    salts: [{ name: "Linoleic Acid" }, { name: "Linolenic Acid" }, { name: "Vitamin E" }],
    uses: ["Nutritional supplement (essential fatty acids)"],
    note: "Softgel capsule",
  },
  "la-la-drops": {
    salts: [{ name: "Linoleic Acid" }, { name: "Linolenic Acid" }],
    uses: ["Nutritional supplement (essential fatty acids)"],
  },
  "fertiva-f-tablet": {
    salts: [{ name: "Amino Acids" }, { name: "Vitamins" }, { name: "Minerals" }, { name: "Antioxidants" }],
    uses: ["Nutritional supplement"],
  },
  "fertiva-m-tablet": {
    salts: [
      { name: "L-Carnitine" },
      { name: "Coenzyme Q10" },
      { name: "Zinc" },
      { name: "Lycopene" },
      { name: "Astaxanthin" },
    ],
    uses: ["Nutritional supplement (antioxidants)"],
  },
  "usovit-tablet": {
    salts: [{ name: "Lycopene" }, { name: "Multivitamins" }, { name: "Multiminerals" }, { name: "Antioxidants" }],
    uses: ["Nutritional supplement (vitamins, minerals and antioxidants)"],
  },
};
