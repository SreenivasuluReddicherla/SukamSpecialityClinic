import pregnancy from "../assets/responsive/journal/pregnancy.webp";
import periods from "../assets/responsive/journal/periods.webp";
import calendar from "../assets/blog1.jpg";
import thyroid from "../assets/blog2.png";
import freezing from "../assets/blog3.jpg";
import hernia from "../assets/blog4.jpg";
import { doctors } from "./doctors";

const anitha = doctors.find(doctor => doctor.id === "dr-anitha-a-manoj");
const manoj = doctors.find(doctor => doctor.id === "dr-manoj-karthik");

export const articles = [
  {
    id: "high-risk-pregnancy", title: "High-risk pregnancy", topic: "Pregnancy", theme: "rose",
    summary: "Which warning signs need immediate care? Learn what to watch for during pregnancy and after birth.",
    image: pregnancy, doctor: anitha, illustrated: true,
  },
  {
    id: "menstrual-health", title: "Understanding menstrual health", topic: "Menstrual health", theme: "plum",
    summary: "Get to know your cycle, track changes and find out when to see a doctor about irregular periods.",
    image: periods, doctor: anitha, illustrated: true,
  },
  {
    id: "hernia-awareness", title: "Understanding hernias", topic: "General surgery", theme: "blue",
    summary: "What a new bulge can mean, how hernias are diagnosed and what recovery involves.",
    image: hernia, doctor: manoj, date: "26 Mar 2025",
  },
  {
    id: "egg-freezing", title: "A guide to egg freezing", topic: "Fertility", theme: "plum",
    summary: "Explore the steps of fertility preservation, from your first consultation to storage.",
    image: freezing, doctor: anitha, date: "24 Mar 2025",
  },
  {
    id: "thyroid-fertility", title: "Thyroid health and fertility", topic: "Fertility", theme: "plum",
    summary: "How thyroid disorders can affect your menstrual cycle, fertility and pregnancy.",
    image: thyroid, doctor: anitha, date: "22 Mar 2025",
  },
  {
    id: "Blog1IrregularMenstruation", title: "Understanding irregular menstruation", topic: "Menstrual health", theme: "rose",
    summary: "Types of irregular periods, common causes and what to expect during an evaluation.",
    image: calendar, doctor: anitha,
  },
];
