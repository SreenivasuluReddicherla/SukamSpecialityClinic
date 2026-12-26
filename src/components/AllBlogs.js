import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { posts } from "./RecentBlogs";
import periods from "../assets/blog1.jpg";
import "./AllBlogs.css";

const articles = [
  ...posts,
  ["Blog1IrregularMenstruation", periods, "Understanding irregular menstruation"],
];

export default function AllBlogs() {
  const [search, setSearch] = useState("");
  const results = articles.filter(([, , title]) => title.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <section className="journal-library clinic-block">
      <div className="clinic-wrap">
        <div className="clinic-row">
          <h1 className="clinic-title">Sukam Blogs</h1>
          <input type="search" value={search} placeholder="Search articles" aria-label="Search articles"
            onChange={event => setSearch(event.target.value)} />
        </div>
        <div className="journal-list">
          {results.map(([id, image, title, day, author = "Dr. Anitha A Manoj"]) => (
            <Link key={id} to={"/" + id}>
              <img src={image} alt="" loading="lazy" />
              <div>
                <h2>{title}</h2>
                {day && <span>{author} · {day} Mar 2025</span>}
              </div>
              <FiArrowUpRight />
            </Link>
          ))}
        </div>
        {!results.length && <p role="status">No matching articles. Try another topic or clear the search.</p>}
      </div>
    </section>
  );
}
