import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  FiArrowUpRight, FiBookOpen, FiCalendar, FiChevronDown, FiClock,
  FiFileText, FiHelpCircle, FiHome, FiImage, FiMenu,
  FiPhone, FiPlayCircle, FiPlusCircle, FiUsers, FiX,
} from "react-icons/fi";
import { doctors } from "../data/doctors";
import { specialties } from "../data/specialties";
import logo from "../assets/SPLogo1.png";
import EmergencyModal from "./EmergencyModal";
import "./Navbar.css";
import SpecialtiesMenu from "./SpecialtiesMenu";

const menus = {
  Doctors: [
    ...doctors.map(doctor => ["/doctor-profile/" + doctor.id, doctor.name, FiUsers]),
    ["/appointment", "View both doctors", FiArrowUpRight],
  ],
  Insights: [
    ["/blogs", "Blogs", FiBookOpen],
    ["/Sukamvoices", "Sukam Voices", FiPlayCircle],
    ["/gallery", "Gallery", FiImage],
    ["/faq", "FAQs", FiHelpCircle],
  ],
};

const specialtyPaths = new Set(["/services", ...specialties.flatMap(({ link, groups }) => [
  link, ...Object.values(groups).flat().map(item => item.link),
])]);

const reportsUrl = "https://wa.me/919108108980";

export default function Navbar() {
  const [menu, setMenu] = useState(null);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 0);
  const [mobile, setMobile] = useState(false);
  const [emergency, setEmergency] = useState(false);
  const header = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function closeMenus() {
    setMenu(null);
    setMobile(false);
  }

  useEffect(() => {
    closeMenus();
    setEmergency(false);
  }, [location]);

  useEffect(() => {
    const outside = event => {
      if (!header.current?.contains(event.target)) closeMenus();
    };
    const escape = event => {
      if (event.key !== "Escape") return;
      if (emergency) setEmergency(false);
      else if (menu) {
        header.current.querySelector('[aria-controls="menu-' + menu + '"]').focus();
        setMenu(null);
      } else if (mobile) {
        header.current.querySelector(".clinic-menu-toggle").focus();
        closeMenus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu, mobile, emergency]);

  function showEmergency() {
    closeMenus();
    setEmergency(true);
  }

  function dropdown(name) {
    const open = menu === name;
    const isSpecialties = name === "Specialties";
    const active = isSpecialties ? specialtyPaths.has(location.pathname) : menus[name].some(([path]) => path === location.pathname);
    return (
      <div className={isSpecialties ? "clinic-dropdown specialties-dropdown" : "clinic-dropdown"} onBlur={e => {
        if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(null);
      }}>
        <button type="button" aria-expanded={open} aria-controls={"menu-" + name}
          className={active ? "active" : ""} onClick={() => setMenu(open ? null : name)}>
          {name}<FiChevronDown aria-hidden="true" />
        </button>
        {open && isSpecialties && (
          <SpecialtiesMenu closeMenus={closeMenus} pathname={location.pathname} />
        )}
        {open && !isSpecialties && (
          <div id={"menu-" + name} className="clinic-panel">
            {menus[name].map(([path, text, Icon]) => (
              <Link key={path} to={path} onClick={closeMenus}><Icon aria-hidden="true" />{text}</Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      <header className="clinic-header" data-scrolled={scrolled} ref={header}>
        <div className="clinic-utility">
          <div className="clinic-width">
            <a href="tel:+918108108310"><FiPhone /> +91 81081 08310</a>
            <a href="tel:+919108108980">+91 91081 08980</a>
            <span><FiClock /> Mon–Sat 8 am–9 pm · Sunday by appointment</span>
            <a href={reportsUrl} target="_blank" rel="noopener noreferrer"><FiFileText /> Lab Reports</a>
            <button type="button" onClick={showEmergency}><FiPlusCircle /> Emergency</button>
          </div>
        </div>
        <div className="clinic-nav clinic-width">
          <Link to="/" onClick={closeMenus} className="clinic-logo">
            <img src={logo} alt="Sukam Clinic home" />
          </Link>
          <nav aria-label="Main navigation" id="clinic-links" className={mobile ? "is-open" : ""}>
            <NavLink to="/" onClick={closeMenus}>Home</NavLink>
            <NavLink to="/about" onClick={closeMenus}>About</NavLink>
            {dropdown("Specialties")}
            {dropdown("Doctors")}
            {dropdown("Insights")}
            <NavLink to="/Contact" onClick={closeMenus}>Contact</NavLink>
            <span className="clinic-menu-hours">Mon–Sat 8 am–9 pm · Sunday by appointment</span>
          </nav>
          <Link className="clinic-book" to="/book-appointment" onClick={closeMenus}>
            <FiCalendar aria-hidden="true" /> Book <span>an Appointment</span><strong>Now</strong>
          </Link>
          <button className="clinic-menu-toggle" aria-expanded={mobile}
            aria-label={mobile ? "Close menu" : "Open menu"} aria-controls="clinic-links"
            onClick={() => { setMenu(null); setMobile(!mobile); }}>
            {mobile ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <nav className="bottom-mobile-nav" aria-label="Quick actions">
          <Link to="/" onClick={closeMenus}><FiHome />Home</Link>
          <a href={reportsUrl} target="_blank" rel="noopener noreferrer"><FiFileText />Lab Reports</a>
          <Link to="/book-appointment" onClick={closeMenus}><FiCalendar />Book</Link>
          <button type="button" onClick={showEmergency}><FiPhone />Emergency</button>
        </nav>
      </header>
      {emergency && <EmergencyModal onClose={() => setEmergency(false)} />}
    </>
  );
}
