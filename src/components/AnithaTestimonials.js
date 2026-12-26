import React from "react";
import DoctorVideos from "./DoctorVideos";

const videos = [
  { url: "https://www.youtube.com/embed/AE8Z-0N8Lzc", title: "Fertile Window Explained: When are you most Likely to Conceive?" },
  { url: "https://www.youtube.com/embed/sirKxcCdx9k", title: "What is Recurrent Pregnancy Loss, causes and its treatment" },
  { url: "https://www.youtube.com/embed/ajhkuQssQ10", title: "Bleeding in Early Pregnancy? Here’s What You Need to Know" },
  { url: "https://www.youtube.com/embed/x2OoRzyGFvc", title: "Pregnancy Symptoms: When to Test & What to Expect!" },
  { url: "https://www.youtube.com/embed/r4pWeOBpeb8", title: "Menstrual Hygiene Essential Care for Health & Comfort" },
  { url: "https://www.youtube.com/embed/RkbK9A9E3R0", title: "Cervical Cancer: What Every Woman Must Know!" },
  { url: "https://www.youtube.com/embed/pqnmhJwXM1Y", title: "Is White Discharge (Leucorrhoea) Worrying You? Here's What You Need to Know!" },
];

export default function AnithaTestimonials() {
  return <DoctorVideos videos={videos} />;
}
