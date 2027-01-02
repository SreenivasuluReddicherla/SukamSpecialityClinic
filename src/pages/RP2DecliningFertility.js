import React from "react";
import TreatmentGuide, { GuideSection } from "./TreatmentGuide";

const ageMilestones = [
  { age: "Before 30", detail: "Fertility at peak, high egg quality" },
  { age: "30–35", detail: "Gradual decline begins" },
  { age: "35–38", detail: "Sharper drop, higher miscarriage risk" },
  { age: "38–40", detail: "Significant reduction in natural conception" },
  { age: "After 40", detail: "Low egg quality; IVF success rates also decline" },
];

// Figures are from the client's supplied article. They should be clinically
// reviewed before publication; individual outcomes vary substantially.
const ageStatistics = [
  { age: "<30", conception: "20–25%", miscarriage: "<10%", ivf: "45–50%" },
  { age: "35", conception: "15%", miscarriage: "20%", ivf: "35–40%" },
  { age: "38", conception: "10%", miscarriage: "30%", ivf: "20–25%" },
  { age: "40", conception: "5–8%", miscarriage: "40%+", ivf: "10–15%" },
  { age: ">43", conception: "<3%", miscarriage: "50%+", ivf: "<5%" },
];

const maleChanges = [
  "Lower sperm count and motility",
  "Increased sperm DNA fragmentation",
  "Delayed conception",
  "Higher risk of autism, schizophrenia, and genetic conditions in children",
];

const acceleratingFactors = [
  { label: "Lifestyle", detail: "Smoking, alcohol, obesity, lack of sleep" },
  { label: "Medical", detail: "PCOS, endometriosis, fibroids, autoimmune disease" },
  { label: "Environmental", detail: "Toxins, pesticides, endocrine disruptors" },
  { label: "Stress", detail: "Chronic emotional stress affects hormones" },
];

const womensTests = [
  "AMH, FSH, LH, Estradiol levels",
  "Antral Follicle Count (AFC) via ultrasound",
  "Ovulation tracking (LH kits, BBT, scan)",
  "HSG for tube blockage, biopsy if indicated",
];

const mensTests = [
  "Semen analysis (count, motility, morphology)",
  "DNA fragmentation test",
  "Hormone panel: FSH, LH, Testosterone",
];

const preservationMethods = [
  {
    title: "Egg Freezing",
    detail: "Best before 35; helpful for career/family delay or cancer patients",
  },
  {
    title: "Sperm Freezing",
    detail: "Ideal for men delaying marriage or with risky jobs",
  },
  {
    title: "Embryo Freezing",
    detail: "Common with IVF for future use",
  },
  {
    title: "Ovarian Tissue Freezing",
    detail: "Still experimental, promising for cancer survivors",
  },
];

const artOptions = [
  {
    title: "Ovulation Induction",
    detail: "Letrozole, Clomiphene for cycle regularization",
  },
  {
    title: "IUI",
    detail: "Simple, less invasive, useful in early-stage infertility",
  },
  {
    title: "IVF & ICSI",
    detail: "Best chance when egg quality/quantity is low",
  },
  {
    title: "Donor Gametes",
    detail: "Option if own egg/sperm is non-viable",
  },
  {
    title: "PGT-A",
    detail: "Genetic testing of embryos to avoid miscarriage",
  },
];

const emotionalChallenges = [
  "Guilt over “waiting too long”",
  "Pressure from family/society",
  "Fear of missing out on motherhood or fatherhood",
  "Emotional burnout from repeated treatments",
];

const faqs = [
  {
    question: "Can I conceive naturally after 40?",
    answer: "Yes, but chances are low. IVF may be needed.",
  },
  {
    question: "Does male fertility decline?",
    answer: "Yes, sperm quality declines after age 40–45.",
  },
  {
    question: "What’s the cost of egg freezing?",
    answer: "₹80,000–₹1.5 lakhs, plus annual storage fees.",
  },
  {
    question: "Can stress alone cause infertility?",
    answer: "Rarely by itself, but it impacts hormones.",
  },
  {
    question: "When should I see a fertility expert?",
    answer: "After 12 months of trying (<35) or 6 months (>35).",
  },
  {
    question: "How many eggs should I freeze?",
    answer: "12–15 mature eggs recommended for 1–2 children.",
  },
  {
    question: "Can diet improve fertility?",
    answer: "Yes. Antioxidants, omega-3s, and balanced meals help.",
  },
  {
    question: "Does birth control delay fertility long-term?",
    answer: "No. Fertility resumes after stopping pills.",
  },
];

const clinicServices = [
  "Early screening and personalized strategies",
  "Egg, sperm & embryo freezing",
  "ART options and mind-body care",
  "Total support for every life stage",
];

