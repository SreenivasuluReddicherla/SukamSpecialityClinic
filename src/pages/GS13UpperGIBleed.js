import React from "react";
import TreatmentGuide, { GuideSection } from "./TreatmentGuide";

const quizData = [
  {
    question: "Upper GI bleeding refers to bleeding from:",
    options: [
      "Colon and rectum",
      "Esophagus, stomach, duodenum",
      "Small intestine only",
      "Pancreas"
    ],
    answer: "Esophagus, stomach, duodenum"
  },
  {
    question: "Most common cause of upper GI bleed is:",
    options: [
      "Esophageal cancer",
      "Duodenal ulcer",
      "Colon cancer",
      "Hemorrhoids"
    ],
    answer: "Duodenal ulcer"
  },
  {
    question: "Black, tarry stool is called:",
    options: [
      "Hematemesis",
      "Hematochezia",
      "Melena",
      "Steatorrhea"
    ],
    answer: "Melena"
  },
  {
    question: "Which test is most useful to locate upper GI bleeding?",
    options: [
      "Colonoscopy",
      "Ultrasound",
      "Upper GI endoscopy",
      "X-ray"
    ],
    answer: "Upper GI endoscopy"
  },
  {
    question: "Coffee-ground vomiting suggests:",
    options: [
      "Recent bleeding",
      "Digested blood in the stomach",
      "Liver failure",
      "Pancreatic leakage"
    ],
    answer: "Digested blood in the stomach"
  },
  {
    question: "A tear at the gastroesophageal junction is called:",
    options: [
      "Barrett’s esophagus",
      "Mallory-Weiss tear",
      "Zenker’s diverticulum",
      "Achalasia"
    ],
    answer: "Mallory-Weiss tear"
  },
  {
    question: "Which of the following can cause painless upper GI bleeding?",
    options: [
      "Gastric ulcer",
      "Varices",
      "Appendicitis",
      "Crohn’s disease"
    ],
    answer: "Varices"
  },
  {
    question: "Which drug class can increase risk of GI bleeding?",
    options: [
      "Statins",
      "NSAIDs",
      "Antihistamines",
      "Antacids"
    ],
    answer: "NSAIDs"
  },
  {
    question: "Which infection is linked to peptic ulcers?",
    options: [
      "Hepatitis B",
      "H. pylori",
      "HPV",
      "E. coli"
    ],
    answer: "H. pylori"
  },
  {
    question: "Anemia with no visible bleeding may suggest:",
    options: [
      "Pancreatitis",
      "Occult GI bleed",
      "Hyperthyroidism",
      "Gallstones"
    ],
    answer: "Occult GI bleed"
  },
  {
    question: "Recurrent retching in alcoholism may cause:",
    options: [
      "Gallbladder stones",
      "Mallory-Weiss tear",
      "Jaundice",
      "Ulcerative colitis"
    ],
    answer: "Mallory-Weiss tear"
  },
  {
    question: "Varices are associated with which organ’s disease?",
    options: [
      "Kidney",
      "Lung",
      "Liver",
      "Pancreas"
    ],
    answer: "Liver"
  },
  {
    question: "Octreotide is used to treat bleeding from:",
    options: [
      "Ulcers",
      "Varices",
      "Cancers",
      "Gallbladder"
    ],
    answer: "Varices"
  },
  {
    question: "First step in active bleeding is:",
    options: [
      "Endoscopy",
      "CT scan",
      "IV fluids and stabilization",
      "Surgery"
    ],
    answer: "IV fluids and stabilization"
  },
  {
    question: "Which blood test is useful to assess severity?",
    options: [
      "ESR",
      "CBC",
      "Lipase",
      "PSA"
    ],
    answer: "CBC"
  },
  {
    question: "Brisk bleeding with shock and vomiting blood needs:",
    options: [
      "Home rest",
      "Oral rehydration",
      "Emergency hospital care",
      "Colonoscopy"
    ],
    answer: "Emergency hospital care"
  },
  {
    question: "Which drug reduces stomach acid?",
    options: [
      "NSAIDs",
      "Beta-blockers",
      "Proton pump inhibitors",
      "Diuretics"
    ],
    answer: "Proton pump inhibitors"
  },
  {
    question: "Which lifestyle habit worsens ulcers and GI bleeds?",
    options: [
      "Yoga",
      "Alcohol",
      "Walking",
      "Fruit intake"
    ],
    answer: "Alcohol"
  },
  {
    question: "Melena typically indicates bleeding from:",
    options: [
      "Lower rectum",
      "Small intestine",
      "Upper GI tract",
      "Colon"
    ],
    answer: "Upper GI tract"
  },
  {
    question: "A patient with cirrhosis and GI bleed is most likely to have:",
    options: [
      "Gallstones",
      "Constipation",
      "Esophageal varices",
      "Intestinal worms"
    ],
    answer: "Esophageal varices"
  }
];

