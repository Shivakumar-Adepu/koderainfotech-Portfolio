import React, { useState } from "react";
import ThreeDTilt from "./ThreeDTilt";
import "./Projects.css";

import vigneshImg     from "../assets/portfolio/vignesh.png";
import chocomeltsImg  from "../assets/portfolio/chocomelts.png";
import mobihubImg     from "../assets/portfolio/mobihub.png";
import magnetizeImg   from "../assets/portfolio/magnetize.png";
import justsocksImg   from "../assets/portfolio/justsocks.png";
import lifeflowImg    from "../assets/portfolio/lifeflow.png";
import textanalyzerImg from "../assets/portfolio/textanalyzer.png";
import skillswapImg   from "../assets/portfolio/skillswap.png";
import resochImg      from "../assets/portfolio/resoch.png";
import namishreeImg   from "../assets/portfolio/namishree.png";
import villionairesClubImg from "../assets/portfolio/villionairesclub.png"; 
import mentorImg from "../assets/portfolio/mentor.png";
import sarcodynamicsImg from "../assets/portfolio/sarcodynamics.png";
import clutchcrmImg from "../assets/portfolio/clutchcrm.png";
import si3Img from "../assets/portfolio/si3.png";
import loc8Img from "../assets/portfolio/loc8.png";
import traumaAIImg from "../assets/portfolio/traumaAI.png";
import fit_trackImg from "../assets/portfolio/fit_track.png";
import teamcampImg from "../assets/portfolio/teamcamp.png";
import skill_forgeImg from "../assets/portfolio/skill_forge.png";


const CATEGORIES = ["All", "Full Stack", "Final Year Projects", "Mobile Apps","WordPress", "Training"];

