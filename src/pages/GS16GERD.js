import React from "react";
import TreatmentGuide, { GuideSection } from "./TreatmentGuide";

const quizData = [
  {
    question: "GERD is caused by:",
    options: [
      "Excess bile production",
      "Weak LES allowing acid reflux",
      "Colon inflammation",
      "Lack of digestive enzymes"
    ],
    answer: "Weak LES allowing acid reflux"
  },
  {
    question: "Classic symptom of GERD:",
    options: [
      "Right flank pain",
      "Heartburn",
      "Abdominal bloating",
      "Headache"
    ],
    answer: "Heartburn"
  },
  {
    question: "Reflux is worsened by:",
    options: [
      "Exercise",
      "Lying down after meals",
      "Drinking warm water",
      "Eating early"
    ],
    answer: "Lying down after meals"
  },
  {
    question: "Best diagnostic test for GERD complications:",
    options: [
      "X-ray abdomen",
      "Endoscopy",
      "Urine culture",
      "Colonoscopy"
    ],
    answer: "Endoscopy"
  },
  {
    question: "Barrett’s esophagus is:",
    options: [
      "Liver condition",
      "Precancerous esophageal change",
      "Colon inflammation",
      "Stomach ulcer"
    ],
    answer: "Precancerous esophageal change"
  },
  {
    question: "Which is not a GERD symptom?",
    options: [
      "Regurgitation",
      "Chest burning",
      "Lower back pain",
      "Sore throat"
    ],
    answer: "Lower back pain"
  },
  {
    question: "Proton pump inhibitors work by:",
    options: [
      "Blocking bile",
      "Neutralizing acid",
      "Reducing acid production",
      "Tightening LES"
    ],
    answer: "Reducing acid production"
  },
  {
    question: "Acid regurgitation into throat can cause:",
    options: [
      "Dry skin",
      "Hoarseness",
      "Weight gain",
      "Backache"
    ],
    answer: "Hoarseness"
  },
  {
    question: "One safe food for GERD:",
    options: [
      "Fried chicken",
      "Mint tea",
      "Boiled vegetables",
      "Citrus juice"
    ],
    answer: "Boiled vegetables"
  },
  {
    question: "Fundoplication is:",
    options: [
      "Gallbladder surgery",
      "Hiatus hernia repair",
      "Anti-reflux procedure",
      "Colon operation"
    ],
    answer: "Anti-reflux procedure"
  },
  {
    question: "Occasional GERD becomes a disease if:",
    options: [
      "Once a month",
      "Daily or weekly symptoms",
      "After spicy meals only",
      "When weight loss occurs"
    ],
    answer: "Daily or weekly symptoms"
  },
  {
    question: "Which can worsen GERD?",
    options: [
      "Caffeine",
      "Milk",
      "Carrots",
      "Banana"
    ],
    answer: "Caffeine"
  },
  {
    question: "Prokinetic drugs help by:",
    options: [
      "Lowering blood sugar",
      "Tightening LES and speeding gastric emptying",
      "Neutralizing acid",
      "Reducing fever"
    ],
    answer: "Tightening LES and speeding gastric emptying"
  },
  {
    question: "GERD is more common in:",
    options: [
      "Thin teenagers",
      "Obese adults",
      "Athletes",
      "Vegans"
    ],
    answer: "Obese adults"
  },
  {
    question: "Chronic untreated GERD may lead to:",
    options: [
      "Gallstones",
      "Esophageal cancer",
      "Diarrhea",
      "Migraine"
    ],
    answer: "Esophageal cancer"
  }
];

