import React, { useRef } from "react";
import ReadAloud from "./ReadAloud";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiCalendar } from "react-icons/fi";
import { specialties } from "../data/specialties";
import { doctors } from "../data/doctors";
import "./TabbedServicesSection.css";

export default function ServicesShowcase({ standalone = false }) {
  const panels = useRef(null);
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="sukam-services clinic-block">
      <div className="clinic-wrap">
        <div className="clinic-row">
          <Heading className="clinic-title">Sukam Services</Heading>
          {standalone && <ReadAloud root={panels} selector=".service-main, .service-doctor, .service-index a" />}
          <Link className="clinic-link" to={standalone ? "/book-appointment" : "/services"}>
            {standalone ? <><FiCalendar /> Book an appointment</> : <>All services <FiArrowRight /></>}
          </Link>
        </div>
        <div className="service-panels" ref={panels}>
          {specialties.map(service => {
            const doctor = doctors.find(item => item.id === service.doctorId);
            return (
              <article className={"service-panel " + service.titleClass} key={service.link}>
                <Link className="service-main" to={service.link}>
                  <div><img src={service.image} alt="" loading="lazy" /></div>
                  <h3>{service.title}<FiArrowUpRight /></h3>
                  <p>{service.description}</p>
                </Link>
                <Link className="service-doctor" to={"/doctor-profile/" + service.doctorId}>
                  <img src={doctor.avatar} alt="" loading="lazy" />
                  {doctor.name} <FiArrowRight />
                </Link>
                {standalone && (
                  <div className="service-index">
                    {Object.values(service.groups).flat().map(item =>
                      <Link key={item.link} to={item.link}>{item.title}</Link>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