const FALLBACK_PROJECTS = [
  {
    id: 1,
    title: "Chocomelts",
    client: "Client Project",
    category: "WordPress",
    tags: ["WordPress", "PHP", "SEO", "E-Commerce"],
    url: "https://stage3.chocomelts.in/",
    image: chocomeltsImg,
  },
  {
    id: 2,
    title: "Villionaires Club",
    client: "Worked on it",
    category: "WordPress",
    tags: ["WordPress", "PHP", "SEO", "E-Commerce"],
    url: "https://villionairesclub.com/",
    image: villionairesClubImg,
  },
  {
    id: 3,
    title: "Magnetize My Moments",
    client: "Client Project",
    category: "Full Stack",
    tags: ["HTML/CSS", "JavaScript", "SEO", "E-Commerce"],
    url: "https://magnetizemymoments.com/",
    image: magnetizeImg,
  },
  {
    id: 4,
    title: "Namishree",
    client: "Worked on it",
    category: "WordPress",
    tags: ["WordPress", "PHP", "SEO"],
    url: "https://namishree.com/",
    image: namishreeImg,
  },
   {
    id: 5,
    title: "The Mobi Hub",
    client: "Client Project",
    category: "WordPress",
    tags: ["WordPress", "PHP", "SEO", "E-Commerce"],
    url: "https://www.themobihub.com/",
    image: mobihubImg,
  },
   {
    id: 6,
    title: "Resoch",
    client: "Worked on it",
    category: "Full Stack",
    tags: ["React", "Node.js", "tailwindcss"],
    url: "https://resoch.in/",
    image: resochImg,
  },
  
  {
    id: 7,
    title: "Just Socks",
    client: "Client Project",
    category: "WordPress",
    tags: ["E-Commerce", "React", "Node.js"],
    url: "https://justsocks.in/",
    image: justsocksImg,
  },
  {
    id: 8,
    title: "Lifeflow Technologies",
    client: "Client Project",
    category: "WordPress",
    tags: ["WordPress", "PHP", "SEO"],
    url: "https://lifeflotechnologies.com/",
    image: lifeflowImg,
  },
   {
    id: 9,
    title: "SkillSwap",
    client: "Internal Product",
    category: "Mobile Apps",
    tags: ["React", "Node.js", "Community", "tailwindcss"],
    url: "https://skillswap-in.vercel.app/",
    image: skillswapImg,
  },
  {
    id: 10,
    title: "Shivakumar Adepu – Mentorship",
    client: "Mentor",
    category: "Training",
    tags: ["Cyber Security", "Ethical Hacking", "WordPress", "Full Stack"],
    url: "https://shivakumaradepu.vercel.app",
    image: mentorImg,
  },
  {
    id: 11,
    title: "Vignesh Balu Infotech",
    client: "Client Project",
    category: "WordPress",
    tags: ["WordPress", "PHP", "SEO", "E-Commerce"],
    url: "https://vignesh.baluinfotech.com/",
    image: vigneshImg,
  },
  {
    id: 12,
    title: "Text Analyzer Pro",
    client: "Internal Product",
    category: "Mobile Apps",
    tags: ["JavaScript", "NLP", "Blogspot"],
    url: "https://textanalyzer-pro.blogspot.com/",
    image: textanalyzerImg,
  },
  {
    id: 13,
    title: "Sarco Dynamics",
    client: "Working on it",
    category: "WordPress",
    tags: ["WordPress", "PHP", "SEO"],
    url: "https://sarcodynamics.com/",
    image: sarcodynamicsImg,
  },
  {
    id: 14,
    title: "CLUTCH CRM",
    client: "Internal Product",
    category: "Full Stack",
    tags: ["reactjs", "nodejs", "tailwindcss"],
    url: "https://clutch-ashy.vercel.app",
    image: clutchcrmImg,
  },
  
  {
    id: 15,
    title: "SI3",
    client: "Internal Product",
    category: "Full Stack",
    tags: ["reactjs", "nodejs", "tailwindcss"],
    url: "https://si3-two.vercel.app/",
    image: si3Img,
  },
  {
    id: 16,
    title: "loc8",
    client: "Internal Product",
    category: "Mobile Apps",
    tags: ["reactjs", "nodejs", "tailwindcss"],
    url: "https://loc8-r941.vercel.app/",
    image: loc8Img,
  },
  {
    id: 17,
    title: "Trauma Insight AI",
    client: "Internal Product",
    category: "Final Year Projects",
    tags: ["reactjs", "nodejs", "tailwindcss"],
    url: "https://trauma-insight-ai.vercel.app/",
    image: traumaAIImg,
  },
  {
    id: 18,
    title: "Nexus Pulse Lab",
    client: "Internal Product",
    category: "Mobile Apps",
    tags: ["reactjs", "nodejs", "tailwindcss"],
    url: "https://nexus-pulse-lab.vercel.app/",
    image: fit_trackImg,
  },
  {
    id: 19,
    title: "Team Camp",
    client: "Internal Product",
    category: "Mobile Apps",
    tags: ["reactjs", "nodejs", "tailwindcss"],
    url: "https://team-camp.vercel.app/",
    image: teamcampImg,
  },
  {
    id: 20,
    title: "Skill Forge AI",
    client: "Internal Product",
    category: "Full Stack",
    tags: ["reactjs", "nodejs", "tailwindcss"],
    url: "https://skill-forge-ai-six.vercel.app/",
    image: skill_forgeImg,
  },

];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredId, setHoveredId] = useState(null);

  const filtered =
    activeFilter === "All"
      ? FALLBACK_PROJECTS
      : FALLBACK_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <div className="section-header center">
          <p className="section-label">Our Work</p>
          <h2 className="section-title">
            Project <span className="highlight">Portfolio</span>
          </h2>
          <div className="title-line" />
        </div>

        <div className="filter-tabs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-tab ${activeFilter === cat ? "active" : ""}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filtered.map((p, i) => (
            <ThreeDTilt
              key={p.id}
              className="portfolio-card"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div
                className="portfolio-preview"
                onMouseEnter={() => setHoveredId(p.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="preview-screenshot"
                  />
                ) : (
                  <div className="preview-placeholder">
                    <span className="preview-icon">🌐</span>
                  </div>
                )}

                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`preview-overlay ${hoveredId === p.id ? "visible" : ""}`}
                >
                  <span className="view-live-btn">View Live ↗</span>
                </a>
              </div>

              <div className="portfolio-info">
                <span className="portfolio-client">{p.client}</span>
                <h3 className="portfolio-title">{p.title}</h3>
                <div className="portfolio-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="portfolio-tag">{t}</span>
                  ))}
                </div>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-url"
                  >
                    {(() => {
                      try { return new URL(p.url).hostname.replace("www.", ""); }
                      catch { return p.url; }
                    })()}
                  </a>
                )}
              </div>
            </ThreeDTilt>
          ))}
        </div>

        <p className="portfolio-note">
          ✦ More projects available on request.{" "}
          <button
            className="note-link"
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Get in touch
          </button>
        </p>
      </div>
    </section>
  );
};

export default Projects;