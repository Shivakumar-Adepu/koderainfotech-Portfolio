import React, { useEffect, useRef } from "react";
import ThreeDCanvas from "./ThreeDCanvas";
import ThreeDTilt from "./ThreeDTilt";
import "./Hero.css";

const TYPED_WORDS = ["Product Studio", "Talent Incubator", "SaaS Builder", "Tech Partner"];

const MARQUEE_PROJECTS = [
  "Chocomelts",
  "Magnetize My Moments",
  "The Mobi Hub",
  "Resoch",
  "Just Socks",
  "Lifeflow Technologies",
  "SkillSwap",
  "Text Analyzer",
  "Shivakumar Adepu – Mentorship",
  "Vignesh Balu Infotech",
  "Sarco Dynamics",
  "clutch CRM",
  "SI3",
  "loc8",
  "Trauma Insight AI",
  "Nexus Pulse Lab",
  "Team Camp",
  "Skill Forge AI",

];

const MarqueeBanner = () => (
  <div className="marquee-wrapper">
    <div className="marquee-track">
      {[...MARQUEE_PROJECTS, ...MARQUEE_PROJECTS].map((name, i) => (
        <span key={i} style={{ display: "flex", alignItems: "center" }}>
          <span className="marquee-item">{name}</span>
          <span className="marquee-dot" />
        </span>
      ))}
    </div>
  </div>
);

const Hero = ({ data }) => {
  const typedRef = useRef(null);
  const wordIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    let timer;
    const type = () => {
      const word = TYPED_WORDS[wordIdx.current];
      if (!deleting.current) {
        typedRef.current.textContent = word.slice(0, ++charIdx.current);
        if (charIdx.current === word.length) {
          deleting.current = true;
          timer = setTimeout(type, 2000);
          return;
        }
      } else {
        typedRef.current.textContent = word.slice(0, --charIdx.current);
        if (charIdx.current === 0) {
          deleting.current = false;
          wordIdx.current = (wordIdx.current + 1) % TYPED_WORDS.length;
        }
      }
      timer = setTimeout(type, deleting.current ? 50 : 90);
    };
    timer = setTimeout(type, 800);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="hero">
      {/* Background effects */}
      <div className="hero-grid-bg" />
      <div className="hero-gradient-orb hero-orb-1" />
      <div className="hero-gradient-orb hero-orb-2" />
      <div className="hero-particles">
        {[...Array(15)].map((_, i) => (
          <span key={i} className="particle" style={{ "--i": i }} />
        ))}
      </div>

      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            <span>Hyderabad-Based Product Studio</span>
          </div>

          <h1 className="hero-headline">
            {data?.headline || "We Build Products. We Grow Talent."}
          </h1>

          <p className="hero-typed-line">
            We are a&nbsp;
            <span className="typed-word" ref={typedRef} />
            <span className="cursor">|</span>
          </p>

          <p className="hero-desc">
            {data?.subheadline ||
              "KoderaInfotech is a Hyderabad-based Product Studio & Talent Incubator — delivering cutting-edge web, app, and AI solutions while nurturing the next generation of developers."}
          </p>

          <div className="hero-ctas">
            <button className="btn-primary" onClick={() => scrollTo("portfolio")}>
              View Our Work
              <span className="btn-arrow">→</span>
            </button>
            <button className="btn-outline" onClick={() => scrollTo("contact")}>
              Get In Touch
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-frame">
            <ThreeDCanvas />
          </div>
          <div className="hero-stats-row">
            <ThreeDTilt className="hero-stat">
              <span className="hero-stat-value">11</span>
              <span className="hero-stat-label">Service Lines</span>
            </ThreeDTilt>
            <ThreeDTilt className="hero-stat">
              <span className="hero-stat-value">4</span>
              <span className="hero-stat-label">Products</span>
            </ThreeDTilt>
            <ThreeDTilt className="hero-stat">
              <span className="hero-stat-value">HYD</span>
              <span className="hero-stat-label">Based</span>
            </ThreeDTilt>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint" onClick={() => scrollTo("about")}>
        <span>Scroll to explore</span>
        <div className="scroll-arrow" />
      </div>

      {/* Marquee Banner */}
      <MarqueeBanner />
    </section>
  );
};

export default Hero;