const quizData = [
  {
    question: "At what age does female fertility begin to decline?",
    options: ["25", "30", "35", "40"],
    answer: "35",
  },
  {
    question: "AMH is used to evaluate:",
    options: ["Tubal function", "Uterine lining", "Ovarian reserve", "Menstrual length"],
    answer: "Ovarian reserve",
  },
  {
    question: "A man’s sperm DNA quality can be tested with:",
    options: ["HSG", "AFC", "DFI", "AMH"],
    answer: "DFI",
  },
  {
    question: "Best age to consider egg freezing:",
    options: ["After 40", "Before 35", "After menopause", "Age doesn't matter"],
    answer: "Before 35",
  },
  {
    question: "Which is NOT a method of fertility preservation?",
    options: ["Embryo freezing", "Ovulation induction", "Sperm banking", "Oocyte freezing"],
    answer: "Ovulation induction",
  },
  {
    question: "PGT-A helps detect:",
    options: ["Tubal scarring", "Hormonal imbalance", "Chromosomal abnormalities", "Fibroids"],
    answer: "Chromosomal abnormalities",
  },
  {
    question: "Which lifestyle factor does NOT improve fertility?",
    options: ["Regular exercise", "Smoking", "Healthy weight", "Antioxidants"],
    answer: "Smoking",
  },
  {
    question: "What is the role of Letrozole in fertility?",
    options: ["Stimulates ovulation", "Improves sperm count", "Treats fibroids", "Freezes eggs"],
    answer: "Stimulates ovulation",
  },
  {
    question: "Which hormone indicates poor ovarian reserve if elevated?",
    options: ["FSH", "LH", "TSH", "Prolactin"],
    answer: "FSH",
  },
  {
    question: "Emotional wellness in fertility care includes:",
    options: ["Counseling", "Support groups", "Mindfulness", "All of the above"],
    answer: "All of the above",
  },
];

const LabeledList = ({ items }) => (
  <div>
    {items.map((item) => (
      <div key={item.title || item.label}>
        <h3>{item.title || item.label}</h3>
        <p>{item.detail}</p>
      </div>
    ))}
  </div>
);

