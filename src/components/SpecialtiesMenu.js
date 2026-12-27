import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiChevronDown, FiSearch } from "react-icons/fi";
import { specialties, matchesTreatment } from "../data/specialties";
import "./SpecialtiesMenu.css";

export default function SpecialtiesMenu({ closeMenus, pathname }) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(null);
  const searching = Boolean(query.trim());
  const columns = specialties.map(specialty => ({
    ...specialty,
    items: Object.values(specialty.groups).flat().filter(item => matchesTreatment(item, query)),
  }));
  const count = columns.reduce((total, column) => total + column.items.length, 0);

  return (
    <div id="menu-Specialties" className="specialties-menu">
      <div className="specialties-columns">
        {columns.map(({ title, link, items, titleClass }) => {
          const open = searching || expanded === link;
          const listId = "treatments-" + titleClass;
          return (
            <div key={link} className={"specialties-column " + titleClass} data-open={open}>
              <div className="specialties-heading">
                <Link to={link} onClick={closeMenus}>
                  {title} <span aria-hidden="true">{items.length}</span><FiArrowRight aria-hidden="true" />
                </Link>
                {!searching && (
                  <button type="button" aria-controls={listId} aria-expanded={open}
                    aria-label={(open ? "Hide " : "Show ") + title + " treatments"}
                    onClick={() => setExpanded(open ? null : link)}>
                    <FiChevronDown aria-hidden="true" />
                  </button>
                )}
              </div>
              <div id={listId} key={query} className="specialties-list" role="group" aria-label={title}>
                {items.map(item => (
                  <Link to={item.link} key={item.link} onClick={closeMenus}
                    aria-current={item.link === pathname ? "page" : undefined}>
                    <img src={item.img} alt="" loading="lazy" width="36" height="36" />
                    {item.title}
                  </Link>
                ))}
                {!items.length && <p>No matches in this specialty.</p>}
              </div>
            </div>
          );
        })}
      </div>
      <div className="specialties-tools">
        <label>
          <FiSearch aria-hidden="true" />
          <input type="search" aria-label="Search all treatments" value={query}
            placeholder="Search all treatments" onChange={e => setQuery(e.target.value)} />
        </label>
        <span role="status">{count} {count === 1 ? "treatment" : "treatments"}</span>
        {!searching && <span className="specialties-hint">Scroll each column to see more</span>}
        <Link to="/services" onClick={closeMenus}>All services <FiArrowRight aria-hidden="true" /></Link>
      </div>
    </div>
  );
}
