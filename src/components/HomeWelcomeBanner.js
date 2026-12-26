import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import reception from "../assets/responsive/clinic-reception.webp";
import "./HomeWelcomeBanner.css";

export default function HomeWelcomeBanner() {
  return (
    <section id="exceptional-care" className="care-story clinic-block">
      <div className="clinic-wrap">
        <div className="care-frame">
          <img src={reception} loading="lazy" alt="Reception at Sukam Clinic" />
          <div><strong>38+</strong> years of combined experience</div>
        </div>
        <div>
          <span className="clinic-eyebrow"><FiMapPin /> Katriguppe, Bengaluru</span>
          <h2 className="clinic-title">Care with <span>Devotion</span></h2>
          <p className="clinic-copy">At Sukam Clinic, your visit starts with a conversation. Tell us what’s worrying you, ask questions and take time to understand your options.</p>
          <p className="clinic-copy">Dr. Manoj Karthik S leads our surgical care. Dr. Anitha A Manoj works with women and families on gynaecological concerns, pregnancy and fertility.</p>
          <div className="clinic-actions">
            <Link className="clinic-action" to="/about">About our clinic <FiArrowRight /></Link>
            <Link className="clinic-link" to="/book-appointment">Book a visit <FiArrowRight /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
