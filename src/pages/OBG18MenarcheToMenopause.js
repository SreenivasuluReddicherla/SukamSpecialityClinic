import React from "react";
import TreatmentGuide, { GuideSection } from "./TreatmentGuide";

const quizData = [
  {
    question: "At what age range does menarche typically occur?",
    options: ["6–8 years", "9–15 years", "16–20 years", "18–25 years"],
    answer: "9–15 years"
  },
  {
    question: "Which hormone primarily surges during the first half of the menstrual cycle?",
    options: ["Progesterone", "Estrogen", "Testosterone", "Cortisol"],
    answer: "Estrogen"
  },
  {
    question: "Irregular cycles in teenage years are usually due to:",
    options: ["Thyroid cancer", "Fully established ovulation", "Immature hormonal axis", "Poor hygiene"],
    answer: "Immature hormonal axis"
  },
  {
    question: "Which is NOT a symptom of PCOD?",
    options: ["Acne", "Sudden weight loss", "Irregular periods", "Hirsutism (excess hair growth)"],
    answer: "Sudden weight loss"
  },
  {
    question: "The most fertile period in a woman’s life is usually:",
    options: ["10–20 years", "20–30 years", "30–40 years", "After 40"],
    answer: "20–30 years"
  },
  {
    question: "Basal body temperature rises after:",
    options: ["Menstruation", "Ovulation", "Estrogen drop", "Contraceptive use"],
    answer: "Ovulation"
  },
  {
    question: "Which of the following is a long-term contraceptive?",
    options: ["Emergency pill", "Male condom", "Copper IUD", "Cervical cap"],
    answer: "Copper IUD"
  },
  {
    question: "Which vitamin is recommended during preconception?",
    options: ["Vitamin A", "Vitamin C", "Folic acid", "Calcium"],
    answer: "Folic acid"
  },
  {
    question: "A common side effect of oral contraceptive pills is:",
    options: ["Increased height", "Breast tenderness", "Hearing loss", "Vision improvement"],
    answer: "Breast tenderness"
  },
  {
    question: "Which of the following is a natural method of contraception?",
    options: ["Vaginal ring", "Calendar method", "IUD", "Patch"],
    answer: "Calendar method"
  },
  {
    question: "The hormone responsible for ovulation is:",
    options: ["FSH", "LH", "Estrogen", "Cortisol"],
    answer: "LH"
  },
  {
    question: "Menstrual hygiene products include all except:",
    options: ["Tampons", "Menstrual cups", "Reusable pads", "Sterile gloves"],
    answer: "Sterile gloves"
  },
  {
    question: "PCOD is primarily associated with:",
    options: ["Hypothyroidism", "Estrogen deficiency", "Insulin resistance", "Low iron"],
    answer: "Insulin resistance"
  },
  {
    question: "Which symptom is common during PMS?",
    options: ["Hair loss", "Joint dislocation", "Mood swings", "Itching"],
    answer: "Mood swings"
  },
  {
    question: "Anovulatory cycles mean:",
    options: ["Periods without ovulation", "Periods with bleeding only once a year", "Periods during pregnancy", "No menstruation"],
    answer: "Periods without ovulation"
  },
  {
    question: "Which hormone is dominant in the second half of the cycle?",
    options: ["Estrogen", "Progesterone", "Testosterone", "Oxytocin"],
    answer: "Progesterone"
  },
  {
    question: "Which of these can worsen PCOS?",
    options: ["Healthy fats", "Excessive sugar", "Balanced exercise", "High fiber"],
    answer: "Excessive sugar"
  },
  {
    question: "The first menstrual cycle is called:",
    options: ["Ovulation", "Menopause", "Menarche", "Dysmenorrhea"],
    answer: "Menarche"
  },
  {
    question: "Cervical mucus during ovulation is usually:",
    options: ["Thick and dry", "Clear and stretchy", "Milky and clumpy", "None of the above"],
    answer: "Clear and stretchy"
  },
  {
    question: "Sukam Speciality Clinic offers which of the following?",
    options: ["Teen menstrual workshops", "Only surgical care", "Men-only counseling", "None of the above"],
    answer: "Teen menstrual workshops"
  }
];