export default function GERD() {
  return (
    <TreatmentGuide title="GERD – Gastroesophageal Reflux Disease" questions={quizData}>
      <GuideSection title="Understanding GERD: A Backward Flow that Burns">
        <p>
          GERD occurs when acid and stomach contents flow backward into the esophagus, causing heartburn, regurgitation, and in chronic cases, damage to the esophageal lining.
        </p>
        <p>
          This backflow (reflux) may seem harmless at first—but when it becomes frequent or persistent, it needs medical attention.
        </p>
      </GuideSection>

      <GuideSection title="Why Does It Happen?">
        <p>
          GERD is primarily caused by dysfunction of the Lower Esophageal Sphincter (LES), the valve between the esophagus and the stomach.
        </p>
        <p>Other contributing factors include:</p>
        <ul>
          <li>Hiatal hernia</li>
          <li>Obesity</li>
          <li>Delayed gastric emptying</li>
          <li>Smoking and alcohol</li>
          <li>Pregnancy</li>
          <li>Medications (NSAIDs, antidepressants, calcium channel blockers)</li>
          <li>Diet: spicy foods, caffeine, chocolate, citrus, mint</li>
        </ul>
      </GuideSection>

      <GuideSection title="Classic Symptoms to Watch For">
        <div className="guide-table" role="region" aria-label="Classic Symptoms to Watch For" tabIndex={0}>
          <table>
            <thead>
              <tr><th>Symptom</th><th>Description</th></tr>
            </thead>
            <tbody>
              <tr><td>Heartburn</td><td>Burning sensation behind the chest, after meals or lying down</td></tr>
              <tr><td>Regurgitation</td><td>Bitter or sour fluid in throat or mouth</td></tr>
              <tr><td>Chest discomfort</td><td>Often mimics cardiac pain, related to meals</td></tr>
              <tr><td>Hoarseness</td><td>Especially in the morning</td></tr>
              <tr><td>Chronic cough</td><td>Dry, persistent, worse when lying down</td></tr>
              <tr><td>Sore throat / lump sensation</td><td>Due to acid irritation</td></tr>
              <tr><td>Bad breath & dental erosion</td><td>From long-term acid exposure</td></tr>
            </tbody>
          </table>
        </div>
      </GuideSection>

      <GuideSection title="Alarm Features That Need Urgent Evaluation">
        <ul>
          <li>Difficulty swallowing (dysphagia)</li>
          <li>Painful swallowing (odynophagia)</li>
          <li>Unexplained weight loss</li>
          <li>Vomiting blood or black stools</li>
          <li>Long-standing reflux (&gt;10 years)</li>
          <li>Anemia or fatigue</li>
        </ul>
      </GuideSection>

      <GuideSection title="Who Is at Risk?">
        <ul>
          <li>Obesity and central weight gain</li>
          <li>Smokers</li>
          <li>Pregnant women</li>
          <li>People with poor diet and sedentary lifestyle</li>
          <li>Chronic antacid users without evaluation</li>
        </ul>
      </GuideSection>

      <GuideSection title="How GERD Is Diagnosed">
        <ol>
          <li><strong>Clinical diagnosis:</strong> Based on symptoms and treatment response</li>
          <li><strong>Upper GI Endoscopy:</strong> Visualizes inflammation, ulcers, Barrett’s esophagus</li>
          <li><strong>24-hour pH monitoring:</strong> Assesses acid reflux severity</li>
          <li><strong>Esophageal manometry:</strong> Evaluates LES and muscle strength</li>
          <li><strong>Barium swallow:</strong> Detects structural issues like hernia or stricture</li>
        </ol>
      </GuideSection>

      <GuideSection title="Treatment Strategy: Relief, Repair, and Prevention">
        <ol>
          <li><strong>Lifestyle Changes</strong>
            <ul>
              <li>Elevate bed head 6–8 inches</li>
              <li>No lying down for 2–3 hours after meals</li>
              <li>Eat smaller, frequent meals</li>
              <li>Lose weight if overweight</li>
              <li>Avoid smoking, alcohol, tight clothing</li>
            </ul>
          </li>
          <li><strong>Dietary Adjustments</strong>
            <ul>
              <li>Avoid: citrus, tomatoes, caffeine, chocolate, mint, spicy food, carbonated drinks</li>
            </ul>
          </li>
          <li><strong>Medications</strong>
            <div className="guide-table" role="region" aria-label="Treatment Strategy: Relief, Repair, and Prevention" tabIndex={0}>
              <table>
                <thead>
                  <tr><th>Medication</th><th>Action</th></tr>
                </thead>
                <tbody>
                  <tr><td>Antacids</td><td>Quick symptom relief (e.g., Gelusil)</td></tr>
                  <tr><td>H2 blockers</td><td>Reduce acid production (e.g., ranitidine)</td></tr>
                  <tr><td>PPIs</td><td>Long-term suppression (e.g., omeprazole)</td></tr>
                  <tr><td>Prokinetics</td><td>Improve LES tone and motility (e.g., domperidone)</td></tr>
                </tbody>
              </table>
            </div>
          </li>
          <li><strong>Surgical Options</strong>
            <ul>
              <li><strong>Fundoplication:</strong> Strengthens LES by wrapping upper stomach</li>
              <li><strong>LINX device:</strong> Magnetic ring to prevent reflux</li>
              <li><strong>Indicated when:</strong> Symptoms are refractory, Barrett’s present, large hernia exists</li>
            </ul>
          </li>
        </ol>
      </GuideSection>

      <GuideSection title="Complications of Untreated GERD">
        <ul>
          <li>Esophagitis and ulcers</li>
          <li>Barrett’s esophagus (precancerous)</li>
          <li>Strictures (narrowing)</li>
          <li>Esophageal cancer</li>
          <li>Chronic laryngitis, asthma, dental damage</li>
        </ul>
      </GuideSection>

      <GuideSection title="GERD vs Other Conditions">
        <div className="guide-table" role="region" aria-label="GERD vs Other Conditions" tabIndex={0}>
          <table>
            <thead>
              <tr><th>Feature</th><th>GERD</th><th>Peptic Ulcer</th><th>Heart Attack</th></tr>
            </thead>
            <tbody>
              <tr><td>Onset</td><td>After meals</td><td>Empty stomach</td><td>Exertion</td></tr>
              <tr><td>Relieved by food</td><td>No</td><td>Yes</td><td>No</td></tr>
              <tr><td>Other signs</td><td>Regurgitation</td><td>No regurgitation</td><td>Radiation to jaw/arm, sweating</td></tr>
            </tbody>
          </table>
        </div>
      </GuideSection>

      <GuideSection title="Our Clinic’s GERD Management Protocol">
        <ul>
          <li>Personalized dietary & lifestyle counseling</li>
          <li>On-site endoscopy (OGD)</li>
          <li>Tailored PPI and prokinetic prescriptions</li>
          <li>Barrett’s and hernia evaluation for long-standing cases</li>
          <li>Specialist referral for non-responders</li>
          <li>Easy-to-understand multilingual GERD handouts</li>
        </ul>

        <p><strong>At Sukam, we manage GERD with expertise and empathy — from diagnosis to daily living guidance.</strong></p>
      </GuideSection>
    </TreatmentGuide>
  );
}
