import React, { useEffect, useRef, useState } from "react";
import { FiHeadphones, FiPause, FiPlay, FiSquare } from "react-icons/fi";
import "./ReadAloud.css";

// Short utterances keep long articles playing reliably across speech engines.
function readingParts(root, selector, start) {
  const blocks = Array.from(root.querySelectorAll(selector));
  const parts = [];
  function add(text) {
    const words = text.trim().replace(/\s+/g, " ");
    if (!words) return;
    const chunks = words.match(/.{1,180}(?:\s|$)|\S+/g);
    parts.push(...chunks.map(chunk => chunk.trim()));
  }

  function read(element) {
    if (element.matches('button, nav, select, svg, [aria-hidden="true"], [hidden]')) return;
    if (element.matches("table")) {
      const [header, ...rows] = element.rows;
      if (!header) return;
      rows.forEach(row => {
        add(Array.from(row.cells, (cell, i) =>
          [header.cells[i]?.textContent, cell.textContent].filter(Boolean).join(": ")
        ).join(". "));
      });
      return;
    }
    // Keep inline emphasis together, but separate headings, list items and paragraphs.
    let line = "";
    element.childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) line += node.textContent;
      else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.matches("strong, b, em, i, u, small, sub, sup, code")) line += node.textContent;
        else {
          add(line);
          line = "";
          read(node);
        }
      }
    });
    add(line);
  }
  blocks.slice(start).forEach(read);
  return parts;
}

export default function ReadAloud({ root, selector, start = 0 }) {
  const [state, setState] = useState("idle");
  const [message, setMessage] = useState("");
  const current = useRef(null);
  const synth = window.speechSynthesis;

  useEffect(() => {
    function cancel() {
      if (!current.current) return;
      current.current = null;
      synth.cancel();
    }
    function onHide() {
      cancel();
      setState("idle");
    }
    window.addEventListener("pagehide", onHide);
    return () => {
      window.removeEventListener("pagehide", onHide);
      cancel();
    };
  }, [synth]);

  function stop() {
    current.current = null;
    synth.cancel();
    setState("idle");
  }

  function listen() {
    if (!synth || !window.SpeechSynthesisUtterance) {
      setMessage("Read aloud is unavailable in this browser. Try a browser with speech support.");
      return;
    }
    const parts = readingParts(root.current, selector, start);
    if (synth.paused) synth.resume();
    const voices = synth.getVoices?.() || [];
    const voice = voices.find(item => item.lang === "en-IN") ||
      voices.find(item => item.lang.startsWith("en-"));
    setMessage("");
    setState("playing");
    function play(index) {
      if (index >= parts.length) {
        current.current = null;
        setState("idle");
        return;
      }
      const speech = new window.SpeechSynthesisUtterance(parts[index]);
      current.current = speech;
      if (voice) speech.voice = voice;
      speech.lang = voice?.lang || "en-IN";
      speech.rate = 0.95;
      speech.onend = () => {
        if (current.current === speech) play(index + 1);
      };
      speech.onerror = () => {
        if (current.current !== speech) return;
        current.current = null;
        setState("idle");
        setMessage("Audio couldn't play. Check that your device has an English voice and try again.");
      };
      synth.speak(speech);
    }
    play(0);
  }

  function toggle() {
    if (state === "idle") listen();
    else if (state === "playing") {
      synth.pause();
      setState("paused");
    } else {
      synth.resume();
      setState("playing");
    }
  }

  return (
    <div className="read-aloud">
      <button type="button" onClick={toggle} onBlur={() => setMessage("")}
        title={state === "idle" ? "Read aloud from this section" : undefined}>
        {state === "idle" ? <><FiHeadphones /> Listen</> :
          state === "playing" ? <><FiPause /> Pause</> : <><FiPlay /> Resume</>}
      </button>
      {state !== "idle" && (
        <button type="button" aria-label="Stop listening" title="Stop listening" onClick={stop}><FiSquare /></button>
      )}
      {message && <span role="status">{message}</span>}
    </div>
  );
}
