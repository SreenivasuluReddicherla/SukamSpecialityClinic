import surgery from "./surgery";
import gynecology from "./gynecology";
import fertility from "./fertility";
import surgeryPhoto from "../assets/responsive/service-1.webp";
import pregnancyPhoto from "../assets/responsive/service-2.webp";
import fertilityPhoto from "../assets/responsive/service-3.webp";

export const generalSurgery = {
  title: "General Surgery",
  description: "Consultations for general, laparoscopic and endoscopic surgery.",
  image: surgeryPhoto,
  doctorId: "dr-manoj-karthik",
  link: "/services/surgery",
  titleClass: "general-surgery",
  groups: surgery,
};

export const obstetrics = {
  title: "Obstetrics & Gynaecology",
  description: "Care for menstrual health, pregnancy, childbirth and menopause.",
  image: pregnancyPhoto,
  doctorId: "dr-anitha-a-manoj",
  link: "/services/gynecology",
  titleClass: "obstetrics-gynaecology",
  groups: gynecology,
};

export const reproductiveMedicine = {
  title: "Reproductive Medicine",
  description: "Fertility assessments and treatment options for individuals and couples.",
  image: fertilityPhoto,
  doctorId: "dr-anitha-a-manoj",
  link: "/services/pregnancy",
  titleClass: "reproductive-medicine",
  groups: fertility,
};

export const specialties = [generalSurgery, obstetrics, reproductiveMedicine];

const normalize = text => text.toLowerCase().replace(/[^a-z0-9]+/g, "");

export function matchesTreatment(item, query) {
  const term = normalize(query);
  return normalize(item.title).includes(term) || normalize(item.link).includes(term);
}
