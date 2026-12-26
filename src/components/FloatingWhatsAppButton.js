import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./FloatingWhatsAppButton.css";

const FloatingWhatsAppButton = () => {
  const phoneNumber = "918108108310"; // Replace with your clinic's WhatsApp number (without '+' or spaces)

  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      aria-label="Message Sukam Clinic on WhatsApp"
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp className="whatsapp-icons" aria-hidden="true" color="white" />
    </a>
  );
};

export default FloatingWhatsAppButton;
