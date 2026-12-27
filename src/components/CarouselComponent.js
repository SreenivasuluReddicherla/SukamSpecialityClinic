import React, { useRef, useState } from "react";
import { Carousel } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay, FiMaximize2, FiX } from "react-icons/fi";
import clinic from "../assets/web/web1.png";
import surgery from "../assets/web/web2.webp";
import womensHealth from "../assets/web/web3.webp";
import abdomen from "../assets/web/web4.jpg";
import delivery from "../assets/web/web5.jpg";
import { anithaExperience } from "../data/doctors";
import "./CarouselComponent.css";

const slides = [
  [clinic, "Sukam Clinic consultation hours for Dr. Anitha A Manoj and Prof. Dr. Manoj Karthik S", ""],
  [surgery, "Prof. Dr. Manoj Karthik S and his areas of surgical expertise", "dr-manoj-karthik"],
  [womensHealth, "Dr. Anitha A Manoj and her areas of expertise in fertility and maternity care", "dr-anitha-a-manoj"],
  [abdomen, "Common causes of abdominal pain with Prof. Dr. Manoj Karthik S", "dr-manoj-karthik"],
  [delivery, "Preparing for a normal delivery with Dr. Anitha A Manoj, " + anithaExperience + " years of experience", "dr-anitha-a-manoj"],
];

function BannerImage({ index }) {
  const [src, alt] = slides[index];
  return (
    <span className="clinic-slide">
      <img src={src} alt={alt} fetchPriority={index === 0 ? "high" : "low"} />
      {src === delivery && <span className="delivery-experience" aria-hidden="true">{anithaExperience}</span>}
    </span>
  );
}

export default function CarouselComponent() {
  const viewer = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const move = step => setIndex(i => (i + step + slides.length) % slides.length);

  return (
    <section id="carousel" className="clinic-banners" aria-label="Clinic highlights">
      <Carousel activeIndex={index} onSelect={setIndex} interval={paused ? null : 6000}
        controls={false} indicators={false}>
        {slides.map(([src, alt, doctor], i) => (
          <Carousel.Item key={src}>
            <Link to={doctor ? "/book-appointment?doctor=" + doctor : "/book-appointment"}
              tabIndex={index === i ? 0 : -1} onFocus={() => setPaused(true)}
              aria-label={"Book an appointment — " + alt}>
              <BannerImage index={i} />
            </Link>
          </Carousel.Item>
        ))}
      </Carousel>
      <div className="banner-controls">
        <button aria-label="Previous slide" onClick={() => move(-1)}><FiChevronLeft /></button>
        {slides.map(([, alt], i) => (
          <button key={alt} aria-label={"Show slide " + (i + 1)} className="banner-dot"
            aria-current={i === index} onClick={() => setIndex(i)} />
        ))}
        <button aria-label="Next slide" onClick={() => move(1)}><FiChevronRight /></button>
        <button aria-label={paused ? "Play slides" : "Pause slides"} onClick={() => setPaused(!paused)}>
          {paused ? <FiPlay /> : <FiPause />}
        </button>
        <button className="banner-expand" aria-label="Expand slide" onClick={() => {
          setPaused(true);
          viewer.current.showModal();
          viewer.current.querySelector(".banner-scroll").scrollLeft = 0;
        }}><FiMaximize2 /></button>
      </div>
      <dialog className="banner-viewer" ref={viewer} aria-label="Enlarged slide">
        <div className="banner-tools">
          Swipe to see the full slide
          <button aria-label="Close enlarged slide" onClick={() => viewer.current.close()}><FiX /></button>
        </div>
        <div className="banner-scroll">
          <BannerImage index={index} />
        </div>
      </dialog>
    </section>
  );
}
