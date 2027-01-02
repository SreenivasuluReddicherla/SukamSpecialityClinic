import React from "react";
import TreatmentGuide, { GuideSection } from "./TreatmentGuide";

const quizData = [
  {
    question: "Gallstones are most commonly made of:",
    options: ["Uric acid", "Cholesterol", "Calcium", "Protein"],
    answer: "Cholesterol"
  },
  {
    question: "Gallstones form in the:",
    options: ["Liver", "Stomach", "Gallbladder", "Kidney"],
    answer: "Gallbladder"
  },
  {
    question: "The classic pain of gallstones is located:",
    options: ["Lower abdomen", "Right upper abdomen", "Left chest", "Back of thigh"],
    answer: "Right upper abdomen"
  },
  {
    question: "Which condition is a complication of gallstones?",
    options: ["Asthma", "Pancreatitis", "Stroke", "Migraine"],
    answer: "Pancreatitis"
  },
  {
    question: "Investigation of choice:",
    options: ["X-ray", "ECG", "Ultrasound abdomen", "MRI brain"],
    answer: "Ultrasound abdomen"
  },
  {
    question: "Gallbladder inflammation is called:",
    options: ["Gastritis", "Hepatitis", "Cholecystitis", "Nephritis"],
    answer: "Cholecystitis"
  },
  {
    question: "Gallstones in bile duct is called:",
    options: ["Nephrolithiasis", "Choledocholithiasis", "Appendicitis", "Colitis"],
    answer: "Choledocholithiasis"
  },
  {
    question: "A common trigger for symptoms:",
    options: ["Rice", "Fatty meals", "Fruit juice", "Milk"],
    answer: "Fatty meals"
  },
  {
    question: "Gallstones are more common in:",
    options: ["Thin men", "Young girls", "Middle-aged women", "Children"],
    answer: "Middle-aged women"
  },
  {
    question: "ERCP is done to:",
    options: ["View kidney stones", "Remove bile duct stones", "Check lungs", "Fix bones"],
    answer: "Remove bile duct stones"
  },
  {
    question: "Which is not a typical symptom?",
    options: ["Vomiting", "Jaundice", "Cough", "Abdominal pain"],
    answer: "Cough"
  },
  {
    question: "Best treatment for symptomatic stones:",
    options: ["Antibiotics", "Laparoscopic cholecystectomy", "Diet only", "Wait and watch"],
    answer: "Laparoscopic cholecystectomy"
  },
  {
    question: "Gallbladder is:",
    options: ["Essential for life", "Can be removed safely", "Produces hormones", "Stores glucose"],
    answer: "Can be removed safely"
  },
  {
    question: "Which lab test is elevated in blocked bile duct?",
    options: ["TSH", "Lipase", "Bilirubin", "Hemoglobin"],
    answer: "Bilirubin"
  },
  {
    question: "Which is not a risk factor?",
    options: ["Obesity", "Oral contraceptives", "Regular exercise", "Diabetes"],
    answer: "Regular exercise"
  },
  {
    question: "Pigment stones are made of:",
    options: ["Bilirubin", "Sugar", "Enzymes", "Salt"],
    answer: "Bilirubin"
  },
  {
    question: "In severe pain with fever, suspect:",
    options: ["Cholecystitis", "Ulcer", "IBS", "Appendicitis"],
    answer: "Cholecystitis"
  },
  {
    question: "Gallstone pancreatitis can be:",
    options: ["Mild", "Severe", "Life-threatening", "All of the above"],
    answer: "All of the above"
  },
  {
    question: "After gallbladder removal:",
    options: ["Person cannot digest fats", "Life is normal", "Digestion stops", "Food has to be liquid forever"],
    answer: "Life is normal"
  },
  {
    question: "Which is not needed for diagnosis?",
    options: ["USG", "LFT", "CT in some cases", "Urine pregnancy test"],
    answer: "Urine pregnancy test"
  }
];

