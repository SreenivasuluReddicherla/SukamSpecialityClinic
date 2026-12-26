import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiMinus, FiPlus } from "react-icons/fi";
import "./FAQ.css";

const questions = [
  ["When can I visit the clinic?", "We’re open Monday to Saturday from 8 am to 9 pm. Sunday visits are by appointment. Specialist consultation hours vary, so please call to confirm your doctor’s timing.", "/Contact", "Contact the clinic"],
  ["How do I book an appointment?", "Choose your doctor and a convenient time for a call, then send the request through WhatsApp. The clinic will contact you to confirm your appointment.", "/book-appointment", "Request an appointment"],
  ["Can I get a second opinion before surgery?", "Yes. You can discuss a proposed surgery and your questions with Dr. Manoj Karthik S.", "/doctor-profile/dr-manoj-karthik", "View doctor profile"],
  ["What surgical consultations do you offer?", "You can consult us about hernias, gallbladder conditions, piles, fissures, varicose veins, thyroid and breast concerns, and foot ulcers.", "/services/surgery", "Explore General Surgery"],
  ["Which women’s health services are available?", "We offer consultations for menstrual irregularities, PCOS, menopause, pregnancy care and other gynaecological concerns.", "/services/gynecology", "Explore women’s health"],
  ["Is ultrasound scanning available at the clinic?", "Yes, basic ultrasound scanning is available as part of diagnostic and antenatal care."],
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="visit-faq clinic-block">
      <div className="clinic-wrap">
        <div>
          <h2 className="clinic-title">Frequently Asked Questions</h2>
          <p>Have another question about your visit?</p>
          <Link className="clinic-action" to="/Contact">Get in touch <FiArrowRight /></Link>
        </div>
        <div className="visit-questions">
          {questions.map(([question, answer, link, label], i) => (
            <div className="visit-question" key={question}>
              <h3>
                <button aria-expanded={open === i} aria-controls={"answer-" + i}
                  onClick={() => setOpen(open === i ? null : i)}>
                  {question}{open === i ? <FiMinus /> : <FiPlus />}
                </button>
              </h3>
              <div id={"answer-" + i} hidden={open !== i}>
                {answer}
                {link && <div><Link to={link} className="clinic-link">{label} <FiArrowRight /></Link></div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
