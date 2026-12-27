import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCalendar, FiMapPin } from "react-icons/fi";
import { doctors } from "../data/doctors";
import reception from "../assets/responsive/clinic-interior.webp";
import manoj from "../assets/responsive/founder-manoj.webp";
import anitha from "../assets/responsive/founder-anitha.webp";
import CoreValues from "./CoreValues";
import ExperienceSection from "../components/ExperienceSection";
import "./AboutUs.css";

const founders = [
  {
    id: "dr-manoj-karthik",
    portrait: manoj,
    quote: "Patients don’t come to us for stitches and scars. They come to us for solutions...",
  },
  {
    id: "dr-anitha-a-manoj",
    portrait: anitha,
    quote: "Whether it’s bringing a new life into this world or helping a woman understand her own body — I treat every case as personal. Because it is.",
  },
];

export default function AboutUs() {
  return (
    <div className="sukam-about">
      <section className="about-intro clinic-block">
        <div className="clinic-wrap">
          <div>
            <span className="clinic-eyebrow"><FiMapPin /> Katriguppe, Bengaluru</span>
            <h1 className="clinic-title">About Sukam Clinic</h1>
            <p className="clinic-copy">Sukam Speciality and Fertility Clinic brings general surgery, women’s health and fertility care together in one neighbourhood clinic.</p>
            <p className="clinic-copy">Our founders, Dr. Manoj Karthik S and Dr. Anitha A Manoj, bring more than 40+ years of combined experience to their work with families in Bengaluru.</p>
            <div className="clinic-actions">
              <Link className="clinic-action" to="/book-appointment"><FiCalendar /> Book a visit</Link>
              <Link className="clinic-link" to="/services">Our services <FiArrowRight /></Link>
            </div>
          </div>
          <img src={reception} alt="Inside the reception and waiting area at Sukam Clinic" />
        </div>
      </section>
      <section className="clinic-wrap clinic-block about-founders">
        <h2 className="clinic-title">Founders &amp; Directors</h2>
        {founders.map(({ id, portrait, quote }) => {
          const doctor = doctors.find(item => item.id === id);
          return (
            <article key={doctor.id}>
              <img src={portrait} alt={doctor.name} loading="lazy" />
              <div>
                <h3>{doctor.name}</h3>
                <strong>{doctor.role}</strong>
                <p>{doctor.qualification} · {doctor.years} years of experience</p>
                <blockquote>“{quote}”</blockquote>
                <Link className="clinic-link" to={"/doctor-profile/" + doctor.id}>
                  View profile <FiArrowRight />
                </Link>
              </div>
            </article>
          );
        })}
      </section>
      <div className="about-vision">
        <div className="clinic-wrap">
          <h2 className="clinic-title">Our vision</h2>
          <p>We aim to make compassionate, evidence-based surgery, women’s healthcare and fertility care accessible to families in Bengaluru.</p>
        </div>
      </div>
      <CoreValues />
      <ExperienceSection />
    </div>
  );
}
