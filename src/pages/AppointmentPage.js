import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiMapPin, FiPhone } from "react-icons/fi";
import { DoctorCards } from "../components/FertilityExperts";
import "./AppointmentPage.css";

export default function AppointmentPage() {
  return (
    <div className="doctors-page">
      <div className="doctors-intro">
        <Link to="/Contact"><FiMapPin /> Sukam Clinic · Katriguppe, Bengaluru</Link>
        <h1>Meet our doctors</h1>
        <p>Explore each doctor’s specialties and languages, or book a consultation directly.</p>
      </div>
      <DoctorCards />
      <div className="doctors-help">
        <div>
          <h2>Unsure which doctor to see?</h2>
          <p>Our team can help you choose a specialist for your visit.</p>
        </div>
        <a href="tel:+918108108310"><FiPhone /> +91 81081 08310</a>
        <Link to="/book-appointment">Request a callback <FiArrowRight /></Link>
      </div>
    </div>
  );
}
