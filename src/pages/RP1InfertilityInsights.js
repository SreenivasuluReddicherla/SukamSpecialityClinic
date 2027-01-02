import React from "react";
import TreatmentGuide, { GuideSection } from "./TreatmentGuide";

const consultationTimings = [
  {
    title: "After 12 months",
    description:
      "If the female partner is under 35 and pregnancy has not occurred after 12 months of regular, unprotected intercourse.",
  },
  {
    title: "After 6 months",
    description:
      "If the female partner is 35 or older and pregnancy has not occurred after six months of trying.",
  },
  {
    title: "Seek advice earlier",
    description:
      "If there are irregular periods, a known reproductive condition, male fertility concerns, previous surgery or any other concern about fertility.",
  },
];

const fertilitySteps = [
  "The woman must release a mature egg.",
  "The fallopian tube must be open and functional.",
  "Healthy sperm must reach and fertilise the egg.",
  "The fertilised egg must develop into an embryo.",
  "The embryo must travel to the uterus.",
  "The uterine environment must support implantation and pregnancy.",
];

const femaleFactors = [
  {
    title: "Ovulation problems",
    items: [
      "PCOS or PCOD",
      "Thyroid disorders",
      "Elevated prolactin",
      "Significant weight changes",
      "Excessive exercise",
      "Severe physical or emotional stress",
      "Diminished ovarian reserve",
      "Premature ovarian insufficiency",
    ],
    note:
      "Irregular menstrual cycles can be an important sign that ovulation is not occurring consistently.",
  },
  {
    title: "Age-related decline in fertility",
    paragraphs: [
      "Female fertility gradually declines with age, with a more noticeable reduction after the mid-thirties. Both the number and quality of available eggs decrease over time.",
      "Age can also affect natural conception, response to fertility medication and the risk of miscarriage.",
    ],
  },
  {
    title: "Fallopian tube problems",
    items: [
      "Pelvic infections",
      "Genital tuberculosis",
      "Previous pelvic or abdominal surgery",
      "Endometriosis",
      "A previous ectopic pregnancy",
      "Pelvic adhesions",
    ],
    note:
      "Tubal problems may not cause obvious symptoms and are often discovered only during fertility evaluation.",
  },
  {
    title: "Endometriosis",
    items: [
      "Painful periods",
      "Chronic pelvic pain",
      "Pain during intercourse",
      "Pain during bowel movements around menstruation",
      "Difficulty conceiving",
    ],
    note:
      "Some women with endometriosis may have mild symptoms or no noticeable pain.",
  },
  {
    title: "Uterine conditions",
    items: [
      "Fibroids",
      "Endometrial polyps",
      "Congenital uterine abnormalities",
      "Intrauterine adhesions",
      "Problems affecting the uterine lining",
    ],
    note:
      "Not every fibroid or uterine abnormality causes infertility. Its size, number and location help determine whether treatment is necessary.",
  },
];

const maleConcerns = [
  "Low sperm count",
  "Reduced sperm movement",
  "Abnormal sperm shape",
  "Absence of sperm in the semen",
  "Varicocele",
  "Hormonal disorders",
  "Previous infections",
  "Testicular injury or surgery",
  "Ejaculation or erection difficulties",
  "Genetic conditions",
  "Exposure to excessive heat, tobacco, alcohol, anabolic steroids or certain medications",
];

const earlyAdviceItems = [
  "Female age of 35 years or above",
  "Very irregular or absent periods",
  "Severe menstrual or pelvic pain",
  "Known PCOS, endometriosis or fibroids",
  "Previous pelvic infection or genital tuberculosis",
  "History of ectopic pregnancy",
  "Previous ovarian, pelvic or abdominal surgery",
  "Recurrent pregnancy loss",
  "Cancer treatment or planned chemotherapy",
  "Known low ovarian reserve",
  "Sexual or ejaculation difficulties",
  "Previous testicular injury, surgery or undescended testis",
  "Known abnormal semen analysis",
  "A medical condition or medication that may affect fertility",
];

const consultationTopics = [
  "Duration of trying to conceive",
  "Menstrual cycle pattern",
  "Frequency and timing of intercourse",
  "Previous pregnancies or miscarriages",
  "Past medical conditions",
  "Previous operations and treatments",
  "Current medications",
  "Family and genetic history",
  "Lifestyle and occupational exposures",
  "Previous fertility investigations or treatments",
];

const femaleEvaluation = [
  "Physical and gynaecological examination",
  "Pelvic ultrasound",
  "Assessment of ovulation",
  "Ovarian reserve tests when indicated",
  "Thyroid, prolactin or other hormonal tests",
  "Evaluation of the uterus",
  "Testing the fallopian tubes when required",
];

