import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { articles } from "../data/blogs";
import "./RecentBlogs.css";

export default function RecentBlogs() {
  return (
    <section className="clinic-journal clinic-block">
      <div className="clinic-wrap">
        <div className="clinic-row">
          <h2 className="clinic-title">Sukam Blogs</h2>
          <Link className="clinic-link" to="/blogs">All blogs <FiArrowRight /></Link>
        </div>
        <div className="journal-grid">
          {articles.slice(0, 5).map(({ id, image, title, doctor, date, summary }, index) => (
            <Link to={"/" + id} className="journal-story" key={id}>
              <img src={image} alt="" loading="lazy" />
              <div>
                <h3>{title}</h3>
                {index === 0 && <p className="journal-summary">{summary}</p>}
                <p>{doctor.name}{date && <> · {date}</>}</p>
                {index === 0 && <strong>Read article <FiArrowRight /></strong>}
              </div>
              {index !== 0 && <FiArrowUpRight />}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
