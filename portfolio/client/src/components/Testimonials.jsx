import React from "react";
import ThreeDTilt from "./ThreeDTilt";
import "./Testimonials.css";

const FALLBACK_TESTIMONIALS = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Startup Founder",
    quote: "KoderaInfotech delivered our MVP in record time. Their team understood our vision perfectly and the quality exceeded our expectations.",
    avatar: "RS",
  },
  {
    id: 2,
    name: "Priya Reddy",
    role: "College Placement Officer",
    quote: "The training programs they conducted at our college were outstanding. Students gained real skills and several got placed directly.",
    avatar: "PR",
  },
  {
    id: 3,
    name: "Aditya Kumar",
    role: "E-Commerce Business Owner",
    quote: "From design to deployment, everything was handled professionally. Our online sales increased by 200% after the new website launch.",
    avatar: "AK",
  },
];

const Testimonials = ({ testimonials }) => {
  const items = testimonials?.length ? testimonials : FALLBACK_TESTIMONIALS;

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="section-header center">
          <p className="section-label">Testimonials</p>
          <h2 className="section-title">
            What People <span className="highlight">Say</span>
          </h2>
          <div className="title-line" />
        </div>

        <div className="testimonials-grid">
          {items.map((t, i) => (
            <ThreeDTilt
              key={t.id}
              className="testimonial-card"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className="testimonial-quote">
                <span className="quote-mark">"</span>
                <p className="quote-text">{t.quote}</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">{t.avatar}</div>
                <div>
                  <h4 className="author-name">{t.name}</h4>
                  <p className="author-role">{t.role}</p>
                </div>
              </div>
            </ThreeDTilt>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
