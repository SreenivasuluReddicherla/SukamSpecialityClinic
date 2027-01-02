import React from "react";
import BlogArticle from "../components/BlogArticle";
import { GuideSection } from "../components/ArticleReader";
import monitoring from "../assets/responsive/journal/monitoring.webp";
import movement from "../assets/responsive/journal/movement.webp";
import birth from "../assets/responsive/journal/birth.webp";

const sources = [
  ["NICHD · High-risk pregnancy","https://www.nichd.nih.gov/health/topics/high-risk/conditioninfo"],
  ["NICHD · Risk factors","https://www.nichd.nih.gov/health/topics/high-risk/conditioninfo/factors"],
  ["RCOG · Pre-eclampsia","https://www.rcog.org.uk/for-the-public/browse-our-patient-information/pre-eclampsia/"],
  ["MoHFW / NHM · Gestational diabetes in India (PDF)","https://nhm.gov.in/New_Updates_2018/NHM_Components/RMNCH_MH_Guidelines/Gestational-Diabetes-Mellitus.pdf"],
  ["NICE · Antenatal care","https://www.nice.org.uk/guidance/ng201"],
  ["CDC HEAR HER · Urgent maternal warning signs","https://www.cdc.gov/hearher/maternal-warning-signs/"],
  ["RCOG · Your baby’s movements in pregnancy","https://www.rcog.org.uk/for-the-public/browse-our-patient-information/your-babys-movements-in-pregnancy/"],
  ["NHS · Premature labour and birth","https://www.nhs.uk/pregnancy/labour-and-birth/premature-labour-and-birth/"],
  ["NHS · Caesarean section","https://www.nhs.uk/tests-and-treatments/caesarean-section/"],
  ["NHS · Gestational diabetes","https://www.nhs.uk/conditions/gestational-diabetes/"],
];

