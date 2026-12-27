import React from "react";
import { obstetrics } from "../data/specialties";
import { anithaExperience } from "../data/doctors";
import SpecialtyPage from "./SpecialtyPage";
import "./ObstetricsGynaecology.css";

const department = {
  ...obstetrics,
  introduction: "Talk to Dr. Anitha A Manoj about pregnancy, childbirth, menstrual health or menopause.",
  about: "Our Obstetrics & Gynecology department at Sukam Speciality and Fertility Clinic is dedicated to women’s health across all stages of life—from adolescence to pregnancy, childbirth, and menopause. We blend compassionate care with modern treatments for every woman’s unique needs.",
  expertise: [
    anithaExperience + " Years of Experience",
    "Infertility evaluation and treatment",
    "High-risk pregnancy care",
    "PCOS, fibroids, and endometriosis",
    "Menstrual and hormonal disorders",
    "Laparoscopic gynecologic surgeries",
  ],
  benefits: [
    ["Holistic Women's Care", "Comprehensive health services tailored to each stage of a woman’s life."],
    ["Safe Pregnancy & Delivery", "Expert prenatal, birthing, and postnatal care in a nurturing environment."],
    ["Advanced Diagnostics", "Ultrasound, scans, and lab facilities ensure accurate and timely results."],
    ["Compassionate Team", "Female-friendly staff and gynecologists who listen, support, and guide."],
  ],
};

export default function ObstetricsGynaecology() {
  return <SpecialtyPage department={department} />;
}
