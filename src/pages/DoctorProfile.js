import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft, FiArrowRight, FiArrowUpRight, FiAward, FiCalendar, FiCheck,
  FiChevronRight, FiMessageCircle, FiPhone,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { doctors, appointmentPath } from "../data/doctors";
import KarthikTestimonials from "../components/KarthikTestimonials";
import AnithaTestimonials from "../components/AnithaTestimonials";
import "./DoctorProfile.css";

export default function DoctorProfile() {
  const { doctorId } = useParams();
  const doctor = doctors.find(item => item.id === doctorId);
  if (!doctor) {
    return <div className="profile-missing"><h1>Doctor not found</h1><Link to="/appointment">View all doctors</Link></div>;
  }
  const treatments = doctor.specialties.flatMap(item => Object.values(item.groups).flat());
  const topics = doctor.topics.map(link => treatments.find(item => item.link === link));

  return (
    <div className={"profile-page " + doctor.id}>
      <div className="profile-hero">
        <div className="profile-width">
          <div className="profile-copy">
            <Link className="profile-back" to="/appointment"><FiArrowLeft /> All doctors</Link>
            <h1>{doctor.name}</h1>
            <p className="profile-role">{doctor.role}</p>
            <p className="profile-degree">{doctor.qualification}</p>
            <div className="profile-facts">
              <span><FiAward /> {doctor.years} years of experience</span>
              <span><FiMessageCircle /> {doctor.languages.join(", ")}</span>
            </div>
            <div className="profile-actions">
              <Link className="profile-book" to={appointmentPath(doctor.id)}>
                <FiCalendar /> Book an appointment
              </Link>
              <a href="tel:+919108108980"><FiPhone /> Call</a>
              <a href="https://wa.me/919108108980" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
            {doctor.calendar && (
              <a className="profile-calendar" href={doctor.calendar} target="_blank" rel="noopener noreferrer">
                Check available slots on Eka Care <FiArrowUpRight />
              </a>
            )}
          </div>
          <picture className="profile-portrait">
            <source media="(max-width: 760px)" srcSet={doctor.headshot} />
            <img src={doctor.portrait} alt={doctor.name} fetchPriority="high" />
          </picture>
        </div>
      </div>
      <div className="profile-width">
        <div className="profile-overview">
          <section>
            <h2>About {doctor.shortName}</h2>
            <p>{doctor.about}</p>
            <div className="profile-specialties">
              {doctor.specialties.map(item => (
                <Link key={item.link} to={item.link}>{item.title} <FiArrowRight /></Link>
              ))}
            </div>
          </section>
          <section>
            <h2>Areas of expertise</h2>
            <ul>
              {doctor.expertise.map(text => (
                <li key={text}><FiCheck aria-hidden="true" /> {text}</li>
              ))}
            </ul>
          </section>
        </div>
        <section className="profile-topics">
          <h2>Conditions & treatments</h2>
          <div>
            {topics.map(item => (
              <Link key={item.link} to={item.link}>
                <img loading="lazy" src={item.img} width="48" height="48" alt="" />
                {item.title}<FiChevronRight />
              </Link>
            ))}
          </div>
        </section>
        {doctor.id === "dr-manoj-karthik" ? <KarthikTestimonials /> : <AnithaTestimonials />}
      </div>
    </div>
  );
}
