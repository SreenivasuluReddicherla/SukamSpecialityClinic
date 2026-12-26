import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import pregnancy from "../assets/responsive/pregnancy-story.webp";
import periods from "../assets/blog1.jpg";
import thyroid from "../assets/blog2.png";
import freezing from "../assets/blog3.jpg";
import hernia from "../assets/blog4.jpg";
import "./RecentBlogs.css";

export const posts = [
  ["high-risk-pregnancy", pregnancy, "What to expect in a high-risk pregnancy", 30],
  ["menstrual-health", periods, "Understanding menstrual health", 28],
  ["hernia-awareness", hernia, "Understanding hernias", 26, "Dr. Manoj Karthik"],
  ["egg-freezing", freezing, "A guide to egg freezing", 24],
  ["thyroid-fertility", thyroid, "Thyroid health and fertility", 22],
];

export default function RecentBlogs() {
  return (
    <section className="clinic-journal clinic-block">
      <div className="clinic-wrap">
        <div className="clinic-row">
          <h2 className="clinic-title">Sukam Blogs</h2>
          <Link className="clinic-link" to="/blogs">All blogs <FiArrowRight /></Link>
        </div>
        <div className="journal-grid">
          {posts.map(([id, image, title, day, author = "Dr. Anitha A Manoj"], index) => (
            <Link to={"/" + id} className="journal-story" key={id}>
              <img src={image} alt="" loading="lazy" />
              <div>
                <h3>{title}</h3>
                <p>{author} <span>·</span> <time dateTime={"2025-03-" + day}>{day} Mar 2025</time></p>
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
