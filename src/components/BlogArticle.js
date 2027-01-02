import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowDown, FiArrowLeft, FiArrowRight, FiCalendar, FiExternalLink } from "react-icons/fi";
import { articles } from "../data/blogs";
import { appointmentPath } from "../data/doctors";
import ArticleReader from "./ArticleReader";
import "./BlogArticle.css";

export function ArticleSources({ links }) {
  return (
    <div className="post-sources">
      <h3>Sources and further reading</h3>
      <p>References from the clinic guide, accessed 29 December 2026.</p>
      <ul>
        {links.map(([label, url]) => <li key={url}>
          <a href={url} target="_blank" rel="noreferrer">{label} <FiExternalLink aria-hidden="true" /></a>
        </li>)}
      </ul>
      <p>Guide by Dr. Anitha A Manoj, MBBS, MS (OBG), FMAS, FRM, KMC 69779. The original guide uses AI-generated illustrations.</p>
    </div>
  );
}

export default function BlogArticle({ id, legacy, sources, warningSection, children }) {
  const post = legacy || articles.find(item => item.id === id);
  const { title, topic, image, theme, doctor, summary, date, illustrated } = post;
  const more = articles.filter(item => item.id !== id).sort((a, b) =>
    Number(b.topic === topic) - Number(a.topic === topic)
  ).slice(0, 2);

  useEffect(() => {
    const previous = document.title;
    document.title = title + " | Sukam Blogs";
    return () => { document.title = previous; };
  }, [title]);

  return (
    <div className={"journal-page journal-" + theme}>
      <div className={"post-hero" + (illustrated ? " illustrated" : "")}>
        <div className="guide-width">
          <div>
            <Link className="journal-back" to="/blogs"><FiArrowLeft /> All blogs</Link>
            <div className="post-topic">{topic}</div>
            <h1>{title}</h1>
            {summary && <p>{summary}</p>}
            <div className="post-author">
              {doctor ? <Link to={"/doctor-profile/" + doctor.id}>
                <img src={doctor.avatar} alt="" width="48" height="48" />
                <span>{doctor.name}<small>{illustrated ? "Senior Fertility Specialist & High-risk Obstetrician" : doctor.role}</small></span>
              </Link> : <span>{post.author}</span>}
              {date && <span>{date}</span>}
            </div>
            {warningSection && <a className="post-warning-link" href={"#section-" + warningSection}>
              <FiArrowDown /> Jump to warning signs
            </a>}
          </div>
          {image && <img className="post-cover" src={image} alt="" />}
        </div>
      </div>
      <ArticleReader key={title} endTitle={sources && "Sources and further reading"}
        endContent={sources && <ArticleSources links={sources} />}>
        {children}
      </ArticleReader>
      <div className="guide-width post-after">
        {doctor && <div className="post-consult">
          <div><h2>Questions about your care?</h2><p>Talk to {doctor.shortName} about your situation.</p></div>
          <Link to={appointmentPath(doctor.id)}><FiCalendar /> Book an appointment</Link>
        </div>}
        <h2>More from Sukam Blogs</h2>
        <div className="post-next">
          {more.map(item => <Link key={item.id} to={"/" + item.id}>
            <img loading="lazy" src={item.image} alt="" />
            <span>{item.title}</span><FiArrowRight />
          </Link>)}
        </div>
      </div>
    </div>
  );
}
