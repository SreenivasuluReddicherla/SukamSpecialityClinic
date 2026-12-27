import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCalendar, FiClock, FiMail, FiMapPin, FiNavigation, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { specialties } from "../data/specialties";
import reception from "../assets/responsive/gallery-13.webp";
import "./Contact.css";

const CLINIC_DETAILS = {
  name: "Sukam Clinic",

  phone: "+91 81081 08310",
  phoneLink: "+918108108310",

  secondaryPhone: "+91 91081 08980",
  secondaryPhoneLink: "+919108108980",

  landline: "080 29908988",
  landlineLink: "08029908988",

  whatsapp: "919108108980",

  email: "sukamspecialityclinic@gmail.com",

  address:
    "50 Feet Road, Katriguppe Water Tank Circle, BSK 3rd Stage, 3rd Phase, Opposite SBI, Bengaluru, Karnataka 560085",

  mapUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2074.261270702708!2d77.545740922999!3d12.93105856279173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f2308a30fcd%3A0x51e0547b450bb1b!2sSukam%20Maternity%20%26%20Speciality%20Clinic!5e0!3m2!1sen!2sin!4v1766851318910!5m2!1sen!2sin"
};

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(
    `${CLINIC_DETAILS.name}, ${CLINIC_DETAILS.address}`
  );

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setFormStatus({
      type: "",
      message: "",
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const { name, phone, email, message } = formData;

    const cleanPhone = phone.replace(/[\s()-]/g, "");

    const phonePattern = /^(?:\+91|91)?[6-9]\d{9}$/;

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setFormStatus({
        type: "error",
        message: "Please fill in all the required fields.",
      });

      return;
    }

    if (!phonePattern.test(cleanPhone)) {
      setFormStatus({
        type: "error",
        message: "Please enter a valid Indian mobile number.",
      });

      return;
    }

    const whatsappMessage = [
      "Hello Sukam Clinic,",
      "",
      "I would like to make an enquiry.",
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim() || "Not provided"}`,
      "",
      `Message: ${message.trim()}`,
      "",
      "Thank you.",
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${CLINIC_DETAILS.whatsapp}` +
      `?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer"
    );

    setFormStatus({
      type: "success",
      url: whatsappUrl,
      message:
        "Your enquiry is ready. Please press Send in WhatsApp to complete it.",
    });
  };

  const info = CLINIC_DETAILS;
  return (
    <div className="clinic-contact">
      <section className="contact-intro clinic-block">
        <div className="clinic-wrap">
          <div>
            <a className="clinic-eyebrow" href="#clinic-map"><FiMapPin /> Katriguppe, Bengaluru</a>
            <h1 className="clinic-title">Contact Sukam Clinic</h1>
            <p className="clinic-copy">Call for consultation timings, ask about our services or plan your visit.</p>
            <div className="clinic-actions">
              <a className="clinic-action" href={"tel:" + info.phoneLink}><FiPhone /> {info.phone}</a>
              <Link className="clinic-link" to="/book-appointment"><FiCalendar /> Book a visit</Link>
            </div>
            <div className="contact-methods">
              <div>
                <FiPhone /><strong>Other numbers</strong>
                <div>
                  <a href={"tel:" + info.secondaryPhoneLink}>{info.secondaryPhone}</a>
                  <a href={"tel:" + info.landlineLink}>{info.landline}</a>
                </div>
              </div>
              <div>
                <FiMail /><strong>Email</strong>
                <a href={"mailto:" + info.email}>{info.email}</a>
              </div>
              <div>
                <FiClock /><strong>Clinic hours</strong>
                <div>Monday–Saturday, 8 am–9 pm<br />Sunday by appointment</div>
              </div>
            </div>
          </div>

          <form className="clinic-enquiry" onSubmit={handleSubmit}>
            <h2>Send an enquiry</h2>
            <p>We’ll open your message in WhatsApp for you to review and send.</p>
            <div className="enquiry-pair">
              <label>Your name
                <input name="name" value={formData.name} onChange={handleChange} autoComplete="name" maxLength={100} required />
              </label>
              <label>Mobile number
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" maxLength={18} required />
              </label>
            </div>
            <label>Email address <span>(optional)</span>
              <input type="email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" maxLength={150} />
            </label>
            <label>How can we help?
              <textarea name="message" value={formData.message} onChange={handleChange}
                rows={3} maxLength={1000} required aria-describedby="enquiry-privacy" />
            </label>
            <small id="enquiry-privacy">Please leave out confidential medical details.</small>
            <button type="submit" className="clinic-action"><FaWhatsapp /> Continue to WhatsApp</button>
            {formStatus.message && (
              <div role={formStatus.type === "error" ? "alert" : "status"}>
                {formStatus.message} {formStatus.url && (
                  <a href={formStatus.url} target="_blank" rel="noopener noreferrer">Reopen WhatsApp</a>
                )}
              </div>
            )}
          </form>
        </div>
      </section>

      <section className="clinic-block clinic-wrap contact-location" id="clinic-map">
        <div>
          <img src={reception} alt="Sukam Clinic reception desk" loading="lazy" />
          <h2 className="clinic-title">Find the clinic</h2>
          <address>{info.address}</address>
          <a href={DIRECTIONS_URL} className="clinic-link" target="_blank" rel="noopener noreferrer">
            <FiNavigation /> Get directions
          </a>
        </div>
        <iframe title="Sukam Clinic location on Google Maps" src={info.mapUrl}
          loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
      </section>
      <nav className="contact-services" aria-label="Clinic specialties">
        {specialties.map(item => (
          <Link className={"clinic-link " + item.titleClass} key={item.link} to={item.link}>
            {item.title} <FiArrowRight />
          </Link>
        ))}
      </nav>
    </div>
  );
}
