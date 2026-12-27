import React from "react";
import { reproductiveMedicine } from "../data/specialties";
import { anithaExperience } from "../data/doctors";
import SpecialtyPage from "./SpecialtyPage";
import "./ReproductiveMedicine.css";

const department = {
  ...reproductiveMedicine,
  introduction: "Explore fertility assessments, treatment options and family planning with Dr. Anitha A Manoj.",
  about: "At Sukam Speciality and Fertility Clinic, our Fertility Care team provides empathetic, science-driven solutions to help couples on their parenthood journey. We offer personalized, evidence-based reproductive treatments with high success rates.",
  expertise: [
    anithaExperience + " Years of Experience",
    "Infertility evaluation and treatment",
    "High-risk pregnancy care",
    "PCOS, fibroids, and endometriosis",
    "Menstrual and hormonal disorders",
    "Laparoscopic gynecologic surgeries",
  ],
  benefits: [
    ["Evidence-Based Treatments", "Fertility plans crafted from the latest advancements in reproductive science."],
    ["Couple-Centered Approach", "Supportive counseling and diagnosis for both partners, emotionally and medically."],
    ["Advanced IVF & IUI", "High-tech labs and procedures designed for safety and higher success outcomes."],
    ["End-to-End Support", "From consultation to conception, we're with you every step of the way."],
  ],
};

export default function ReproductiveMedicine() {
  return <SpecialtyPage department={department} />;
}
