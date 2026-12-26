import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiAward, FiBookOpen, FiCalendar, FiMessageCircle } from "react-icons/fi";
import { doctors, appointmentPath } from "../data/doctors";
import { specialties } from "../data/specialties";
import "./FertilityExperts.css";

export function DoctorCards({ filter }) {
  return (
    <div className="consultant-grid">
      {doctors.filter(doctor => !filter || doctor.specialties.includes(filter)).map(doctor => (
        <article className={"consultant-card " + doctor.id} key={doctor.id}>
          <div className="consultant-cover">
            <div>
              <span><FiAward /> {doctor.years} years of experience</span>
              <h3><Link to={"/doctor-profile/" + doctor.id}>{doctor.name}</Link></h3>
              <p>{doctor.focus}</p>
            </div>
            <img src={doctor.headshot} alt="" width="600" height="600" loading="lazy" />
          </div>
          <div className="consultant-details">
            <p><FiBookOpen aria-label="Qualifications" />{doctor.qualification}</p>
            <p><FiMessageCircle aria-label="Languages" />{doctor.languages.join(", ")}</p>
          </div>
          <div className="consultant-links">
            <Link to={"/doctor-profile/" + doctor.id}>View profile <FiArrowRight /></Link>
            <Link className="consultant-book" to={appointmentPath(doctor.id)}>
              <FiCalendar /> Book appointment
            </Link>
          </div>
          {doctor.calendar ? (
            <a className="consultant-calendar" href={doctor.calendar} target="_blank" rel="noopener noreferrer">
              Check available slots on Eka Care
            </a>
          ) : (
            <a className="consultant-calendar" href="https://wa.me/919108108980" target="_blank" rel="noopener noreferrer">
              Ask about availability on WhatsApp
            </a>
          )}
        </article>
      ))}
    </div>
  );
}

export default function FertilityExperts() {
  const [filter, setFilter] = useState(null);
  return (
    <section id="fertility-experts" className="experts-section">
      <h2>Meet our doctors</h2>
      <div className="consultant-filters" role="group" aria-label="Filter doctors by specialty">
        {[null, ...specialties].map(specialty => (
          <button key={specialty?.title || "All"} aria-pressed={filter === specialty}
            onClick={() => setFilter(specialty)}>
            {specialty?.title || "All"}
          </button>
        ))}
      </div>
      <DoctorCards filter={filter} />
    </section>
  );
}
