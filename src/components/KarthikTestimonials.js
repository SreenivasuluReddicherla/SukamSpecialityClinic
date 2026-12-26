import React from "react";
import DoctorVideos from "./DoctorVideos";

const videos = [
  { url: "https://www.youtube.com/embed/CXDszX8-P-o", title: "Hernia Explained from Formation to Treatment" },
  { url: "https://www.youtube.com/embed/ccR62nPk8PM", title: "Swelling (Cysts) on the Body Explained Causes, Types and Treatment Options" },
  { url: "https://www.youtube.com/embed/ZqIqkz-e3kQ", title: "Diabetic Foot Essential Tips for Prevention and Care" },
  { url: "https://www.youtube.com/embed/mY25sY26Ztc", title: "Fatty Liver Risks, Prevention & Treatment" },
  { url: "https://www.youtube.com/embed/uuWYyEUjrkw", title: "Surgery Preparation: Essential Steps" },
  { url: "https://www.youtube.com/embed/OVkNXEgbhFE", title: "Why Is Cancer Rising in Young People?" },
];

export default function KarthikTestimonials() {
  return <DoctorVideos videos={videos} />;
}