export default function HighRiskPregnancyBlog() {
  return (
    <BlogArticle id="high-risk-pregnancy" sources={sources} warningSection={3}>
      <GuideSection title="What high risk means">
        <p>A higher chance of complications calls for closer care and an individual plan. It does not mean that a complication is certain.</p>
        <ul>
          <li><strong>Health before pregnancy.</strong> High blood pressure, diabetes, or heart, kidney, thyroid or autoimmune conditions.</li>
          <li><strong>Previous pregnancy.</strong> Earlier pre-eclampsia, preterm birth, stillbirth or another major complication.</li>
          <li><strong>This pregnancy.</strong> Twins or more, placental concerns or a baby growing more slowly than expected.</li>
          <li><strong>Personal factors.</strong> Age 35 or above and weight-related health risks may change the care plan.</li>
        </ul>
        <p className="guide-note">Risk can change as pregnancy progresses. Your care plan should change with it.</p>
      </GuideSection>

      <GuideSection title="Risks without obvious symptoms">
        <div className="post-illustration">
          <img src={monitoring} alt="" loading="lazy" />
          <p>Feeling well is reassuring. Scheduled checks still matter because a symptom checklist cannot detect every pregnancy complication.</p>
        </div>
        <div className="guide-table" role="region" tabIndex={0} aria-label="Pregnancy checks">
          <table>
            <thead><tr><th scope="col">What may be hidden</th><th scope="col">How care can detect it</th></tr></thead>
            <tbody>
              <tr><td>High blood pressure or pre-eclampsia</td><td>Blood pressure and urine checks, with further tests if needed.</td></tr>
              <tr><td>Gestational diabetes</td><td>Glucose testing, even without symptoms.</td></tr>
              <tr><td>Anaemia</td><td>A blood count checks haemoglobin.</td></tr>
              <tr><td>Growth concerns</td><td>Bump measurements, scans and Doppler if indicated.</td></tr>
            </tbody>
          </table>
        </div>
        <p>Indian guidance advises glucose testing at the first visit, repeated at 24–28 weeks if the first test is normal.</p>
      </GuideSection>

      <GuideSection title="When to call maternity care immediately">
        <p>These symptoms need assessment, even if you feel otherwise well.</p>
        <ul>
          <li><strong>Bleeding or leaking fluid.</strong> Report new vaginal bleeding or a suspected leak of waters.</li>
          <li><strong>Headache, vision changes or upper tummy pain.</strong> Especially if severe, persistent or accompanied by rapidly increasing swelling of the face or hands.</li>
          <li><strong>Reduced or changed baby movements.</strong> A change from the usual pattern needs prompt assessment, even at night.</li>
          <li><strong>Possible labour before 37 weeks.</strong> Regular tightenings, period-like pain, unusual backache or pelvic pressure.</li>
        </ul>
        <p className="post-alert"><strong>Do not wait for your next appointment or an online reply.</strong> If you cannot reach maternity care, go to the nearest maternity unit.</p>
      </GuideSection>

      <GuideSection title="When to get emergency care">
        <div className="post-alert">
          <h3>Go to emergency care now</h3>
          <p>During pregnancy or after birth, seek emergency care for any of these signs. This list is not exhaustive.</p>
          <ul>
            <li>Chest pain or severe breathlessness, especially if sudden or worsening.</li>
            <li>Fainting, collapse or a seizure.</li>
            <li>Heavy bleeding or severe ongoing pain. Do not wait to see if it settles.</li>
            <li>Fever of 38°C or above, or severe vomiting that prevents you from keeping fluids down.</li>
            <li>One leg suddenly swollen or painful. A blood clot needs urgent assessment.</li>
            <li>Thoughts of harm to yourself or your baby. Stay with someone and seek urgent help.</li>
          </ul>
          <p><strong>For collapse, seizures, chest pain or severe breathing difficulty, call emergency services. Do not drive yourself.</strong></p>
        </div>
      </GuideSection>

      <GuideSection title="Your baby’s movements">
        <div className="post-illustration">
          <img src={movement} alt="" loading="lazy" />
          <p>Most women first notice movements between 16 and 24 weeks. Get to know your baby’s usual pattern. There is no single movement count that suits every pregnancy.</p>
        </div>
        <p><strong>If movements are slower, weaker, stopped or unusual, contact your maternity unit immediately.</strong> If you are still worried after a normal check, contact the unit again.</p>
        <p>Do not sleep on a change or rely on a home heartbeat device. If you have felt no movements by 24 weeks, contact your care team.</p>
      </GuideSection>

      <GuideSection title="Your individual care plan">
        <p>The right checks and their timing depend on you and your baby.</p>
        <ol>
          <li><strong>Book early.</strong> Review previous pregnancies, medical conditions and all medicines.</li>
          <li><strong>Keep each review.</strong> Blood pressure, urine, symptoms and growth checks help detect change.</li>
          <li><strong>Add checks when needed.</strong> Extra scans, Doppler or fetal heart-rate monitoring may be advised.</li>
        </ol>
        <p className="guide-note">Aspirin or other preventive treatment is for selected women. Start, stop or change medicines only with your clinician.</p>
      </GuideSection>

      <GuideSection title="Planning where and how to give birth">
        <p>Ask whether your planned hospital has the obstetric, emergency, blood and newborn support you may need.</p>
        <p><strong>High risk does not automatically mean caesarean.</strong> Timing and mode of birth depend on your condition, your baby’s wellbeing and informed discussion with the care team.</p>
        <p>Keep records, medicines, a transport plan and your maternity emergency number ready. Discuss your birth preferences early.</p>
      </GuideSection>

      <GuideSection title="Care after birth">
        <div className="post-illustration">
          <img src={birth} alt="" loading="lazy" />
          <p>Some pregnancy-related complications can arise after delivery, including during the year that follows. Tell every clinician that you gave birth recently and when.</p>
        </div>
        <ul>
          <li>Continue the blood pressure, glucose or anaemia checks arranged for you.</li>
          <li>Heavy bleeding, chest pain, breathlessness, severe headache or fever need immediate care.</li>
          <li>Severe distress, confusion or thoughts of harm need urgent professional help.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Your next visit checklist">
        <p>Share this checklist with the person supporting you.</p>
        <ul className="post-checklist">
          <li>I understand what needs closer monitoring.</li>
          <li>I know my next visit and planned tests.</li>
          <li>I have saved my maternity emergency number.</li>
          <li>I know my baby’s usual movement pattern.</li>
          <li>My support person knows the warning signs.</li>
        </ul>
        <p className="guide-note">Ask your obstetrician about your risks, which checks come next and where to go if symptoms begin.</p>
        <p>This guide provides general education. Follow your individual obstetric care plan.</p>
      </GuideSection>
    </BlogArticle>
  );
}
