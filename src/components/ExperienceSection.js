import React from "react";
import { Link } from "react-router-dom";
import { FiCalendar, FiClock, FiMapPin } from "react-icons/fi";
import "./ExperienceSection.css";

export default function ExperienceSection() {
  return (
    <section className="visit-band">
      <div className="clinic-wrap">
        <div>
          <h2>Where Hope Meets Its Path</h2>
          <p><FiClock /> Mon–Sat, 8 am–9 pm · Sunday by appointment</p>
        </div>
        <div className="clinic-actions">
          <Link className="clinic-action" to="/book-appointment"><FiCalendar /> Book an appointment</Link>
          <Link className="clinic-link" to="/Contact"><FiMapPin /> View location</Link>
        </div>
      </div>
    </section>
  );
}
