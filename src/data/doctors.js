import manoj from "../assets/responsive/manoj-karthik.webp";
import anitha from "../assets/responsive/anitha-manoj.webp";
import manojHeadshot from "../assets/responsive/manoj-karthik-headshot.webp";
import anithaHeadshot from "../assets/responsive/anitha-manoj-headshot.webp";
import manojAvatar from "../assets/responsive/manoj-karthik-avatar.webp";
import anithaAvatar from "../assets/responsive/anitha-manoj-avatar.webp";
import { generalSurgery, obstetrics, reproductiveMedicine } from "./specialties";

export const anithaExperience = "19+";
export const languages = ["English", "Kannada", "Tamil", "Telugu", "Hindi"];

export const doctors = [
  {
    id: generalSurgery.doctorId,
    name: "Prof. Dr. Manoj Karthik S",
    shortName: "Dr. Manoj Karthik",
    role: "Senior Consultant Surgeon",
    focus: "General, laparoscopic and endoscopic surgery",
    qualification: "MBBS, MS (Gen Surg), FMAS, PGDHE",
    years: "22+",
    languages,
    portrait: manoj,
    headshot: manojHeadshot,
    avatar: manojAvatar,
    specialties: [generalSurgery],
    calendar: "https://www.eka.care/doctor/dr-manoj-karthik-general-surgeon-bengaluru/calendar?cid=674933ac16f48e001dd639b6",
    about: "Prof. Dr. Manoj Karthik S specialises in laparoscopic and open surgery. During a consultation, he discusses your symptoms, explains the surgical options and helps you understand what to expect during recovery.",
    expertise: [
      "Laparoscopic surgery for gallstones, appendicitis and hernias",
      "Anorectal procedures for piles, fissures and fistulas",
      "Thyroid and breast surgery",
      "Gastrointestinal surgery",
      "Surgical emergencies",
    ],
    topics: ["/Hernia", "/GallStoneDisease", "/Appendicitis", "/Piles", "/AnalFissure", "/ThyroidSwelling"],
  },
  {
    id: obstetrics.doctorId,
    name: "Dr. Anitha A Manoj",
    shortName: "Dr. Anitha",
    role: "Senior Consultant Obstetrician & Gynaecologist",
    focus: "Fertility, high-risk pregnancy and women’s health",
    qualification: "MBBS, MS (OBG), FMAS, FRM",
    years: anithaExperience,
    languages,
    portrait: anitha,
    headshot: anithaHeadshot,
    avatar: anithaAvatar,
    specialties: [obstetrics, reproductiveMedicine],
    about: "Dr. Anitha A Manoj cares for women from adolescence through menopause. Her practice includes fertility consultations, pregnancy care and the management of menstrual and hormonal concerns.",
    expertise: [
      "Fertility assessment and treatment",
      "High-risk pregnancy care",
      "PCOS, fibroids and endometriosis",
      "Menstrual and hormonal disorders",
      "Laparoscopic gynaecological surgery",
    ],
    topics: ["/InfertilityInsights", "/HighRiskPregnancy", "/PCODPCOS", "/UterineFibroids", "/MenstrualIrregularities", "/MenarcheToMenopause"],
  },
];

export const appointmentPath = id => "/book-appointment?doctor=" + id;
