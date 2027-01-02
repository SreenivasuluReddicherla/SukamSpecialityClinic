import React from "react";
import TreatmentGuide, { GuideSection } from "./TreatmentGuide";

const quizData = [
  {
    question: "What causes varicose veins?",
    options: ["Artery blockage", "Weak vein valves", "Thick blood", "High sugar levels"],
    answer: "Weak vein valves"
  },
  {
    question: "Common site for varicose veins is:",
    options: ["Hands", "Neck", "Legs", "Abdomen"],
    answer: "Legs"
  },
  {
    question: "Which is the gold standard test for diagnosis?",
    options: ["X-ray", "CT scan", "Doppler ultrasound", "Blood test"],
    answer: "Doppler ultrasound"
  },
  {
    question: "A serious complication of varicose veins is:",
    options: ["Migraine", "Ulcer formation", "Diabetes", "Appendicitis"],
    answer: "Ulcer formation"
  },
  {
    question: "Compression stockings work by:",
    options: ["Blocking the vein", "Enhancing blood flow", "Causing skin tightening", "Reducing nerve sensitivity"],
    answer: "Enhancing blood flow"
  },
  {
    question: "Which condition may mimic varicose veins?",
    options: ["Cellulitis", "DVT", "Eczema", "Fungal infection"],
    answer: "DVT"
  },
  {
    question: "Pregnancy increases varicose vein risk due to:",
    options: ["Low calcium", "Hormonal changes", "High blood sugar", "Anemia"],
    answer: "Hormonal changes"
  },
  {
    question: "Which of these is a minimally invasive option?",
    options: ["Ligation", "Stripping", "EVLT", "Open surgery"],
    answer: "EVLT"
  },
  {
    question: "Leg elevation helps by:",
    options: ["Improving arterial flow", "Increasing cholesterol", "Reducing venous pressure", "Raising blood pressure"],
    answer: "Reducing venous pressure"
  },
  {
    question: "Bulging blue/purple veins are called:",
    options: ["Capillaries", "Arteries", "Varicose veins", "Lymph nodes"],
    answer: "Varicose veins"
  },
  {
    question: "Which exercise is best for vein health?",
    options: ["Weight lifting", "Running uphill", "Walking", "High jumping"],
    answer: "Walking"
  },
  {
    question: "Which lifestyle habit worsens varicose veins?",
    options: ["Walking", "Standing for long hours", "Yoga", "Cycling"],
    answer: "Standing for long hours"
  },
  {
    question: "Venous ulcers are usually seen on:",
    options: ["Abdomen", "Shin area", "Ankle and lower leg", "Heel"],
    answer: "Ankle and lower leg"
  },
  {
    question: "The main role of veins is to:",
    options: ["Pump blood", "Carry oxygen", "Carry blood to the heart", "Regulate blood pressure"],
    answer: "Carry blood to the heart"
  },
  {
    question: "Which vitamin is especially good for vein health?",
    options: ["Vitamin C", "Vitamin D", "Vitamin B12", "Vitamin A"],
    answer: "Vitamin C"
  },
  {
    question: "Which treatment uses sound or heat waves?",
    options: ["Phlebectomy", "Sclerotherapy", "Radiofrequency ablation", "Bloodletting"],
    answer: "Radiofrequency ablation"
  },
  {
    question: "Varicose veins usually worsen with:",
    options: ["Rest", "Cold temperatures", "Obesity", "High altitude"],
    answer: "Obesity"
  },
  {
    question: "Tight clothes affect veins by:",
    options: ["Increasing heart rate", "Reducing vein elasticity", "Blocking blood return", "Enhancing muscle mass"],
    answer: "Blocking blood return"
  },
  {
    question: "When should a patient with varicose veins see a doctor urgently?",
    options: ["For cosmetic opinion", "If there's itching", "If there's sudden swelling or pain", "After walking"],
    answer: "If there's sudden swelling or pain"
  },
  {
    question: "The medical term for blood clots in superficial veins is:",
    options: ["Cellulitis", "Thrombophlebitis", "Erythema", "Hyperpigmentation"],
    answer: "Thrombophlebitis"
  }
];

