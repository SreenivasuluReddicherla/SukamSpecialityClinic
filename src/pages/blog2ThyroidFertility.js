import React from "react";
import BlogArticle from "../components/BlogArticle";
import { GuideSection } from "../components/ArticleReader";

export default function ThyroidFertilityBlog() {
  return (
    <BlogArticle id="thyroid-fertility">
      <GuideSection title="The thyroid and your health">
        <p>
          Tucked at the base of your neck, the thyroid gland may be small in size but plays a monumental role in a woman’s reproductive journey.
          It controls your metabolism, menstrual cycle, ovulation, and even the brain development of your baby during pregnancy.
        </p>
        <p>
          Yet, millions of women suffer in silence from undiagnosed thyroid dysfunctions — leading to irregular periods, fertility issues, pregnancy complications, and even miscarriages.
        </p>
      </GuideSection>

      <GuideSection title="What does the thyroid do?">
        <p>The thyroid gland produces:</p>
        <ul>
          <li>T3 (Triiodothyronine)</li>
          <li>T4 (Thyroxine)</li>
          <li>Controlled by TSH (Thyroid Stimulating Hormone)</li>
        </ul>
        <p>These regulate:</p>
        <ul>
          <li>Metabolism and temperature</li>
          <li>Menstrual cycles and ovulation</li>
          <li>Brain development in fetus</li>
        </ul>
      </GuideSection>

      <GuideSection title="Common thyroid disorders">
        <div className="guide-table" role="region" tabIndex={0} aria-label="Common thyroid disorders">
          <table>
            <thead>
              <tr><th>Type</th><th>Description</th><th>Reproductive Impact</th></tr>
            </thead>
            <tbody>
              <tr><td>Hypothyroidism</td><td>Underactive thyroid</td><td>Irregular cycles, miscarriages</td></tr>
              <tr><td>Hyperthyroidism</td><td>Overactive thyroid</td><td>Cycle disturbance, pregnancy risk</td></tr>
              <tr><td>Subclinical Hypothyroidism</td><td>Normal T4, raised TSH</td><td>Fertility may suffer subtly</td></tr>
              <tr><td>Postpartum Thyroiditis</td><td>After delivery</td><td>Mood swings, affects breastfeeding</td></tr>
              <tr><td>Autoimmune Thyroid</td><td>Hashimoto’s / Graves’</td><td>Infertility, high-risk pregnancy</td></tr>
            </tbody>
          </table>
        </div>
      </GuideSection>

      <GuideSection title="How fertility can be affected">
        <ul>
          <li>Irregular or absent ovulation</li>
          <li>Egg quality & luteal defects</li>
          <li>Fatigue and low libido</li>
          <li>Increased miscarriage risk</li>
        </ul>
        <p><strong>Even TSH levels between 2.5 and 4.5 can reduce fertility.</strong></p>
      </GuideSection>

      <GuideSection title="Thyroid health in pregnancy">
        <ul>
          <li>Baby’s brain needs maternal T3/T4 in early weeks</li>
          <li>Uncontrolled hypothyroidism → miscarriage, IUGR, pre-eclampsia</li>
          <li>Hyperthyroidism → fetal tachycardia, low birth weight</li>
        </ul>
      </GuideSection>

      <GuideSection title="Tests at the clinic">
        <ul>
          <li>TSH, Free T3, Free T4</li>
          <li>Anti-TPO & Anti-thyroglobulin antibodies</li>
          <li>Thyroid ultrasound (if needed)</li>
        </ul>
      </GuideSection>

      <GuideSection title="Treatment options">
        <div className="guide-table" role="region" tabIndex={0} aria-label="Treatment options">
          <table>
            <thead>
              <tr><th>Condition</th><th>Management</th></tr>
            </thead>
            <tbody>
              <tr><td>Mild TSH Elevation</td><td>Lifestyle or low-dose thyroxine</td></tr>
              <tr><td>Planning Pregnancy</td><td>Keep TSH &lt; 2.5</td></tr>
              <tr><td>Pregnancy + Thyroid</td><td>Monthly adjustment & monitoring</td></tr>
              <tr><td>Autoimmune Thyroid</td><td>Antibody checks, immune balance</td></tr>
              <tr><td>Postpartum Thyroiditis</td><td>Nutrition + mood support</td></tr>
            </tbody>
          </table>
        </div>
        <ul>
          <li>Nutrition + yoga-based plans</li>
          <li>Stress relief + cycle tracking</li>
          <li>Postpartum care for mother & baby</li>
        </ul>
      </GuideSection>

      <GuideSection title="Patient experiences">
        <p><strong>Divya, 32:</strong> “Didn’t know thyroid was the reason for my irregular periods. Now, my cycles are normal and I’m trying to conceive.”</p>
        <p><strong>Haritha, 36:</strong> “TSH of 3.8 was considered ‘normal’ elsewhere. Sukam brought it below 2.5 and I conceived within 3 months.”</p>
      </GuideSection>

      <GuideSection title="What to discuss with your doctor">
        <p>
          If you’re struggling with irregular periods, infertility, or miscarriages — don’t overlook your thyroid.
          At Sukam Speciality Clinic, we blend reproductive medicine, endocrinology, and holistic care to restore balance.
        </p>
      </GuideSection>
    </BlogArticle>
  );
}
