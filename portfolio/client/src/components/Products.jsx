import React from "react";
import ThreeDTilt from "./ThreeDTilt";
import "./Products.css";

const FALLBACK_PRODUCTS = [
  {
    id: 1,
    title: "Territory AI",
    description:
      "A gamified geo-spatial fitness app where users walk/jog in real life to conquer map territory. Features solo and group battle modes.",
    status: "In Development",
    icon: "🗺️",
    url: "https://koderainfotech.com/offerings/territory-ai",
    stack: ["React Native", "Node.js", "MapBox", "PostgreSQL"],
  },
  {
    id: 2,
    title: "SkillSwap",
    description:
      "A peer-to-peer skill exchange platform with SkillCoin currency, designed to connect students and professionals.",
    status: "In Development",
    icon: "🔄",
    url: "https://koderainfotech.com/offerings/skillswap",
    stack: ["React", "Express", "MongoDB", "Socket.io"],
  },
  {
    id: 3,
    title: "Clutch CRM",
    description:
      "An internal CRM tool built for managing leads, clients, and team workflows.",
    status: "Live — Internal Use",
    icon: "📋",
    url: null,
    stack: ["React", "Node.js", "MySQL", "Redis"],
  },
  {
    id: 4,
    title: "Loc8",
    description:
      "A smart attendance tracking tool built for colleges and businesses, using location-based check-in technology to automate and simplify attendance management.",
    status: "Developed",
    icon: "📍",
    url: null,
    stack: ["Flutter", "Firebase", "Google Maps API"],
  },
  {
    id: 5,
    title: "K-Bot",
    description:
      "Our smart AI assistant — chatbot today, robot tomorrow. Custom-trained on your business for websites & WhatsApp.",
    status: "In Development",
    icon: "🤖",
    url: "https://koderainfotech.com/offerings/k-bot",
    stack: ["Python", "FastAPI", "OpenAI", "WhatsApp API"],
  },
];

const statusColor = (status) => {
  if (status.includes("Live")) return "status-live";
  if (status.includes("Development")) return "status-dev";
  return "status-done";
};

const Products = ({ products }) => {
  const items = products?.length ? products : FALLBACK_PRODUCTS;

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="section-header center">
          <p className="section-label">Our Products</p>
          <h2 className="section-title">
            What We're <span className="highlight">Building</span>
          </h2>
          <div className="title-line" />
          <p className="products-subtitle">
            We don't just build for clients — we build our own products too.
          </p>
        </div>

        <div className="products-grid">
          {items.map((p, i) => (
            <ThreeDTilt
              key={p.id}
              className="product-card"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="product-header">
                <div className="product-icon">{p.icon}</div>
                <span className={`product-status ${statusColor(p.status)}`}>
                  {p.status}
                </span>
              </div>

              <h3 className="product-title">{p.title}</h3>
              <p className="product-desc">{p.description}</p>

              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="product-learn-more"
                >
                  Learn More →
                </a>
              )}

              {/* Mockup frame with stack overlay */}
              <div className="product-mockup">
                <div className="mockup-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="mockup-body">
                  <div className="mockup-line w70" />
                  <div className="mockup-line w50" />
                  <div className="mockup-line w80" />
                  <div className="mockup-line w40" />
                </div>

                {/* Stack overlay — slides up on card hover */}
                {p.stack?.length > 0 && (
                  <div className="stack-overlay">
                    <p className="stack-label">Tech Stack</p>
                    <div className="stack-tags">
                      {p.stack.map((tech) => (
                        <span key={tech} className="stack-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ThreeDTilt>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
