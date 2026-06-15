import React from "react";
import ThreeDTilt from "./ThreeDTilt";
import "./AboutUs.css";

const AboutUs = ({ about }) => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Who We Are</p>
          <h2 className="section-title">
            About <span className="highlight">KoderaInfotech</span>
          </h2>
          <div className="title-line" />
        </div>

        <div className="about-layout">
          <div className="about-text">
            <p className="about-description">
              {about?.description ||
                "KoderaInfotech is a hybrid Product Studio and Talent Incubator based in Hyderabad, India. Founded with a mission to bridge the gap between student talent and real-world technology delivery, we operate across 11 service lines — from Final Year Projects and Freelancing to building our own SaaS products. Our team of 9–12 members works lean, moves fast, and builds with purpose."}
            </p>
            <div className="about-mission">
              <div className="mission-icon">🎯</div>
              <div>
                <h4 className="mission-title">Our Mission</h4>
                <p className="mission-text">
                  Bridge the gap between student talent and real-world technology
                  delivery — building products that matter while growing the next
                  generation of developers.
                </p>
              </div>
            </div>
          </div>

          <div className="about-highlights">
            {(about?.highlights || [
              { icon: "🔀", title: "Hybrid Model", desc: "Product Studio + Talent Incubator" },
              { icon: "📊", title: "11 Service Lines", desc: "End-to-end tech delivery" },
              { icon: "📍", title: "Hyderabad Based", desc: "Chandanagar, Telangana" },
              { icon: "👥", title: "Lean Team", desc: "9–12 focused members" },
            ]).map((h, i) => (
              <ThreeDTilt
                key={i}
                className="highlight-card"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="highlight-icon">{h.icon}</div>
                <div>
                  <h4 className="highlight-title">{h.title}</h4>
                  <p className="highlight-desc">{h.desc}</p>
                </div>
              </ThreeDTilt>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
