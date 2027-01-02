import React, { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiBookOpen, FiCalendar, FiChevronDown, FiChevronRight } from "react-icons/fi";
import { specialties } from "../data/specialties";
import { doctors, appointmentPath } from "../data/doctors";
import ArticleReader from "../components/ArticleReader";
export { GuideSection } from "../components/ArticleReader";

const topics = new Map();
for (const department of specialties) {
  for (const topic of Object.values(department.groups).flat()) {
    topics.set(topic.link.toLowerCase(), { topic, department });
  }
}

function useTopic() {
  const { pathname } = useLocation();
  return topics.get(pathname.replace(/\/+$/, "").toLowerCase());
}

function GuideHeader({ title }) {
  const { topic, department } = useTopic();
  const doctor = doctors.find(item => item.id === department.doctorId);
  return (
    <div className={"guide-intro " + department.titleClass}>
      <div className="guide-width">
        <div>
          <nav aria-label="Breadcrumb">
            <Link to="/services">Specialities</Link><FiChevronRight aria-hidden="true" />
            <Link to={department.link}>{department.title}</Link>
          </nav>
          <h1>{title}</h1>
          <div className="guide-consult">
            <Link to={"/doctor-profile/" + doctor.id}>
              <img alt="" src={doctor.avatar} width="46" height="46" />
              <span>{doctor.name}<small>{doctor.role}</small></span>
            </Link>
            <Link className="guide-book" to={appointmentPath(doctor.id)}><FiCalendar /> Book an appointment</Link>
          </div>
        </div>
        <div className="guide-art"><img src={topic.img} alt="" /></div>
      </div>
    </div>
  );
}

function KnowledgeCheck({ questions }) {
  const [answers, setAnswers] = useState({});
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const current = questions[index];
  const count = questions.length;
  const correct = questions.filter((q, i) => answers[i] === q.answer).length;
  const heading = useRef(null);

  function moveTo(next) {
    setIndex(next);
    heading.current.focus();
  }

  return (
    <details className="guide-check">
      <summary><FiBookOpen /> Check your understanding <small>{count} questions</small><FiChevronDown /></summary>
      <div className="check-body">
        <h3 tabIndex={-1} ref={heading} aria-live="polite">
          {finished ? correct + " of " + count + " correct" : "Question " + (index + 1) + " of " + count}
        </h3>
        {finished ? (
          <>
            <button type="button" onClick={() => { setAnswers({}); setFinished(false); moveTo(0); }}>Try again</button>
            <ol>
              {questions.map((item, i) => (
                <li key={i}>
                  <strong>{item.question}</strong>
                  <p>{answers[i] === item.answer ? "Correct" : "Incorrect"} — You chose {answers[i]}</p>
                  {answers[i] !== item.answer && <p>Correct answer: {item.answer}</p>}
                </li>
              ))}
            </ol>
          </>
        ) : (
          <>
            <progress aria-label="Questions answered" max={count} value={Object.keys(answers).length} />
            <fieldset key={index}>
              <legend>{current.question}</legend>
              {current.options.map((option, i) => (
                <label key={i}>
                  <input type="radio" name="answer" checked={answers[index] === option}
                    onChange={() => setAnswers({ ...answers, [index]: option })} />
                  {option}
                </label>
              ))}
            </fieldset>
            <div>
              <button type="button" disabled={!index} onClick={() => moveTo(index - 1)}><FiArrowLeft /> Previous</button>
              <button type="button" disabled={answers[index] === undefined} onClick={() => {
                if (index + 1 < count) moveTo(index + 1);
                else { setFinished(true); heading.current.focus(); }
              }}>{index + 1 === count ? "See results" : "Next"} <FiArrowRight /></button>
            </div>
          </>
        )}
      </div>
    </details>
  );
}


export default function TreatmentGuide({ title, questions, children }) {
  const { department } = useTopic();
  return (
    <div className={"treatment-guide " + department.titleClass}>
      <GuideHeader title={title} />
      <ArticleReader endTitle="Check your understanding" endContent={
        <>
          <KnowledgeCheck questions={questions} />
          <Link className="guide-return" to={department.link}><FiArrowLeft /> All {department.title} topics</Link>
        </>
      }>
        {children}
      </ArticleReader>
    </div>
  );
}
