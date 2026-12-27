import React from "react";
import DoctorVideos from "./DoctorVideos";

const videos = [
  { url: "https://www.youtube.com/embed/zC8rbKGsZ-E?si=bThzDV9bmbh6q_73", title: "Think Health Checkups Are Only for Sugar & BP" },
  { url: "https://www.youtube.com/embed/PrIZ4md9c3o?si=_qJXbRBiBhtDOCKV", title: "That small bulge you're ignoring today could become tomorrow surgical emergency" },
  { url: "https://www.youtube.com/embed/ZqIqkz-e3kQ", title: "Diabetic Foot Essential Tips for Prevention and Care" },
  { url: "https://www.youtube.com/embed/mY25sY26Ztc", title: "Fatty Liver Risks, Prevention & Treatment" },
  { url: "https://www.youtube.com/embed/uuWYyEUjrkw", title: "Surgery Preparation: Essential Steps" },
  { url: "https://www.youtube.com/embed/OVkNXEgbhFE", title: "Why Is Cancer Rising in Young People?" },
];

export default function KarthikTestimonials() {
  return <DoctorVideos videos={videos} />;
}
