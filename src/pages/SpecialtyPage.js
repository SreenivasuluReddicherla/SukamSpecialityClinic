import React, { useRef, useState } from "react";
import ReadAloud from "../components/ReadAloud";
import { Link } from "react-router-dom";
import { FiArrowDown, FiArrowRight, FiCalendar, FiCheck, FiChevronRight, FiSearch } from "react-icons/fi";
import { matchesTreatment } from "../data/specialties";
import { doctors, appointmentPath } from "../data/doctors";
import "./SpecialtyPage.css";

export default function SpecialtyPage({ department, Hero }) {
  const page = useRef(null);
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const { title, doctorId, image, introduction, groups, titleClass, expertise, about, benefits } = department;
  const doctor = doctors.find(item => item.id === doctorId);
  const categories = Object.entries(groups);
  const total = categories.reduce((sum, [, items]) => sum + items.length, 0);
  const results = categories
    .filter(([name]) => !category || category === name)
    .map(([name, items]) => [name, items.filter(item => matchesTreatment(item, search))])
    .filter(([, items]) => items.length);
  const profile = "/doctor-profile/" + doctorId;
  const visibleCount = results.reduce((sum, [, items]) => sum + items.length, 0);

  function selectCategory(name) {
    setCategory(name);
    setSearch("");
    document.getElementById("treatment-directory").scrollIntoView({ block: "start" });
  }

  return (
    <div ref={page} className={"specialty-page " + titleClass}>
      {Hero ? <Hero doctor={doctor} /> : (
      <div className="specialty-hero">
        <img src={image} alt="" className="specialty-photo" />
        <div className="specialty-width">
          <nav aria-label="Breadcrumb">
            <Link to="/">Home</Link><FiChevronRight /><Link to="/services">Specialties</Link>
          </nav>
          <h1>{title}</h1>
          <p>{introduction}</p>
          <div className="specialty-actions">
            <Link className="specialty-cta" to={appointmentPath(doctorId)}>
              <FiCalendar /> Book an appointment
            </Link>
            <a href="#treatment-directory">Explore treatments <FiArrowDown /></a>
          </div>
        </div>
      </div>
      )}

      <div className="specialty-width">
        <div className="specialty-doctor">
          <img src={doctor.avatar} alt="" width="74" height="74" />
          <div>
            <h2>{doctor.name}</h2>
            <p>{doctor.qualification}</p>
          </div>
          <p>{doctor.focus}</p>
          <Link to={profile}>View profile <FiArrowRight /></Link>
        </div>

        <section id="treatment-directory" className="specialty-directory" aria-labelledby="directory-heading">
          <div className="directory-heading">
            <div>
              <h2 id="directory-heading">Conditions &amp; treatments</h2>
              <p aria-live="polite">{visibleCount} of {total} guides</p>
            </div>
            <ReadAloud root={page} key={category + "/" + search}
              selector="h1, h1 + p, .specialty-doctor h2, .specialty-doctor p, .directory-group, .specialty-about" />
            <label>
              <FiSearch aria-hidden="true" />
              <input type="search" value={search} placeholder="Search by name"
                aria-label={"Search " + title} onChange={event => {
                  setSearch(event.target.value);
                  setCategory("");
                }} />
            </label>
          </div>

          <div className="directory-body">
            <div className="directory-categories">
              <button aria-pressed={!category} onClick={() => selectCategory("")}>
                All topics <span>{total}</span>
              </button>
              {categories.map(([name, items]) => (
                <button key={name} aria-pressed={category === name} onClick={() => selectCategory(name)}>
                  {name}<span>{items.length}</span>
                </button>
              ))}
              <select value={category} aria-label="Filter by category" onChange={e => selectCategory(e.target.value)}>
                <option value="">All topics ({total})</option>
                {categories.map(([name, items]) => (
                  <option value={name} key={name}>{name} ({items.length})</option>
                ))}
              </select>
            </div>

            <div className="directory-results">
              {results.map(([name, items]) => (
                <div className="directory-group" key={name}>
                  <h3>{name}</h3>
                  <div className="directory-grid">
                    {items.map(({ link, title, img, desc }) => (
                      <Link key={link} className="directory-item" to={link} aria-label={title}>
                        <img loading="lazy" src={img} alt="" width="68" height="68" />
                        <div><h4>{title}</h4>{desc && <p>{desc}</p>}</div>
                        <FiChevronRight aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              {!results.length && (
                <div className="directory-empty">
                  <p role="status">No matching topics. Try another name or browse the full list.</p>
                  <button onClick={() => selectCategory("")}>Show all topics</button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="specialty-about">
          <h2>About {title}</h2>
          <p>{about}</p>
          <div className="specialty-benefits">
            {benefits.map(([heading, detail]) => (
              <div key={heading}><h3>{heading}</h3><p>{detail}</p></div>
            ))}
          </div>
          <h3>Consultations with {doctor.name}</h3>
          <ul>
            {expertise.map(item => <li key={item}><FiCheck aria-hidden="true" />{item}</li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