export default function GallStoneDisease() {
  return (
    <TreatmentGuide title="Gall Stone Disease" questions={quizData}>
      <GuideSection title="A Common but Misunderstood Problem">
        <p>
          Gallstone disease affects millions — yet many suffer in silence or ignore early signs. These hardened deposits formed inside the gallbladder may remain silent or trigger pain, inflammation, jaundice, or even life-threatening pancreatitis. They're not just a digestive inconvenience — they can become emergencies.
        </p>
      </GuideSection>

      <GuideSection title="How Do Gallstones Form?">
        <p>
          The gallbladder stores bile, a digestive fluid made by the liver. When bile components — cholesterol, bile salts, and pigments — become imbalanced, solid crystals form and clump into stones.
        </p>
        <ul>
          <li>🟡 <strong>Cholesterol Stones</strong> – Most common, yellow-green</li>
          <li>⚫ <strong>Pigment Stones</strong> – Black/brown, formed from excess bilirubin</li>
          <li>🌀 <strong>Mixed Stones</strong> – Combination of cholesterol and pigment</li>
        </ul>
      </GuideSection>

      <GuideSection title="Who’s at Risk?">
        <p>Classic memory aid: <strong>5 F’s – Fat, Forty, Female, Fertile, Fair-skinned</strong></p>
        <ul>
          <li>Women (especially pregnancy or post-pregnancy)</li>
          <li>Age above 40 years</li>
          <li>Obesity or rapid weight loss</li>
          <li>Sedentary lifestyle</li>
          <li>Diabetes or insulin resistance</li>
          <li>High-fat, low-fiber diet</li>
          <li>Family history of gallstones</li>
          <li>Oral contraceptive or estrogen therapy</li>
        </ul>
      </GuideSection>

      <GuideSection title="How It Strikes: Signs You Can’t Ignore">
        <ul>
          <li>Sudden pain in the upper right abdomen (often post-meal)</li>
          <li>Pain radiating to right shoulder blade or back</li>
          <li>Nausea, vomiting, bloating</li>
          <li>Fever with chills (if infection)</li>
          <li>Yellow eyes or dark urine (if bile duct involved)</li>
        </ul>
        <p>
          A classic "gallbladder attack" lasts 30 minutes to several hours — don’t wait it out if it recurs.
        </p>
      </GuideSection>

      <GuideSection title="When It Gets Serious">
        <div className="guide-table" role="region" aria-label="When It Gets Serious" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th>Complication</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Cholecystitis</strong></td>
                <td>Gallbladder inflammation with fever, tenderness</td>
              </tr>
              <tr>
                <td><strong>Choledocholithiasis</strong></td>
                <td>Stone in bile duct — causes jaundice, needs urgent ERCP</td>
              </tr>
              <tr>
                <td><strong>Pancreatitis</strong></td>
                <td>Blocked pancreatic duct — medical emergency</td>
              </tr>
              <tr>
                <td><strong>Empyema</strong></td>
                <td>Pus in gallbladder — needs emergency surgery</td>
              </tr>
              <tr>
                <td><strong>Gallbladder perforation</strong></td>
                <td>Rupture — rare but life-threatening</td>
              </tr>
            </tbody>
          </table>
        </div>
      </GuideSection>

      <GuideSection title="How It’s Diagnosed">
        <ul>
          <li>Abdominal ultrasound – first and most accurate test</li>
          <li>Liver function tests – check bilirubin, ALP, AST/ALT</li>
          <li>MRCP – if bile duct involvement is suspected</li>
          <li>CT scan – if complications suspected</li>
          <li>ERCP – for bile duct stone removal and stenting</li>
        </ul>
      </GuideSection>

      <GuideSection title="How Is It Treated?">
        <h3>Asymptomatic Stones</h3>
        <ul>
          <li>No surgery needed in most cases</li>
          <li>Monitoring if patient is high-risk or symptomatic in future</li>
        </ul>

        <h3>Symptomatic Gallstones</h3>
        <ul>
          <li><strong>Laparoscopic cholecystectomy</strong> – 30–60 minute keyhole surgery</li>
          <li>Open surgery – reserved for severe or complicated cases</li>
        </ul>

        <h3>Bile Duct Stones</h3>
        <ul>
          <li><strong>ERCP</strong> – For removal before or after gallbladder surgery</li>
        </ul>
      </GuideSection>

      <GuideSection title="What We Offer at Sukam Specialty Clinic">
        <ul>
          <li>Bedside ultrasound + LFT for all suspected gallstone cases</li>
          <li>Symptom classification – silent vs active disease</li>
          <li>Pre-op optimization: sugar control, infection screen, anesthesia clearance</li>
          <li>Rapid referral for <strong>laparoscopic day-care surgery</strong></li>
          <li>Post-op dietary and lifestyle counseling</li>
        </ul>
      </GuideSection>

      <GuideSection title="Life After Gallbladder Removal">
        <ul>
          <li>Most people live normally without a gallbladder</li>
          <li>Bile flows directly from liver to intestine</li>
          <li>Mild bloating or loose stools may occur initially</li>
          <li>Advised: avoid binge eating oily/spicy foods long-term</li>
        </ul>
      </GuideSection>

      <GuideSection title="Myths vs. Facts">
        <div className="guide-table" role="region" aria-label="Myths vs. Facts" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th>Myth</th>
                <th>Fact</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Home remedies dissolve gallstones</td>
                <td>Only very tiny cholesterol stones may dissolve — surgery is definitive</td>
              </tr>
              <tr>
                <td>Surgery is risky and leaves scars</td>
                <td>Laparoscopic surgery is minimally invasive and safe</td>
              </tr>
              <tr>
                <td>Gallstones can be flushed by diet</td>
                <td>No scientific evidence supports this claim</td>
              </tr>
              <tr>
                <td>Stones come back after removal</td>
                <td>No — gallbladder is removed, so recurrence is not possible</td>
              </tr>
              <tr>
                <td>Wait until the pain is unbearable</td>
                <td>Delaying can cause complications — early surgery is safer</td>
              </tr>
            </tbody>
          </table>
        </div>
      </GuideSection>
    </TreatmentGuide>
  );
}