export default function MenarcheToMenopause() {
  return (
    <TreatmentGuide title="Menarche to Menopausal Care" questions={quizData}>
      <GuideSection title="Introduction — Celebrating the Journey of Womanhood">
        <p>
          The journey from menarche to menopause is one of the most remarkable biological and emotional transformations
          a woman undergoes. Spanning nearly four decades of hormonal, physical, reproductive, emotional, and societal shifts,
          this path defines much more than just fertility. It is the rhythm of a woman’s body, echoing resilience, cycles, growth, and wisdom.
        </p>
        <p>
          At <strong>Sukam Speciality Clinic and Fertility Centre</strong>, we celebrate every phase—from the first period to the graceful arrival of menopause—
          with care, compassion, education, and clinical precision.
        </p>
      </GuideSection>

      <GuideSection title="Menarche — More Than Just the First Period">
        <ul>
          <li><strong>Typical age:</strong> 9–15 years</li>
          <li><strong>Signals:</strong> Hormonal surge, breast growth, body hair, mood shifts</li>
          <li><strong>Experience:</strong> Confusion, curiosity, cultural emotions</li>
        </ul>
        <p><strong>Sukam Support:</strong> Period education kits, hygiene guides, parent-teen workshops</p>
      </GuideSection>

      <GuideSection title="Navigating Adolescence — Hormones in High Gear">
        <ul>
          <li><strong>Challenges:</strong> Painful periods, social discomfort, hormonal acne</li>
          <li><strong>Teen PCOD Signs:</strong> Weight gain, facial hair, acne</li>
          <li><strong>Tools:</strong> Menstrual tracking apps, gyne consults, lifestyle kits</li>
        </ul>
      </GuideSection>

      <GuideSection title="Reproductive Bloom — 20s to 30s">
        <ul>
          <li><strong>Priorities:</strong> Fertility awareness, ovulation tracking</li>
          <li><strong>Concerns:</strong> PCOS, fibroids, endometriosis, PMDD</li>
          <li><strong>Our Role:</strong> Fertility workshops, wellness planning, conception guidance</li>
        </ul>
      </GuideSection>

      <GuideSection title="Contraception — Informed Choices, Confident Steps">
        <ul>
          <li><strong>Short-term:</strong> Condoms, pills</li>
          <li><strong>Long-term:</strong> IUDs, implants</li>
          <li><strong>Natural:</strong> Rhythm, mucus tracking</li>
        </ul>
        <p><strong>Sukam Offers:</strong> Life-stage contraceptive counseling, postpartum options, open Q&A lines</p>
      </GuideSection>

      <GuideSection title="Planning for Pregnancy — Creating the Right Soil">
        <ul>
          <li><strong>Tests:</strong> Thyroid, hemoglobin, sugar, rubella, hepatitis, varicella</li>
          <li><strong>Prepping:</strong> Folic acid, medication reviews, emotional readiness</li>
          <li><strong>Sukam Services:</strong> Preconception cleanse, fertility mapping, couple consults</li>
        </ul>
      </GuideSection>

      <GuideSection title="Pregnancy — When the Body Becomes a Universe">
        <ul>
          <li><strong>First Trimester:</strong> Fatigue, nausea, emotional swings</li>
          <li><strong>Second:</strong> Stability, appetite, glow</li>
          <li><strong>Third:</strong> Heaviness, pressure, nesting</li>
        </ul>
        <p><strong>We Offer:</strong> Trimester yoga, nutrition, emotional & clinical support</p>
      </GuideSection>

      <GuideSection title="The Fourth Trimester — Rediscovering the Self Post-Birth">
        <ul>
          <li><strong>Issues:</strong> Lochia, engorgement, sleep loss, identity shifts</li>
          <li><strong>Hormones:</strong> Estrogen drop, prolactin rise</li>
          <li><strong>Care:</strong> Lactation help, PPD screening, pelvic healing</li>
        </ul>
      </GuideSection>

      <GuideSection title="Perimenopause — When the Symphony Slows">
        <ul>
          <li><strong>Symptoms:</strong> Irregular cycles, hot flashes, anxiety</li>
          <li><strong>Checks:</strong> Thyroid, endometrial scan</li>
          <li><strong>Sukam Plan:</strong> Lifestyle reset, hormone balance, bone health</li>
        </ul>
      </GuideSection>

      <GuideSection title="Menopause — Closing One Chapter, Opening Another">
        <ul>
          <li><strong>Changes:</strong> Dryness, weight gain, skin thinning, urgency</li>
          <li><strong>Risks:</strong> Osteoporosis, heart disease</li>
          <li><strong>Support:</strong> HRT options, vaginal care, strength training, dietary help</li>
        </ul>

        <p><strong>From menarche to menopause, Sukam walks beside every woman — with empathy, expertise, and empowerment.</strong></p>
      </GuideSection>
    </TreatmentGuide>
  );
}
