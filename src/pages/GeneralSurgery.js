import React from "react";
import { Link } from "react-router-dom";
import { FiArrowDown, FiCalendar, FiChevronRight } from "react-icons/fi";
import { appointmentPath } from "../data/doctors";
import operatingRoom from "../assets/responsive/operating-room.webp";
import { generalSurgery } from "../data/specialties";
import SpecialtyPage from "./SpecialtyPage";
import "./GeneralSurgery.css";

const department = {
  ...generalSurgery,
  about: "At Sukam Speciality and Fertility Clinic, our General Surgery department delivers precision-based care using minimally invasive techniques, modern tools, and compassionate expertise. We prioritize safe outcomes and faster recovery for every patient.",
  expertise: [
    "22+ Years of Surgical Experience",
    "Laparoscopic surgeries (gallbladder, appendix, hernia)",
    "Anorectal procedures (piles, fissure, fistula)",
    "Thyroid and breast surgeries",
    "Gastrointestinal surgeries",
    "Surgical emergencies",
  ],
  benefits: [
    ["Expert Surgeons", "Certified professionals with years of advanced surgical experience."],
    ["Advanced Tools", "Equipped with the latest laparoscopic and diagnostic technologies."],
    ["Personalized Care", "Tailored recovery plans with hands-on pre & post-operative support."],
    ["Hygienic Facility", "Modern infrastructure that ensures patient safety and comfort."],
  ],
};

function SurgeryHero({ doctor }) {
  return (
    <div className="surgery-intro">
      <img src={operatingRoom} alt="" />
      <div className="specialty-width">
        <nav aria-label="Breadcrumb">
          <Link to="/">Home</Link><FiChevronRight /><Link to="/services">Specialties</Link>
        </nav>
        <h1>General Surgery</h1>
        <p>Meet {doctor.name} to discuss your symptoms, surgical options and recovery.</p>
        <div className="surgery-actions">
          <Link className="specialty-cta" to={appointmentPath(doctor.id)}>
            <FiCalendar /> Book an appointment
          </Link>
          <a href="#treatment-directory">Explore treatments <FiArrowDown /></a>
        </div>
      </div>
    </div>
  );
}

export default function GeneralSurgery() {
  return <SpecialtyPage department={department} Hero={SurgeryHero} />;
}
