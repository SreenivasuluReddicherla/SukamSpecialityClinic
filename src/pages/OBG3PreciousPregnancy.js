import React from "react";
import TreatmentGuide, { GuideSection } from "./TreatmentGuide";

const quizData = [
  {
    question: "What is the first scan in a precious pregnancy?",
    options: ["NT scan", "Viability scan", "Anomaly scan", "Growth scan"],
    answer: "Viability scan"
  },
  {
    question: "Which hormone supports early pregnancy?",
    options: ["Progesterone", "Estrogen", "Testosterone", "Oxytocin"],
    answer: "Progesterone"
  },
  {
    question: "Aspirin in pregnancy is given to:",
    options: [
      "Reduce pain",
      "Prevent clots and improve placenta",
      "Cure nausea",
      "Reduce weight"
    ],
    answer: "Prevent clots and improve placenta"
  },
  {
    question: "Cervical length is assessed to:",
    options: [
      "Predict gender",
      "Predict early labor",
      "Detect infection",
      "Measure uterus"
    ],
    answer: "Predict early labor"
  },
  {
    question: "GTT is used for:",
    options: ["Kidney health", "BP", "Diabetes screening", "Infection"],
    answer: "Diabetes screening"
  },
  {
    question: "When is fetal anomaly scan usually done?",
    options: ["10 weeks", "18–20 weeks", "24 weeks", "28 weeks"],
    answer: "18–20 weeks"
  },
  {
    question: "In IVF pregnancies, hormonal support continues till:",
    options: ["6 weeks", "8 weeks", "12–14 weeks", "40 weeks"],
    answer: "12–14 weeks"
  },
  {
    question: "What is a rainbow baby?",
    options: [
      "IVF baby",
      "Baby born after previous loss",
      "Premature baby",
      "High birth weight baby"
    ],
    answer: "Baby born after previous loss"
  },
  {
    question: "What is common in precious pregnancy emotions?",
    options: ["Indifference", "Joy only", "Joy + anxiety", "Hyperactivity"],
    answer: "Joy + anxiety"
  },
  {
    question: "Is vaginal delivery possible in precious pregnancy?",
    options: ["No", "Yes", "Only twins", "Only after 40 weeks"],
    answer: "Yes"
  }
];

export default function PreciousPregnancy() {
  return (
    <TreatmentGuide title="Precious Pregnancy" questions={quizData}>
      <GuideSection title="What Is a Precious Pregnancy?">
        <p>
          A precious pregnancy is one that holds special emotional and medical value — typically following a long journey of hope, heartbreak, and healing. This may include:
        </p>
        <ul>
          <li>Conception after fertility treatment (IVF, ICSI, IUI)</li>
          <li>Pregnancy after multiple miscarriages or losses</li>
          <li>Pregnancy following stillbirth or neonatal loss</li>
          <li>Older maternal age (35+)</li>
          <li>Pregnancy after long-standing infertility or uterine surgery</li>
        </ul>
        <p>
          These pregnancies require closer medical supervision and emotional support to ensure the well-being of both mother and baby.
        </p>
      </GuideSection>

      <GuideSection title="Medical Background & Risk Factors">
        <ul>
          <li><strong>Fertility Treatments:</strong> IVF, ICSI, IUI, donor gametes, frozen embryo transfers, low ovarian reserve</li>
          <li><strong>Maternal Conditions:</strong> Recurrent losses, thyroid dysfunction, APLA syndrome, fibroids, autoimmune issues</li>
          <li><strong>Emotional Circumstances:</strong> Anxiety, emotional/financial exhaustion, social pressure</li>
        </ul>
        <p>These cases need both medical expertise and emotional care — a combination we provide at Sukam.</p>
      </GuideSection>

      <GuideSection title="First Steps in Precious Pregnancy Care">
        <ul>
          <li>Viability scan at 6–8 weeks to confirm heartbeat</li>
          <li>Continued hormonal support (progesterone, hCG)</li>
          <li>Bloodwork: beta-hCG trends, progesterone, thyroid, clotting, sugar</li>
          <li>Begin early emotional support and counseling</li>
        </ul>
        <p>More frequent checkups — weekly or biweekly — are common in the first trimester, especially after previous losses.</p>
      </GuideSection>

      <GuideSection title="Emotional Wellbeing in Precious Pregnancy">
        <p>
          Thoughts like “I’m afraid to hope” or “I still cry for the baby I lost” are common. We support emotional safety with:
        </p>
        <ul>
          <li>Private, unrushed consultations</li>
          <li>Partner counseling & validation</li>
          <li>Guided journaling, mindfulness support</li>
          <li>Optional support group referrals</li>
        </ul>
        <p><strong>Joy and fear can coexist — and that’s okay.</strong></p>
      </GuideSection>

      <GuideSection title="Nutrition & Rest for the Precious Mother">
        <ul>
          <li><strong>Nutrition:</strong> Protein-rich diet, folic acid, iron, calcium, low-GI foods, 8–10 glasses water/day</li>
          <li><strong>Avoid:</strong> Raw meat, processed snacks, excess caffeine, papaya/pineapple in early pregnancy</li>
          <li><strong>Rest:</strong> 8–10 hours sleep + naps, avoid long travel, heavy lifting, climbing stairs quickly</li>
        </ul>
        <p>Even mental rest matters — limit stress, screen time, and loud environments.</p>
      </GuideSection>

      <GuideSection title="Scans and Monitoring Schedule">
        <ul>
          <li><strong>6–8 weeks:</strong> Viability scan</li>
          <li><strong>11–13 weeks:</strong> NT scan + dual marker</li>
          <li><strong>16–18 weeks:</strong> Cervical length scan</li>
          <li><strong>18–20 weeks:</strong> Anomaly scan</li>
          <li><strong>24–28 weeks:</strong> Glucose tolerance test (GTT)</li>
          <li><strong>28–32 weeks:</strong> Growth + Doppler scan</li>
          <li><strong>36–38 weeks:</strong> Final growth scan</li>
        </ul>
        <p>Additional tests may include clotting profiles, beta-hCG serial testing, or fetal echocardiography.</p>
      </GuideSection>

      <GuideSection title="Medication & Medical Support">
        <ul>
          <li><strong>Hormones:</strong> Progesterone, hCG, estrogen (in FET cycles)</li>
          <li><strong>Blood thinners:</strong> Low-dose aspirin, heparin (for clotting disorders)</li>
          <li><strong>Hospital rest:</strong> For placental issues, bleeding, or short cervix</li>
        </ul>
        <p>Medication plans are personalized — avoid comparing your regimen with others.</p>
      </GuideSection>

      <GuideSection title="Delivery Planning in Precious Pregnancy">
        <ul>
          <li>Delivery plan based on conception type, placental and fetal health</li>
          <li>Options: Monitored vaginal birth or elective cesarean</li>
          <li>NICU alert, birth coach and emotional preparation included</li>
        </ul>
      </GuideSection>

      <GuideSection title="How Sukam Supports Precious Pregnancies">
        <ul>
          <li>OB-GYNs with expertise in IVF and pregnancy Care</li>
          <li>In-house Fetal Medicine Unit</li>
          <li>Weekly progesterone clinics & custom scan schedules</li>
          <li>Clotting profile and genetic counseling</li>
          <li>NICU Referral</li>
          <li>Nutrition and psychology support</li>
          <li>Partner education & gentle birth planning</li>
          <li>Postpartum mental health care</li>
        </ul>
        <p><strong>We care with our minds, and treat with our hearts.</strong></p>
      </GuideSection>
    </TreatmentGuide>
  );
}
