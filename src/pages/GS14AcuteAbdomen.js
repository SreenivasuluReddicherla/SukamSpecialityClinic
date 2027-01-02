import React from "react";
import TreatmentGuide, { GuideSection } from "./TreatmentGuide";

const quizData = [
  {
    question: "What is \"acute abdomen\"?",
    options: [
      "Long-term bloating",
      "Minor stomach upset",
      "Sudden, severe abdominal pain requiring urgent care",
      "Pain from overeating"
    ],
    answer: "Sudden, severe abdominal pain requiring urgent care"
  },
  {
    question: "Which condition is a common cause of acute abdomen?",
    options: ["Constipation", "Appendicitis", "Sore throat", "Migraine"],
    answer: "Appendicitis"
  },
  {
    question: "True or False: Pain from acute abdomen usually improves with sleep.",
    options: ["True", "False"],
    answer: "False"
  },
  {
    question: "What scan is often used to diagnose causes of acute abdomen?",
    options: ["MRI of brain", "Chest X-ray", "CT scan of abdomen", "ECG"],
    answer: "CT scan of abdomen"
  },
  {
    question: "If a person with acute abdomen feels dizzy or faints, it may suggest:",
    options: ["They’re just tired", "They need to lie down", "They are in shock", "They are overreacting"],
    answer: "They are in shock"
  }
];

export default function AcuteAbdomen() {
  return (
    <TreatmentGuide title="Acute Abdomen" questions={quizData}>
      <GuideSection title="Introduction">
        <p>
          Acute abdomen refers to a group of urgent conditions causing severe abdominal pain. It often requires immediate diagnosis and sometimes emergency surgery.
        </p>
      </GuideSection>

      <GuideSection title="Common Causes">
        <ul>
          <li>Appendicitis</li>
          <li>Perforated ulcer</li>
          <li>Gallbladder attack (cholecystitis)</li>
          <li>Pancreatitis</li>
          <li>Ectopic pregnancy</li>
          <li>Intestinal obstruction</li>
          <li>Internal bleeding or trauma</li>
        </ul>
      </GuideSection>

      <GuideSection title="Warning Signs">
        <ul>
          <li>Sudden, severe abdominal pain</li>
          <li>Vomiting, fever, or bloating</li>
          <li>Dizziness or fainting</li>
        </ul>
      </GuideSection>

      <GuideSection title="How We Help">
        <ul>
          <li>Emergency evaluation and scans</li>
          <li>Blood and urine tests</li>
          <li>Surgery if critical (e.g., appendicitis)</li>
        </ul>
      </GuideSection>

      <GuideSection title="Self-Care Tips">
        <ul>
          <li>Do not eat or drink if severe pain occurs</li>
          <li>Get prompt medical attention</li>
          <li>Track symptoms for your doctor</li>
        </ul>
      </GuideSection>

      <GuideSection title="Myth-Busting">
        <ul>
          <li><strong>Myth:</strong> "It’s just gas, it’ll pass." <br /><strong>Truth:</strong> It might be serious and get worse quickly.</li>
          <li><strong>Myth:</strong> "Painkillers are enough." <br /><strong>Truth:</strong> They can delay diagnosis if surgery is needed.</li>
        </ul>
      </GuideSection>
    </TreatmentGuide>
  );
}