const AgeStatisticsTable = () => (
  <div className="guide-table" role="region" tabIndex={0} aria-label="Fertility by age">
    <table>
      <caption>Age-related fertility estimates</caption>
      <thead>
        <tr>
          <th scope="col">Age</th>
          <th scope="col">Monthly conception chance</th>
          <th scope="col">Miscarriage risk</th>
          <th scope="col">IVF success rate</th>
        </tr>
      </thead>
      <tbody>
        {ageStatistics.map((row) => (
          <tr key={row.age}>
            <td data-label="Age">{row.age}</td>
            <td data-label="Monthly conception">{row.conception}</td>
            <td data-label="Miscarriage risk">{row.miscarriage}</td>
            <td data-label="IVF success">{row.ivf}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default function DecliningFertility() {
  return (
    <TreatmentGuide title="Declining Fertility" questions={quizData}>
      <GuideSection title="What is Declining Fertility?">
        <p className="guide-lead">“When biology slows down, science steps in.”</p>
        <p>
          Declining fertility refers to the natural, age-related reduction in reproductive
          potential. While fertility declines in both men and women over time, women
          experience a more rapid drop due to their finite egg supply.
        </p>
        <p>
          Fertility isn’t just about conceiving — age also impacts pregnancy outcomes.
          Delayed parenthood raises the chances of miscarriage, complications, and
          chromosomal issues in the baby.
        </p>
        <p className="guide-note">
          Understanding this biological process is essential for making timely,
          informed reproductive decisions.
        </p>
      </GuideSection>

      <GuideSection title="The Biological Clock">
        <p>Female fertility and the biological clock</p>
        <div>
          {ageMilestones.map((item, index) => (
            <div className="guide-step" key={item.age}>
              <span aria-hidden="true">{index + 1}</span>
              <div><h3>{item.age}</h3><p>{item.detail}</p></div>
            </div>
          ))}
        </div>
        <p className="guide-note">
          Fertility changes gradually and varies between individuals.
          A consultation can help with personal planning.
        </p>
      </GuideSection>

      <GuideSection title="Fertility by Age">
        <p className="guide-lead">Age-related fertility estimates</p>
        <AgeStatisticsTable />
        <p className="guide-note">
          These figures are not a prediction for an individual. IVF success rates vary by
          clinic, treatment cycle, diagnosis and how outcomes are measured.
        </p>
      </GuideSection>

      <GuideSection title="Understanding Male Fertility Decline">
        <p>
          Male fertility also declines with age, especially after 40–45 years.
          Key concerns include:
        </p>
        <ul>{maleChanges.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="guide-note">
          <strong>Planning ahead</strong>
          <p>Sperm banking is a wise choice for men planning late fatherhood.</p>
        </div>
      </GuideSection>

      <GuideSection title="Factors That Accelerate Decline">
        <p>Some health and environmental factors may accelerate fertility decline.</p>
        <LabeledList items={acceleratingFactors} />
        <p className="guide-note">
          Individual fertility concerns should be evaluated rather than
          attributed to a single lifestyle factor.
        </p>
      </GuideSection>

      <GuideSection title="Everyday Fertility Habits">
        <p className="guide-lead">Support your reproductive wellbeing</p>
        <ul>
          <li>Antioxidant-rich diet</li>
          <li>Good sleep</li>
          <li>Regular exercise</li>
          <li>Stress management</li>
        </ul>
        <p className="guide-note">
          Early awareness and healthy habits support informed choices about
          your fertility timeline.
        </p>
        <p>
          These measures may complement, but do not replace, medical evaluation
          when fertility concerns are present.
        </p>
      </GuideSection>

      <GuideSection title="How Women Assess Fertility">
        <p>Female fertility testing may include:</p>
        <ol>{womensTests.map(item => <li key={item}>{item}</li>)}</ol>
        <div className="guide-note">
          <strong>Early testing = Empowered planning.</strong>
          <p>Tests are selected and interpreted based on personal medical history.</p>
        </div>
      </GuideSection>

      <GuideSection title="How Men Assess Fertility">
        <p>Male fertility assessment may include:</p>
        <ol>{mensTests.map(item => <li key={item}>{item}</li>)}</ol>
        <p className="guide-note">
          A clinician can explain which tests are relevant to each partner
          and how to interpret the findings together.
        </p>
      </GuideSection>

      <GuideSection title="Freezing Eggs & Ovarian Tissue">
        <div>
          <div className="guide-note">
            <strong>{preservationMethods[0].title}</strong>
            <p>{preservationMethods[0].detail}</p>
          </div>
          <div className="guide-note">
            <strong>{preservationMethods[3].title}</strong>
            <p>{preservationMethods[3].detail}</p>
          </div>
        </div>
        <p className="guide-note">
          Fertility preservation decisions depend on age, treatment timing,
          medical history, available procedures and personal preferences.
        </p>
      </GuideSection>

      <GuideSection title="Sperm & Embryo Freezing">
        <div>
          <div className="guide-note">
            <strong>{preservationMethods[1].title}</strong>
            <p>{preservationMethods[1].detail}</p>
          </div>
          <div className="guide-note">
            <strong>{preservationMethods[2].title}</strong>
            <p>{preservationMethods[2].detail}</p>
          </div>
        </div>
        <p>
          Complement fertility planning with an antioxidant-rich diet, good
          sleep, regular exercise and stress management.
        </p>
      </GuideSection>

      <GuideSection title="Ovulation Induction & IUI">
        <p>Assisted reproductive technology (ART) offers several treatment options.</p>
        <LabeledList items={artOptions.slice(0, 2)} />
        <div className="guide-note">
          <p>Appropriate treatment depends on an individual's fertility assessment.</p>
        </div>
      </GuideSection>

      <GuideSection title="IVF, ICSI & Other Options">
        <LabeledList items={artOptions.slice(2)} />
        <p className="guide-note">
          PGT-A and other genetic tests are not appropriate for everyone and do not
          guarantee prevention of miscarriage. Discuss the benefits and limitations
          of each treatment with a fertility specialist.
        </p>
      </GuideSection>

      <GuideSection title="The Emotional Impact">
        <p>Age-related fertility concerns can create significant emotional stress.</p>
        <ul>{emotionalChallenges.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="guide-note">
          Your reproductive journey is personal. Support and understanding
          are important at every stage.
        </p>
      </GuideSection>

      <GuideSection title="Finding Support">
        <p>
          At Sukam, we prioritize mental wellness too — with counseling,
          support groups, and fertility coaching.
        </p>
        <div className="guide-note">
          <strong>Emotional wellness includes</strong>
          <ul>{["Counseling", "Support groups", "Mindfulness"].map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <p>
          Discuss your concerns, ask questions and involve your support
          network as you make fertility-related decisions.
        </p>
      </GuideSection>

      <GuideSection title="Frequently asked questions">
        <div>
                    {faqs.map((item) => (
                      <div key={item.question}>
                        <h3>{item.question}</h3><p>{item.answer}</p>
                      </div>
                    ))}
                  </div>
      </GuideSection>

      <GuideSection title="Your Fertility, Your Timeline">
        <p>
          Declining fertility is not the end — it’s a signal to plan ahead.
          With the right tools, awareness, and care, your dreams of parenthood
          are still within reach.
        </p>
        <p className="guide-note">
          Know your body. Know your options. Take the first step today.
        </p>
        <p>
          Early planning and personalised guidance can help you understand
          your available options.
        </p>
      </GuideSection>

      <GuideSection title="Sukam Clinic Support">
          <p><strong>At Sukam Speciality Clinic &amp; Fertility Centre, we offer:</strong></p>
          <ul>{clinicServices.map(item => <li key={item}>{item}</li>)}</ul>
          <div className="guide-note">
            <strong>Planning with clarity</strong>
            <p>
              Discuss screening, preservation and reproductive treatment
              options with the clinical team.
            </p>
          </div>
        <p className="guide-note">This guide supports education and does not replace personalised advice from a qualified clinician.</p>
      </GuideSection>
    </TreatmentGuide>
  );
}
