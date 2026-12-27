import React, { useEffect, useRef, useState } from "react";
import { FiActivity, FiUsers, FiAward, FiCalendar, FiCheck, FiClock, FiMapPin, FiMessageCircle, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { doctors, languages } from "../data/doctors";
import { appointmentMobile, clinicAddress, whatsappRequestUrl } from "../data/clinic";
import { specialties } from "../data/specialties";
import logo from "../assets/SPLogo1.png";
import clinicBanner from "../assets/responsive/sukam-surgery-and-womens-care.webp";
import waiting from "../assets/responsive/clinic-interior.webp";
import exterior from "../assets/responsive/gallery-0.webp";
import consultation from "../assets/responsive/gallery-3.webp";
import scan from "../assets/responsive/gallery-5.webp";
import exam from "../assets/responsive/gallery-9.webp";
import "./PromotionPage.css";

const clinic = "Sukam Speciality & Fertility Clinic";
const gallery = [
  [waiting, "Waiting area"], [exterior, "Clinic entrance"], [consultation, "Consultation room"],
  [scan, "Ultrasound room"], [exam, "Examination room"],
];

function SectionTitle({ eyebrow, children }) {
  return (
    <div className="promo-title">
      <p>{eyebrow}</p>
      <h2>{children}</h2>
    </div>
  );
}

function Banner({ doctor, openForm }) {
  const facts = doctor ? [
    [FiAward, doctor.years, "Years of experience"],
    [FiMessageCircle, languages.length, "Languages spoken"],
    [FiClock, "8 am – 9 pm", "Monday to Saturday"],
  ] : [
    [FiActivity, specialties.length, "Specialities"],
    [FiUsers, doctors.length, "Senior consultants"],
    [FiMessageCircle, languages.length, "Languages spoken"],
    [FiClock, "8 am – 9 pm", "Monday to Saturday"],
  ];

  return (
    <>
      <div className="promo-banner">
        {doctor ? (
          <picture>
            <source media="(max-width: 760px)" srcSet={doctor.headshot} />
            <img src={doctor.portrait} alt={doctor.name} fetchPriority="high" />
          </picture>
        ) : (
          <div className="promo-panorama">
            <img src={clinicBanner} fetchPriority="high"
              alt="Laparoscopic surgery on the left and a pregnancy ultrasound consultation on the right" />
            {/* A second view of the same image lets phones crop out the empty centre. */}
            <img src={clinicBanner} alt="" />
          </div>
        )}
        <div className="promo-width promo-copy">
          <img className="promo-logo" src={logo} alt={clinic} />
          <button className="promo-action promo-open" type="button" onClick={openForm} aria-haspopup="dialog">
            <FiCalendar /> Book Appointment
          </button>
          <p className="promo-location"><FiMapPin /> Katriguppe, Bengaluru</p>
          {doctor ? (
            <>
              <h1>{doctor.name}</h1>
              <p className="promo-role">{doctor.role}</p>
              <p>{doctor.qualification}</p>
              <p className="promo-languages"><FiMessageCircle /> {doctor.languages.join(", ")}</p>
            </>
          ) : (
            <>
              <h1>Sukam Speciality<br /><em>&amp; Fertility Clinic</em></h1>
              <p>General and laparoscopic surgery, obstetrics, gynaecology and fertility care.</p>
            </>
          )}
        </div>
      </div>
      <div className="promo-width promo-stats">
        {facts.map(([Icon, value, title]) => (
          <div key={title}>
            <span><Icon aria-hidden="true" /></span>
            <strong>{value}</strong>
            <small>{title}</small>
          </div>
        ))}
      </div>
    </>
  );
}

function ClinicOverview() {
  return (
    <>
      <section className="promo-width promo-block">
        <SectionTitle eyebrow="Meet your care team">Sukam <em>Doctors</em></SectionTitle>
        <div className="promo-team">
          {doctors.map(person => (
            <article key={person.id} className={"promo-person promo-" + person.id}>
              <div className="promo-portrait">
                <img src={person.portrait} alt={person.name} loading="lazy" />
                <strong><FiAward /> {person.years} years of experience</strong>
              </div>
              <div className="promo-bio">
                <h3>{person.name}</h3>
                <p className="promo-role">{person.role}</p>
                <p>{person.qualification}</p>
                <p>{person.about}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="promo-block promo-tint">
        <div className="promo-width">
          <SectionTitle eyebrow="Our specialities">Sukam <em>Services</em></SectionTitle>
          <div className="promo-services">
            {specialties.map(service => (
              <article key={service.title} className={"promo-" + service.titleClass}>
                <img src={service.image} alt="" loading="lazy" />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function DoctorOverview({ doctor }) {
  const treatments = doctor.specialties.flatMap(service => Object.values(service.groups).flat());
  const topics = doctor.topics.map(link => treatments.find(item => item.link === link));
  return (
    <>
      <section className="promo-width promo-block">
        <SectionTitle eyebrow="Your consultant">About <em>{doctor.shortName}</em></SectionTitle>
        <div className="promo-overview">
          <div>
            <p>{doctor.about}</p>
            {doctor.specialties.map(service => (
              <strong key={service.title} className={"promo-" + service.titleClass}>{service.title}</strong>
            ))}
          </div>
          <div>
            <h3>Areas of expertise</h3>
            <ul>{doctor.expertise.map(text => <li key={text}><FiCheck />{text}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="promo-block promo-tint">
        <div className="promo-width">
          <SectionTitle eyebrow="Consultations">Conditions <em>&amp; treatments</em></SectionTitle>
          <div className="promo-topics">
            {topics.map(item => (
              <div key={item.link}><img src={item.img} alt="" loading="lazy" />{item.title}</div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function EnquiryForm({ doctor, draft, setDraft, feedback, setFeedback }) {
  const update = event => {
    const { name, type, value, checked } = event.target;
    setDraft({ ...draft, [name]: type === "checkbox" ? checked : value });
    setFeedback("");
  };

  function requestAppointment(event) {
    event.preventDefault();
    const mobile = appointmentMobile(draft.mobile);
    if (!draft.name.trim()) return setFeedback("Please enter your name.");
    if (!mobile) return setFeedback("Enter a 10-digit Indian mobile number, with or without +91.");
    if (!draft.enquiry.trim()) return setFeedback("Please enter your enquiry.");
    const message = [
      "Hello Sukam Clinic, I would like to request an appointment" + (doctor ? " with " + doctor.name : "") + ".",
      "Name: " + draft.name.trim(),
      "Mobile: +91 " + mobile,
      ...(draft.email.trim() ? ["Email: " + draft.email.trim()] : []),
      "Call language: " + draft.language,
      "Enquiry: " + draft.enquiry.trim(),
    ].join("\n");
    window.open(whatsappRequestUrl(message), "_blank", "noopener,noreferrer");
    setFeedback("Send the message in WhatsApp. The clinic will confirm your appointment separately.");
  }

  return (
    <form className="promo-form" onSubmit={requestAppointment}>
      <div className="promo-intro">
        <div>
          <p><FiCalendar /> Sukam Clinic</p>
          <h2>Book an <em>appointment</em></h2>
          <span>{doctor?.name || "Katriguppe, Bengaluru"}</span>
        </div>
        <div className="promo-faces">
          {doctor ? <img src={doctor.avatar} alt="" /> : (
            <>
              <img src={clinicBanner} alt="" />
              <img src={clinicBanner} alt="" />
            </>
          )}
        </div>
      </div>
      <div className="promo-fields">
        <label>Name
          <input name="name" autoComplete="name" placeholder="Your full name" maxLength={90}
            value={draft.name} onChange={update} required />
        </label>
        <label>Mobile Number
          <input type="tel" name="mobile" autoComplete="tel" placeholder="10-digit mobile number"
            maxLength={20} value={draft.mobile} onChange={update} required />
        </label>
        <label>Email <span>(optional)</span>
          <input type="email" name="email" autoComplete="email" placeholder="you@example.com"
            maxLength={254} value={draft.email} onChange={update} />
        </label>
        <label>Call Language
          <select name="language" value={draft.language} onChange={update} required>
            <option value="" disabled>Choose a language</option>
            {languages.map(language => <option key={language}>{language}</option>)}
          </select>
        </label>
      </div>
      <label>Your Enquiry
        <textarea name="enquiry" rows={2} placeholder="For example, can I visit on Saturday morning?"
          maxLength={500} value={draft.enquiry} onChange={update} required />
      </label>
      <small>Please leave out private medical details.</small>
      <label className="promo-consent">
        <input type="checkbox" name="consent" checked={draft.consent} onChange={update} required />
        I agree that Sukam Clinic may call me about this request.
      </label>
      {feedback && <p role="status">{feedback}</p>}
      <button className="promo-action" type="submit"><FaWhatsapp /> Continue to WhatsApp</button>
    </form>
  );
}

function CampaignFooter() {
  return (
    <footer className="promo-footer">
      <div className="promo-width">
        <div><img src={logo} alt={clinic} /><p>Care with Devotion</p></div>
        <div>
          <h3><FiClock /> Clinic timings</h3>
          <p>Monday–Saturday, 8 am–9 pm<br />Sunday by appointment</p>
        </div>
        <div>
          <h3><FiMapPin /> Address</h3>
          <p>{clinicAddress}</p>
        </div>
      </div>
    </footer>
  );
}

export default function PromotionPage({ doctor }) {
  const dialog = useRef(null);
  const opened = useRef(false);
  const [draft, setDraft] = useState({
    name: "", mobile: "", email: "", language: "", enquiry: "", consent: false,
  });
  const [feedback, setFeedback] = useState("");
  const form = (
    <EnquiryForm doctor={doctor} draft={draft} setDraft={setDraft}
      feedback={feedback} setFeedback={setFeedback} />
  );

  function openForm() {
    opened.current = true;
    dialog.current.showModal();
  }

  useEffect(() => {
    const previous = document.title;
    document.title = doctor ? doctor.name + " | " + clinic : clinic + " | Katriguppe, Bengaluru";
    function showOnce() {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      if (!opened.current) openForm();
    }
    function onScroll() {
      if (window.scrollY > 0) showOnce();
    }
    const timer = setTimeout(showOnce, 3);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.title = previous;
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [doctor]);

  return (
    <div className={"promo-page promo-" + (doctor?.id || "clinic")}>
      <main>
        <Banner doctor={doctor} openForm={openForm} />
        {doctor ? <DoctorOverview doctor={doctor} /> : <ClinicOverview />}
        <section className="promo-width promo-block">
          <SectionTitle eyebrow="Inside Sukam">Clinic <em>Gallery</em></SectionTitle>
          <div className="promo-gallery">
            {gallery.map(([src, alt]) => <figure key={src}><img src={src} alt="" loading="lazy" /><figcaption>{alt}</figcaption></figure>)}
          </div>
        </section>
        <div className="promo-block promo-book">
          <div className="promo-width">
            <SectionTitle eyebrow="Plan your visit">Request a <em>callback</em></SectionTitle>
            {form}
          </div>
        </div>
      </main>
      <CampaignFooter />
      <dialog ref={dialog} className="promo-dialog" aria-label="Book an appointment">
        <button className="promo-close" type="button" aria-label="Close form" onClick={() => dialog.current.close()}>
          <FiX />
        </button>
        {form}
      </dialog>
    </div>
  );
}
