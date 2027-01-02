import React from "react";
import BlogArticle from "../components/BlogArticle";
import { GuideSection } from "../components/ArticleReader";
import consult from "../assets/responsive/journal/consult.webp";
import support from "../assets/responsive/journal/support.webp";
import calendar from "../assets/responsive/journal/calendar.webp";

const sources = [
  ["NHS · Periods","https://www.nhs.uk/conditions/periods/"],
  ["NHS · Irregular periods","https://www.nhs.uk/symptoms/irregular-periods/"],
  ["NHS · Missed or late periods","https://www.nhs.uk/symptoms/missed-or-late-periods/"],
  ["NHS · Heavy periods","https://www.nhs.uk/conditions/heavy-periods/"],
  ["NHS · Doing a pregnancy test","https://www.nhs.uk/pregnancy/trying-for-a-baby/doing-a-pregnancy-test/"],
  ["NHS · Bleeding between periods or after sex","https://www.nhs.uk/symptoms/vaginal-bleeding-between-periods-or-after-sex/"],
  ["NHS · Bleeding after menopause","https://www.nhs.uk/symptoms/post-menopausal-bleeding/"],
  ["NHS · Ectopic pregnancy symptoms","https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/"],
  ["Oxford University Hospitals · Gynaecology triage (PDF)","https://www.ouh.nhs.uk/media/xgvpfhgg/104058triage.pdf"],
  ["ASRM · Evaluation of amenorrhea","https://www.asrm.org/practice-guidance/practice-committee-documents/current-evaluation-of-amenorrhea/"],
  ["ASRM · Fertility evaluation","https://www.asrm.org/practice-guidance/practice-committee-documents/fertility-evaluation-of-infertile-women-a-committee-opinion-2026"],
  ["ASRM · The change from PCOS to PMOS","https://www.asrm.org/news-and-events/asrm-news/latest-news/may-27-2026-pcos-is-now-pmos-understanding-the-name-change/"],
];

export default function MenstrualHealthBlog() {
  return (
    <BlogArticle id="menstrual-health" sources={sources} warningSection={4}>
      <GuideSection title="Your cycle and its rhythm">
        <p>A 28-day cycle is one example. Your own pattern matters. To count the length of a cycle, start on the first day of one period and count up to the start of the next.</p>
        <div className="cycle-example">
          <div><strong>1 March</strong>Period begins</div>
          <span>28 days</span>
          <div><strong>29 March</strong>Next period begins</div>
        </div>
        <p>This is an example. The next cycle may differ. Many adult cycles have <strong>21–35 days</strong> between starts, with <strong>2–7 days</strong> of bleeding.</p>
        <p>Age, breastfeeding and hormonal contraception can change the pattern. Record flow, pain and the impact on daily life as well as dates.</p>
      </GuideSection>

      <GuideSection title="Why periods can change">
        <ul>
          <li><strong>Life stage.</strong> Puberty, breastfeeding and perimenopause can change the rhythm.</li>
          <li><strong>Medicines.</strong> Hormonal contraception and some other medicines affect bleeding.</li>
          <li><strong>Energy and stress.</strong> Low food intake, major weight changes, intense exercise or stress may affect ovulation.</li>
          <li><strong>Hormone conditions.</strong> PMOS (formerly PCOS), thyroid disorders or high prolactin may contribute.</li>
          <li><strong>Bleeding conditions.</strong> Fibroids, polyps, adenomyosis or clotting problems may affect the flow.</li>
        </ul>
        <div className="guide-note">
          <strong>Missed a period?</strong>
          <p>Consider pregnancy first if it is possible. A negative test can be too early. Repeat after a few days and consult your doctor if a second test is negative but your period stays absent.</p>
        </div>
      </GuideSection>

      <GuideSection title="When to see a specialist">
        <div className="post-illustration">
          <img src={consult} alt="" loading="lazy" />
          <p>New, persistent or troublesome changes deserve a review. If you miss <strong>three periods in a row</strong>, arrange an assessment and check for pregnancy if it is possible.</p>
        </div>
        <ul>
          <li>An unpredictable pattern, especially when it is new or keeps recurring.</li>
          <li>Heavy or prolonged flow, including bleeding for more than seven days, flooding or disruption to daily life.</li>
          <li>Bleeding between periods or after intimacy.</li>
          <li>Worsening pain, tiredness or breathlessness.</li>
          <li>Bleeding after menopause, even a small amount or a single episode.</li>
        </ul>
        <p>For teenagers, no first period by age 15 also needs assessment.</p>
      </GuideSection>

      <GuideSection title="When to seek urgent help">
        <div className="post-alert">
          <h3>Rapid or heavy bleeding</h3>
          <p>Soaking a full pad every hour repeatedly needs urgent assessment. If you feel dizzy, faint or breathless, or have chest pain, <strong>go to emergency care now.</strong></p>
          <h3>A missed period, bleeding and pelvic pain</h3>
          <p>This combination needs <strong>urgent same-day review</strong> if pregnancy is possible, even without a positive pregnancy test.</p>
          <h3>Severe pain, fainting or collapse</h3>
          <p>Seek emergency care now, especially with possible pregnancy, one-sided pain or shoulder-tip pain. Do not drive yourself.</p>
          <p><strong>Call emergency services if severely unwell. Do not wait for an online reply.</strong></p>
        </div>
        <p>These examples do not cover every symptom.</p>
      </GuideSection>

      <GuideSection title="What happens at a clinic visit">
        <p>Your doctor will ask about dates, flow, pain, medicines and the possibility of pregnancy. Bring previous reports and a list of medicines.</p>
        <ul>
          <li><strong>Pregnancy test.</strong> Usually the first check if pregnancy is possible.</li>
          <li><strong>Blood tests.</strong> A blood count, thyroid or prolactin tests may be appropriate.</li>
          <li><strong>Examination or scan.</strong> Guided by your symptoms, age, findings and consent.</li>
        </ul>
      </GuideSection>

      <GuideSection title="Care and pregnancy plans">
        <div className="post-illustration">
          <img src={support} alt="" loading="lazy" />
          <p>Care may address hormone disorders, anaemia or a source of bleeding. Nutrition, sleep, appropriate activity and support for stress or eating concerns may help.</p>
        </div>
        <p>Follow-up looks at your symptoms and health as well as dates.</p>
        <div className="guide-note">
          <strong>Trying for pregnancy?</strong>
          <p>With irregular or absent cycles, consult a specialist early. Ovulation may be less predictable, and assessment need not wait for the usual infertility timeline.</p>
        </div>
      </GuideSection>

      <GuideSection title="Keeping a cycle journal">
        <div className="post-illustration">
          <img src={calendar} alt="" loading="lazy" />
          <p>A simple cycle journal can help you explain what has changed. Bring your records to a consultation. Seek care sooner for warning signs.</p>
        </div>
        <ul>
          <li><strong>Dates.</strong> First and last bleeding days and the gap between starts.</li>
          <li><strong>Flow.</strong> Product changes, leaking, clots and unexpected spotting.</li>
          <li><strong>Impact.</strong> Pain, fatigue and effects on work, sleep or daily life.</li>
        </ul>
      </GuideSection>
    </BlogArticle>
  );
}
