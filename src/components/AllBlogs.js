import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiSearch } from "react-icons/fi";
import { articles } from "../data/blogs";
import "./AllBlogs.css";

const topics = ["All topics", ...new Set(articles.map(article => article.topic))];

export default function AllBlogs() {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const results = articles.filter(article =>
    (topic === topics[0] || article.topic === topic) &&
    [article.title, article.topic, article.doctor.name].join(" ").toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <section className="journal-library">
      <div className="clinic-wrap">
        <div className="journal-heading">
          <div>
            <h1>Sukam Blogs</h1>
            <p>Health guides from the doctors at Sukam Speciality Clinic</p>
          </div>
          <label><FiSearch /><input type="search" value={search} placeholder="Search articles" aria-label="Search articles"
            onChange={event => setSearch(event.target.value)} /></label>
        </div>
        <div className="journal-filters" role="group" aria-label="Filter articles by topic">
          <select aria-label="Article topic" value={topic} onChange={event => setTopic(event.target.value)}>
            {topics.map(item => <option key={item}>{item}</option>)}
          </select>
          {topics.map(item => <button type="button" key={item} aria-pressed={topic === item}
            onClick={() => setTopic(item)}>{item}</button>)}
        </div>
        <div className="journal-list">
          {results.map(({ id, image, title, summary, topic, theme, illustrated, doctor }) => (
            <Link key={id} to={"/" + id} className={"post-card journal-" + theme + (illustrated ? " illustrated" : "")}>
              <div className="post-image"><img src={image} alt="" loading={illustrated ? "eager" : "lazy"} /></div>
              <div className="post-copy">
                <span className="post-topic">{topic}</span>
                <h2>{title}</h2>
                <p>{summary}</p>
                <span className="post-credit">{doctor.name} <FiArrowRight /></span>
              </div>
            </Link>
          ))}
        </div>
        {!results.length && <div className="journal-empty">
          <p role="status">No matching articles. Try another topic or clear the search.</p>
          <button type="button" onClick={() => { setTopic(topics[0]); setSearch(""); }}>Show all articles</button>
        </div>}
      </div>
    </section>
  );
}
