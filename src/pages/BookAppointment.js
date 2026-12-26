import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiCalendar, FiClock, FiMapPin, FiMoon, FiPhone, FiSun, FiSunrise, FiUser } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import reception from "../assets/responsive/clinic-reception.webp";
import { doctors as consultants } from "../data/doctors";
import "./BookAppointment.css";

const callbackTimes = [["Any time", FiClock], ["Morning", FiSunrise], ["Afternoon", FiSun], ["Evening", FiMoon]];
const calendarDoctor = consultants.find(item => item.calendar);
const doctorsById = Object.fromEntries(consultants.map(({ id, name }) => [id, name]));

const clinicDate = () => new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
}).format(new Date());

export default function BookAppointment() {
  const [search] = useSearchParams();
  const doctor = consultants.find(item => item.id === search.get("doctor"))?.id || "";
  return <BookingRequest key={doctor} doctor={doctor} />;
}

function BookingRequest({ doctor }) {
  const today = clinicDate();
  const nextDay = new Date(today + "T00:00:00Z");
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  const tomorrow = nextDay.toISOString().slice(0, 10);
  const [visitDate, setVisitDate] = useState("");
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");

  function clearFeedback() {
    setError("");
    setDraft("");
  }

  function prepareRequest(event) {
    event.preventDefault();
    clearFeedback();
    const data = new FormData(event.currentTarget);
    const name = data.get("name").trim();
    const phone = data.get("mobile").replace(/[\s()-]/g, "").replace(/^(?:\+91|91)(?=\d{10}$)/, "");
    const date = data.get("date");

    if (!name) return setError("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return setError("Enter a 10-digit Indian mobile number, with or without +91.");
    }
    if (date < clinicDate()) return setError("Please select today or a future date.");

    const visit = new Date(date + "T12:00:00+05:30").toLocaleDateString("en-IN", {
      weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata",
    });
    const message = [
      "Hello Sukam Clinic, I would like to request an appointment in Katriguppe.",
      "Name: " + name,
      "Mobile: +91 " + phone,
      "Doctor: " + (doctorsById[data.get("doctor")] || "No preference"),
      "Preferred date: " + visit,
      "Best time to call: " + data.get("callback"),
      "Please contact me to confirm availability.",
    ].join("\n");
    const url = "https://wa.me/919108108980?text=" + encodeURIComponent(message);
    setDraft(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="booking-page">
      <div className="booking-layout">
        <div className="booking-intro">
          <img src={reception} alt="Sukam Clinic reception" />
          <Link to="/Contact" className="booking-location"><FiMapPin /> Katriguppe, Bengaluru</Link>
          <h1>Book an <span>appointment</span></h1>
          <p>Choose a date for your visit. Our team will call to confirm your appointment.</p>
          <a className="booking-call" href="tel:+918108108310"><FiPhone /> Call +91 81081 08310</a>
        </div>

        <form className="booking-form" onSubmit={prepareRequest}
          onChange={clearFeedback} aria-label="Appointment request">
          <fieldset className="booking-doctors">
            <legend>Preferred doctor</legend>
            <Link className="booking-profiles" to="/appointment">Meet our doctors <FiArrowUpRight /></Link>
            <div className="booking-choices">
              {consultants.map(item => (
                <label key={item.id} className="booking-specialist">
                  <input type="radio" name="doctor" value={item.id} defaultChecked={doctor === item.id} />
                  <span>
                    <img src={item.avatar} alt="" />
                    <span><strong>{item.name}</strong><small>{item.specialties.map(s => s.title).join(" · ")}</small></span>
                  </span>
                </label>
              ))}
            </div>
            <label className="booking-unsure">
              <input type="radio" name="doctor" value="" defaultChecked={!doctor} />
              Help me choose a doctor
            </label>
          </fieldset>

          <div className="booking-date">
            <label htmlFor="visit-date">Preferred visit date</label>
            <div>
              <input type="date" id="visit-date" name="date" min={today} value={visitDate}
                onChange={event => setVisitDate(event.target.value)} required />
              {[[today, "Today"], [tomorrow, "Tomorrow"]].map(([date, label]) => (
                <button key={date} type="button" aria-pressed={date === visitDate}
                  onClick={() => { clearFeedback(); setVisitDate(date); }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <fieldset>
            <legend>Best time for a call</legend>
            <div className="booking-times">
              {callbackTimes.map(([time, Icon], i) => (
                <label key={time}>
                  <input type="radio" name="callback" value={time} defaultChecked={i === 0} />
                  <span><Icon aria-hidden="true" />{time}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="booking-fields">
            <label>Your name
              <span><FiUser /><input required name="name" autoComplete="name" placeholder="Full name" maxLength={80} /></span>
            </label>
            <label>Mobile number
              <span><FiPhone /><input required name="mobile" type="tel" autoComplete="tel" placeholder="10-digit number" maxLength={18} /></span>
            </label>
          </div>
          <label className="booking-consent">
            <input type="checkbox" required />
            I agree that Sukam Clinic may call me about this request.
          </label>
          {error && <p role="alert">{error}</p>}
          <button type="submit" className="booking-submit"><FaWhatsapp /> Continue to WhatsApp <FiArrowRight /></button>
          {draft ? (
            <p role="status">Send the message in WhatsApp to finish your request. <a href={draft}
              target="_blank" rel="noopener noreferrer">Reopen WhatsApp</a></p>
          ) : (
            <p className="booking-note">Review and send your request in WhatsApp. The clinic will confirm availability.</p>
          )}
        </form>
      </div>

      <div className="booking-info">
        <div>
          <FiClock />
          <div><h2>Clinic hours</h2><p>Monday–Saturday, 8 am–9 pm<br />Sunday by appointment</p></div>
        </div>
        <div>
          <FiMapPin />
          <div><h2>Visit Sukam Clinic</h2><p>50 Feet Road, opposite SBI, Katriguppe Water Tank Circle, Bengaluru</p>
            <Link to="/Contact#clinic-map">Get directions <FiArrowRight /></Link>
          </div>
        </div>
        {calendarDoctor && (
          <div>
            <FiCalendar />
            <div><h2>Online scheduling</h2>
              <p>Check available slots with {calendarDoctor.shortName}.</p>
              <a href={calendarDoctor.calendar} target="_blank" rel="noopener noreferrer">Open Eka Care <FiArrowUpRight /></a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
