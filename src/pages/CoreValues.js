import React from "react";
import "./CoreValues.css";

import { FiHeart, FiAward, FiShield, FiUser, FiBookOpen, FiUsers } from "react-icons/fi";

const values = [
  [FiHeart, "Compassion", "We listen and treat you with dignity."],
  [FiAward, "Clinical excellence", "We keep our skills and treatment methods up to date."],
  [FiShield, "Integrity", "We discuss your options honestly."],
  [FiUser, "Individual care", "We plan care around your needs and preferences."],
  [FiBookOpen, "Patient education", "We explain your treatment so you can make informed choices."],
  [FiUsers, "Lasting relationships", "We take time to get to know you at each visit."],
];

export default function CoreValues() {
  return (
    <section className="core-values-vision-container">
      <div className="core-values">
        <h2 className="clinic-title">Our Core Values</h2>
        <div className="core-values-grid">
          {values.map(([Icon, title, text]) => (
            <div key={title} className="core-value-card">
              <Icon aria-hidden="true" />
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