const maleEvaluation = [
  "Medical and reproductive history",
  "Semen analysis",
  "Physical examination when indicated",
  "Hormonal, genetic or specialised testing in selected cases",
];

const treatmentOptions = [
  "Fertility awareness and correctly timed intercourse",
  "Lifestyle and preconception guidance",
  "Treatment of thyroid or other hormonal conditions",
  "Ovulation induction",
  "Timed intercourse",
  "Intrauterine insemination, or IUI",
  "Treatment of selected male fertility conditions",
  "Surgery for carefully selected uterine, tubal or pelvic conditions",
  "In-vitro fertilisation, or IVF",
  "Intracytoplasmic sperm injection, or ICSI",
  "Donor-assisted treatment when medically appropriate",
];

const lifestyleMeasures = [
  "Maintaining a healthy and sustainable body weight",
  "Eating a balanced diet",
  "Exercising regularly without extreme physical strain",
  "Avoiding tobacco and recreational drugs",
  "Limiting or avoiding alcohol",
  "Getting adequate sleep",
  "Reviewing medications and supplements with a doctor",
  "Managing diabetes, thyroid disease and other medical conditions",
  "Avoiding non-prescribed hormonal or fertility products",
];

const clinicApproach = [
  "Evaluating both partners",
  "Identifying factors that may delay conception",
  "Avoiding unnecessary investigations",
  "Explaining findings in understandable language",
  "Supporting natural conception whenever reasonably possible",
  "Using ovulation induction or IUI when clinically appropriate",
  "Recommending IVF or ICSI when there is a clear indication",
  "Preparing couples for a healthy pregnancy",
  "Providing continuity from fertility care through pregnancy and delivery",
];

const mythsAndFacts = [
  {
    myth: "Infertility is usually the woman’s fault.",
    fact:
      "Fertility concerns may involve the woman, the man, both partners or sometimes no clearly identifiable factor.",
  },
  {
    myth: "Regular periods always mean fertility is normal.",
    fact:
      "Regular cycles are reassuring, but they do not confirm egg quality, tubal function, sperm health or implantation.",
  },
  {
    myth: "A previous child means infertility cannot occur later.",
    fact:
      "Secondary infertility can develop even after an earlier natural conception.",
  },
  {
    myth: "Every couple with infertility requires IVF.",
    fact:
      "Treatment depends on the cause. Some couples may conceive with guidance, medication, timed intercourse or IUI.",
  },
  {
    myth: "Stress is the only reason pregnancy is not happening.",
    fact:
      "Stress can affect well-being, but infertility should not be dismissed as “just stress.” Appropriate medical evaluation is important.",
  },
  {
    myth: "One abnormal semen analysis confirms permanent infertility.",
    fact:
      "Semen parameters can vary. The result should be clinically interpreted and may need reassessment.",
  },
];

const faqs = [
  {
    question:
      "How frequently should couples have intercourse while trying to conceive?",
    answer:
      "Regular intercourse every one to two days during the fertile window can help maximise the opportunity for conception. Couples who find strict timing stressful may instead have intercourse regularly throughout the cycle.",
  },
  {
    question: "Can I conceive if I have PCOS?",
    answer:
      "Yes. Many women with PCOS conceive naturally or with appropriate treatment. Management depends on menstrual regularity, ovulation, age, metabolic health and other fertility factors.",
  },
  {
    question: "Does low AMH mean pregnancy is impossible?",
    answer:
      "No. AMH mainly helps estimate ovarian reserve and likely response to ovarian stimulation. It does not, by itself, determine whether natural conception can or cannot occur.",
  },
  {
    question: "Is male infertility treatable?",
    answer:
      "Some male fertility conditions can be treated or improved. Others may require assisted reproductive techniques. The appropriate option depends on the cause and severity.",
  },
  {
    question: "When is IVF recommended?",
    answer:
      "IVF may be considered for blocked or severely damaged fallopian tubes, significant male-factor infertility, reduced reproductive time, failure of simpler treatments or other specific clinical indications.",
  },
  {
    question: "Can infertility be prevented?",
    answer:
      "Not every cause is preventable. However, prevention and timely treatment of reproductive infections, avoiding tobacco and anabolic steroids, protecting against testicular injury, maintaining general health and seeking timely fertility advice may reduce certain risks or prevent avoidable delays.",
  },
];

const quizData = [
  {
    question: "Fertility evaluation concerns:",
    options: [
      "Only the woman",
      "Only the man",
      "Both partners",
      "Only couples requiring IVF",
    ],
    answer: "Both partners",
  },
  {
    question: "A woman aged 36 should generally seek evaluation after:",
    options: [
      "Two years",
      "Six months of trying",
      "Five years",
      "Menopause",
    ],
    answer: "Six months of trying",
  },
  {
    question: "Does infertility always require IVF?",
    options: ["Yes", "No"],
    answer: "No",
  },
  {
    question: "Can infertility occur after a previous pregnancy?",
    options: ["Yes", "No"],
    answer: "Yes",
  },
  {
    question: "Can one test alone explain every fertility problem?",
    options: ["Yes", "No"],
    answer: "No",
  },
];