export default function UpperGIBleed() {
  return (
    <TreatmentGuide title="Upper GI Bleed" questions={quizData}>
      <GuideSection title="Where Does the Bleeding Come From?">
        <p>
          Upper GI bleeding refers to any bleeding originating from the esophagus, stomach, or duodenum (first part of the small intestine), located above the ligament of Treitz.
        </p>
        <p>The bleeding may be:</p>
        <ul>
          <li><strong>Obvious (visible):</strong> Vomiting blood or passing black stools</li>
          <li><strong>Occult (hidden):</strong> Detected only by testing or through symptoms like fatigue or low hemoglobin</li>
        </ul>
      </GuideSection>

      <GuideSection title="Signs That Warrant Immediate Attention">
        <ul>
          <li>Vomiting fresh red blood (hematemesis)</li>
          <li>Black, tarry stools (melena)</li>
          <li>Coffee-ground like vomitus</li>
          <li>Sudden fatigue, dizziness, or fainting</li>
          <li>Pale skin, rapid heartbeat, low blood pressure</li>
        </ul>
        <p>Chronic bleeding may only show as anemia or breathlessness—never ignore subtle signs.</p>
      </GuideSection>

      <GuideSection title="What Causes the Bleeding?">
        <div className="guide-table" role="region" aria-label="What Causes the Bleeding?" tabIndex={0}>
          <table>
            <thead>
              <tr><th>Source</th><th>Examples</th></tr>
            </thead>
            <tbody>
              <tr><td>Peptic Ulcers</td><td>Most common; caused by H. pylori or acid-related damage</td></tr>
              <tr><td>Esophageal Varices</td><td>Due to liver cirrhosis and portal hypertension</td></tr>
              <tr><td>Gastritis/Erosive Esophagitis</td><td>Often from alcohol, NSAIDs, or infections</td></tr>
              <tr><td>Mallory-Weiss Tear</td><td>From violent vomiting or retching</td></tr>
              <tr><td>Tumors</td><td>Stomach or esophageal cancers</td></tr>
              <tr><td>Post-Surgical Bleeding</td><td>Following gastric surgery or endoscopy</td></tr>
            </tbody>
          </table>
        </div>
        <p><strong>Risk factors:</strong> NSAID overuse, alcohol, smoking</p>
      </GuideSection>

      <GuideSection title="How It Is Diagnosed">
        <ol>
          <li><strong>Clinical Examination:</strong> Check for signs of shock, anemia, or liver disease</li>
          <li><strong>Blood Tests:</strong> CBC, LFTs, RFTs, coagulation, blood group</li>
          <li><strong>Upper GI Endoscopy:</strong> Gold standard for diagnosis and treatment</li>
          <li><strong>CT Angiography:</strong> In cases where endoscopy fails to localize source</li>
        </ol>
      </GuideSection>

      <GuideSection title="What Happens During Endoscopy?">
        <ul>
          <li>A flexible tube with a camera is passed through the mouth</li>
          <li>Stomach and duodenum are visualized for ulcers or varices</li>
          <li>Bleeding is controlled using clips, cautery, or injections</li>
          <li>Biopsies are taken if tumors are suspected</li>
        </ul>
      </GuideSection>

      <GuideSection title="Treatment Strategy – Stopping the Bleed">
        <ul>
          <li>IV fluids and proton pump inhibitors (PPIs)</li>
          <li>Blood transfusions for severe anemia</li>
          <li>Endoscopic control using clips, cauterization, or adrenaline injection</li>
          <li>Surgery (&lt;5% cases) when endoscopy fails</li>
          <li>Antibiotics and beta-blockers for variceal bleeds</li>
          <li>Portal pressure reduction medications (e.g., octreotide)</li>
        </ul>
      </GuideSection>

      <GuideSection title="Special Focus: Esophageal Varices">
        <p>
          Dilated veins due to liver cirrhosis can rupture and cause severe bleeding. Urgent endoscopy with band ligation or sclerotherapy is life-saving. Long-term use of beta-blockers helps prevent rebleeding.
        </p>
      </GuideSection>

      <GuideSection title="Preventing Recurrence">
        <ul>
          <li>H. pylori eradication in peptic ulcers</li>
          <li>Long-term PPIs for NSAID users</li>
          <li>Regular endoscopic surveillance for cirrhotic patients</li>
          <li>Avoid alcohol, NSAIDs, and smoking</li>
          <li>Maintain liver health with diet and compliance</li>
        </ul>
      </GuideSection>

      <GuideSection title="Patient FAQs">
        <ul>
          <li><strong>Q:</strong> Can upper GI bleeding happen without pain?<br/><strong>A:</strong> Yes. Especially with varices or chronic ulcers.</li>
          <li><strong>Q:</strong> Will I need hospitalization?<br/><strong>A:</strong> Most likely — for stabilization, diagnosis, and monitoring.</li>
          <li><strong>Q:</strong> Is vomiting blood always serious?<br/><strong>A:</strong> Yes. Even one episode requires urgent care.</li>
        </ul>
      </GuideSection>

      <GuideSection title="How We Handle It at Sukam Speciality Clinic">
        <ul>
          <li>Emergency stabilization protocols</li>
          <li>24x7 upper GI endoscopy availability</li>
          <li>Onsite ICU and blood bank access</li>
          <li>Expert endoscopic and medical care</li>
          <li>Personalized aftercare to prevent recurrence</li>
        </ul>
        <p><strong>Your safety, stability, and recovery are our top priorities.</strong></p>
      </GuideSection>
    </TreatmentGuide>
  );
}
