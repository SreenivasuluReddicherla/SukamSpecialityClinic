import React, { Children, useEffect, useRef, useState } from "react";
import { FiList } from "react-icons/fi";
import ReadAloud from "./ReadAloud";
import "../pages/TreatmentGuide.css";

export function GuideSection({ title, children }) {
  return (
    <>
      <h2>{title}</h2>
      {children}
    </>
  );
}

export default function ArticleReader({ children, endTitle, endContent }) {
  const parts = Children.toArray(children);
  const [large, setLarge] = useState(false);
  const [active, setActive] = useState(0);
  const article = useRef(null);
  const contents = useRef(null);

  useEffect(() => {
    const sections = Array.from(article.current.children);
    function followReading() {
      const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const toolbar = contents.current.parentElement;
      const offset = toolbar.querySelector("select").offsetHeight ? toolbar.offsetHeight : 0;
      const next = sections.findIndex(section => section.getBoundingClientRect().bottom > top + offset + 36);
      setActive(next === -1 ? sections.length - 1 : next);
    }
    followReading();
    window.addEventListener("scroll", followReading, { passive: true });
    window.addEventListener("resize", followReading);
    return () => {
      window.removeEventListener("scroll", followReading);
      window.removeEventListener("resize", followReading);
    };
  }, [large]);

  useEffect(() => {
    // Keep the current section visible inside long menus without moving the article.
    const menu = contents.current;
    const link = menu.querySelector("[aria-current]");
    const bounds = menu.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.bottom > bounds.bottom) menu.scrollTop += item.bottom - bounds.bottom + 8;
    else if (item.top < bounds.top) menu.scrollTop += item.top - bounds.top - 8;
  }, [active]);

  const headings = parts.map(part => part.props.title);
  if (endTitle) headings.push(endTitle);
  return (
    <div className="guide-width guide-layout">
      <aside>
        <select value="" aria-label="Jump to section" onChange={event => {
          const target = article.current.children[event.target.value];
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: "start" });
        }}>
          <option value="" disabled>Sections</option>
          {headings.map((heading, i) => <option key={i} value={i}>{heading}</option>)}
        </select>
        <div className="guide-tools">
          <ReadAloud root={article} selector="section" start={active < parts.length ? active : 0} />
          <button type="button" className="guide-size" aria-pressed={large} onClick={() => setLarge(!large)}
            aria-label={large ? "Standard text" : "Larger text"} title={large ? "Standard text" : "Larger text"}>
            <span aria-hidden="true">Aa</span><span>{large ? "Standard text" : "Larger text"}</span>
          </button>
        </div>
        <nav aria-label="On this page" ref={contents}>
          <strong><FiList /> On this page</strong>
          {headings.map((heading, i) => (
            <a href={"#section-" + (i + 1)} key={i} aria-current={active === i ? "location" : undefined}>
              {heading}
            </a>
          ))}
        </nav>
      </aside>
      <article className={large ? "guide-article is-large" : "guide-article"} ref={article}>
        {parts.map((part, i) => (
          <section key={i} id={"section-" + (i + 1)} tabIndex={-1}>{part}</section>
        ))}
        {endTitle && <div id={"section-" + headings.length} tabIndex={-1}>{endContent}</div>}
      </article>
    </div>
  );
}