export default function InfertilityInsights() {
  return (
    <TreatmentGuide title="Infertility Insights" questions={quizData}>
      <GuideSection title="Understanding Your Fertility Journey">
        <p className="guide-lead">
          Every fertility journey begins with understanding.
        </p>

        <p>
          For many couples, trying to conceive begins with hope and excitement. But
          when pregnancy does not happen as expected, the same journey can gradually
          become confusing, stressful and emotionally exhausting.
        </p>

        <p>
          Delayed conception does not always mean that pregnancy is impossible. It may
          simply mean that the couple would benefit from a systematic fertility
          evaluation.
        </p>

        <div className="guide-note">
          <p>
            Every journey to parenthood is different. The right information can help
            you take the next step with confidence.
          </p>
        </div>
      </GuideSection>

      <GuideSection title="When should you seek help?">
        <div>
          {consultationTimings.map((item, index) => (
            <div className="guide-step" key={item.title}>
              <span aria-hidden="true">{index + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="guide-note">
          Your doctor may recommend an earlier evaluation based on your medical
          history and individual situation.
        </p>
      </GuideSection>

      <GuideSection title="What is infertility?">
        <p>
          Infertility is generally defined as the inability to achieve pregnancy after
          12 months or more of regular, unprotected sexual intercourse.
        </p>

        <div className="guide-note">
          <strong>Fertility is a shared journey.</strong>
          <p>
            Infertility is not solely a woman’s concern or a man’s concern. Both
            partners should ideally be evaluated together.
          </p>
        </div>

        <h3>Primary infertility</h3>
        <p>
          Primary infertility refers to difficulty achieving a first pregnancy despite
          regular, unprotected intercourse for the recommended period.
        </p>

        <h3>Secondary infertility</h3>
        <p>
          Secondary infertility occurs when a couple has conceived in the past but is
          currently unable to achieve another pregnancy.
        </p>

        <p className="guide-note">
          Having conceived earlier does not guarantee that fertility will remain
          unchanged. Age, ovulation, ovarian reserve, sperm factors, infections and
          surgery can influence future fertility.
        </p>
      </GuideSection>

      <GuideSection title="How conception works">
        <p>
          Pregnancy requires several biological events to occur in the correct
          sequence.
        </p>

        <ol>{fertilitySteps.map(step => <li key={step}>{step}</li>)}</ol>

        <p className="guide-note">
          A difficulty at any stage can reduce the chance of conception. Sometimes
          more than one factor may be present.
        </p>
      </GuideSection>

      <GuideSection title="Ovulation & age">
        <h3>{femaleFactors[0].title}</h3>
        <p>
          Irregular or absent ovulation is a common reason for delayed conception. It
          may be associated with:
        </p>
        <ul>{femaleFactors[0].items.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="guide-note">{femaleFactors[0].note}</p>

        <h3>{femaleFactors[1].title}</h3>
        {femaleFactors[1].paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </GuideSection>

      <GuideSection title="Tubal, pelvic & uterine factors">
        <h3>{femaleFactors[2].title}</h3>
        <ul>{femaleFactors[2].items.map(item => <li key={item}>{item}</li>)}</ul>

        <h3>{femaleFactors[3].title}</h3>
        <ul>{femaleFactors[3].items.map(item => <li key={item}>{item}</li>)}</ul>

        <h3>{femaleFactors[4].title}</h3>
        <ul>{femaleFactors[4].items.map(item => <li key={item}>{item}</li>)}</ul>

        <p className="guide-note">{femaleFactors[4].note}</p>
      </GuideSection>

      <GuideSection title="Male fertility factors">
        <p>
          Male fertility depends on sperm production, sperm quality and the ability to
          deliver sperm into the female reproductive tract.
        </p>

        <ul>{maleConcerns.map(item => <li key={item}>{item}</li>)}</ul>

        <div className="guide-note">
          <strong>Semen analysis</strong>
          <p>
            A semen analysis is usually one of the first investigations in a fertility
            evaluation. An abnormal result should be interpreted carefully and may
            sometimes need to be repeated.
          </p>
        </div>
      </GuideSection>

      <GuideSection title="Unexplained infertility">
        <p>
          In some couples, ovulation appears normal, the fallopian tubes are open, the
          uterus does not show a significant abnormality and semen parameters are
          within acceptable limits—but pregnancy still does not occur.
        </p>

        <div className="guide-note">
          <p>
            Unexplained infertility does not mean there is no reason. It means standard
            investigations have not identified a definite cause.
          </p>
        </div>

        <p>
          Fertilisation, egg quality, sperm function, embryo development or
          implantation may involve factors that routine tests cannot fully measure.
        </p>

        <p>
          Treatment is selected according to age, duration of infertility, previous
          treatment and the overall fertility profile.
        </p>
      </GuideSection>

      <GuideSection title="When to seek fertility advice earlier">
        <p>
          Consider consulting a fertility specialist without waiting for 12 months if
          any of the following apply:
        </p>

        <ul>{earlyAdviceItems.map(item => <li key={item}>{item}</li>)}</ul>

        <p className="guide-note">
          Early evaluation is particularly important when reproductive time may
          influence the available treatment choices.
        </p>

        <div className="guide-note">
          <strong>Earlier advice can provide clarity.</strong>
          <p>
            Seeking an evaluation does not automatically mean IVF will be required.
            Sometimes the next step may be timing guidance, treatment of a hormonal
            condition, infection management or evaluation of a male factor.
          </p>
        </div>

        <div className="guide-note">
          <p>
            A fertility consultation is an assessment, not a commitment to advanced
            treatment.
          </p>
        </div>
      </GuideSection>

      <GuideSection title="Your fertility consultation">
        <p>
          Fertility evaluation should be systematic and individualised. Not every
          couple requires every available test.
        </p>

        <h3>Your doctor may discuss</h3>
        <ul>{consultationTopics.map(item => <li key={item}>{item}</li>)}</ul>

        <div className="guide-note">
          <strong>Attend together whenever possible</strong>
          <p>
            Both partners’ histories and results are considered together before
            treatment is planned.
          </p>
        </div>
      </GuideSection>

      <GuideSection title="Tests for both partners">
        <div>
          <div>
            <h3>For women</h3>
            <ul>{femaleEvaluation.map(item => <li key={item}>{item}</li>)}</ul>
          </div>

          <div>
            <h3>For men</h3>
            <ul>{maleEvaluation.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>

        <p className="guide-note">
          Ovarian reserve tests estimate likely ovarian response; they do not by
          themselves determine whether natural conception is possible or impossible.
        </p>
      </GuideSection>

      <GuideSection title="Treatment options">
        <div className="guide-note">
          <p>
            Infertility does not always require IVF. Treatment should match the cause,
            age, duration of infertility and individual circumstances.
          </p>
        </div>

        <h3>Treatment may include</h3>
        <ul>{treatmentOptions.map(item => <li key={item}>{item}</li>)}</ul>

        <div className="guide-note">
          <strong>Most suitable, not automatically most advanced</strong>
          <p>
            The goal is to select an appropriate pathway while considering medical
            findings, time, emotional readiness and personal preferences.
          </p>
        </div>
      </GuideSection>

      <GuideSection title="Lifestyle & fertility">
        <p>
          Lifestyle changes cannot correct every fertility condition, but they can
          support reproductive and general health.
        </p>

        <ul>{lifestyleMeasures.map(item => <li key={item}>{item}</li>)}</ul>

        <p className="guide-note">
          Be cautious about unproven supplements, detox programmes and treatments that
          promise guaranteed pregnancy.
        </p>
      </GuideSection>

      <GuideSection title="Emotional care & Sukam approach">
        <div className="guide-note">
          <p>
            Neither partner should be blamed. Infertility is a medical concern—not a
            personal failure.
          </p>
        </div>

        <p>
          Open communication, emotional support and counselling can help couples cope
          with investigations and treatment.
        </p>

        <h3>Our approach at Sukam Clinic</h3>
        <ul>{clinicApproach.map(item => <li key={item}>{item}</li>)}</ul>
      </GuideSection>

      <GuideSection title="Fertility myths & facts">
        {mythsAndFacts.map(item => (
          <div key={item.myth}>
            <h3>Myth: {item.myth}</h3>
            <p><strong>Fact:</strong> {item.fact}</p>
          </div>
        ))}
        <p className="guide-note">
                        Fertility information should be interpreted in the context of the individual
                        couple rather than through general assumptions.
                      </p>
      </GuideSection>

      <GuideSection title="Frequently asked questions">
        {faqs.map(item => (
          <div key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </GuideSection>

      <GuideSection title="Next steps">
        <p>
          If pregnancy has not occurred within the expected time—or if either partner
          has a condition that may affect fertility—an early consultation can provide
          clarity.
        </p>

        <p>
          A fertility evaluation is not a commitment to IVF. It is the first step
          toward understanding the possible reason for delayed conception and selecting
          an appropriate path forward.
        </p>

        <div className="guide-note">
          <strong>Remember</strong>
          <p>
            Every couple’s situation is different. Clear counselling, realistic
            expectations and personalised care remain central to ethical fertility
            treatment.
          </p>
        </div>
      </GuideSection>
    </TreatmentGuide>
  );
}