export default function VaricoseVeins() {
  return (
    <TreatmentGuide title="Varicose Veins" questions={quizData}>
      <GuideSection title="Introduction">
        <p>
          Varicose veins are enlarged, twisted, and swollen veins, commonly seen in the legs and feet. They result from weakened vein walls and faulty valves that allow blood to pool instead of flowing upward toward the heart.
          While often dismissed as a cosmetic concern, varicose veins can cause discomfort, leg heaviness, and lead to ulcers, bleeding, or deep vein thrombosis (DVT) if left untreated.
        </p>
      </GuideSection>

      <GuideSection title="Why Do Varicose Veins Occur?">
        <p>
          Healthy leg veins have one-way valves that keep blood moving upward. When these valves become weak or damaged, blood flows backward and collects in the vein—causing it to stretch and bulge.
        </p>

        <h3>Common Causes</h3>
        <ul>
          <li>Heredity (family history)</li>
          <li>Prolonged standing or sitting</li>
          <li>Obesity</li>
          <li>Pregnancy</li>
          <li>Hormonal changes</li>
          <li>Age over 40</li>
          <li>Chronic constipation (straining)</li>
        </ul>
      </GuideSection>

      <GuideSection title="Symptoms of Varicose Veins">
        <div className="guide-table" role="region" aria-label="Symptoms of Varicose Veins" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th>Common Symptoms</th>
                <th>Serious Indicators</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Aching or heavy legs</td>
                <td>Skin discoloration near ankle</td>
              </tr>
              <tr>
                <td>Visible, bulging blue or purple veins</td>
                <td>Leg ulcers</td>
              </tr>
              <tr>
                <td>Burning, throbbing, or cramping</td>
                <td>Spontaneous bleeding from veins</td>
              </tr>
              <tr>
                <td>Itching over the veins</td>
                <td>Swelling with redness (possible DVT)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </GuideSection>

      <GuideSection title="Diagnosis">
        <ul>
          <li><strong>Clinical Examination:</strong> Visual inspection while standing.</li>
          <li><strong>Venous Doppler Ultrasound:</strong> Gold standard for assessing valve function and vein blockage.</li>
          <li><strong>Venous Reflux Study:</strong> Measures backward flow in veins.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Treatment Options">
        <ol>
          <li>
            <strong>Conservative Management</strong>
            <ul>
              <li>Compression stockings: Improves circulation and reduces symptoms.</li>
              <li>Leg elevation: Reduces pressure and swelling.</li>
              <li>Weight loss: Relieves pressure on leg veins.</li>
              <li>Exercise (walking, calf raises): Boosts venous return.</li>
            </ul>
          </li>
          <li>
            <strong>Minimally Invasive Procedures</strong>
            <ul>
              <li>Sclerotherapy: Injection of a solution to close small veins.</li>
              <li>Endovenous Laser Treatment (EVLT): Uses laser to seal larger veins.</li>
              <li>Radiofrequency Ablation (RFA): Heat seals the vein via a catheter.</li>
              <li>Foam sclerotherapy: Used for larger varicose veins.</li>
            </ul>
          </li>
          <li>
            <strong>Surgical Treatment</strong>
            <ul>
              <li>Ligation and stripping: Tying off and removing damaged veins.</li>
              <li>Phlebectomy: Removal of superficial veins through tiny skin incisions.</li>
            </ul>
          </li>
        </ol>
      </GuideSection>

      <GuideSection title="Self-Care and Daily Tips">
        <ul>
          <li>Avoid standing for long periods.</li>
          <li>Do not cross your legs while sitting.</li>
          <li>Keep legs elevated when resting.</li>
          <li>Avoid tight clothing around thighs.</li>
          <li>Stay physically active.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Complications (if untreated)">
        <ul>
          <li>Chronic venous insufficiency</li>
          <li>Skin pigmentation or eczema</li>
          <li>Venous ulcers (non-healing sores)</li>
          <li>Bleeding varicosities</li>
          <li>Superficial thrombophlebitis</li>
          <li>Deep vein thrombosis (DVT)</li>
        </ul>
      </GuideSection>

      <GuideSection title="Prevention Tips">
        <ul>
          <li>Maintain healthy body weight.</li>
          <li>Walk regularly.</li>
          <li>Wear compression stockings during travel or long hours of standing.</li>
          <li>Avoid high heels for extended periods.</li>
          <li>Stay hydrated and prevent constipation.</li>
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
                <td>Only old people get varicose veins.</td>
                <td>It can affect young adults, especially with genetic risk or pregnancy.</td>
              </tr>
              <tr>
                <td>It's only a cosmetic issue.</td>
                <td>Untreated cases may lead to ulcers, pain, and clots.</td>
              </tr>
              <tr>
                <td>Surgery is the only treatment.</td>
                <td>Many minimally invasive options exist now.</td>
              </tr>
              <tr>
                <td>Exercise worsens varicose veins.</td>
                <td>Moderate exercise actually helps circulation.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </GuideSection>
    </TreatmentGuide>
  );
}
