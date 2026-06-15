import React, { useEffect, useRef, useState } from "react";
import ThreeDTilt from "./ThreeDTilt";
import "./Stats.css";

const FALLBACK_STATS = [
  { value: "11", label: "Service Lines" },
  { value: "9–12", label: "Team Members" },
  { value: "3", label: "Products in Development" },
  { value: "HYD", label: "Hyderabad, India" },
];

const useCountUp = (target, active, duration = 1800) => {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;

    const num = parseInt(target);
    if (isNaN(num)) {
      setCount(target);
      return;
    }

    let current = 0;
    const totalSteps = duration / 16;
    const step = Math.ceil(num / totalSteps);

    const timer = setInterval(() => {
      current = Math.min(current + step, num);
      setCount(current);
      if (current >= num) clearInterval(timer);
    }, 16);

    return () => clearInterval(timer);
  }, [active, target, duration]);

  return count;
};

const StatCard = ({ value, label }) => {
  const [visible, setVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    const el = cardRef.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  const num = parseInt(value);
  const isNumeric = !isNaN(num) && !value.includes("–");
  const displayNum = useCountUp(num, visible);

  return (
    <div ref={cardRef} style={{ width: "100%" }}>
      <ThreeDTilt className="stat-card">
        <div className="stat-value">
          {isNumeric ? displayNum : value}
        </div>
        <div className="stat-label">{label}</div>
      </ThreeDTilt>
    </div>
  );
};

const Stats = ({ stats }) => {
  const items = stats?.length ? stats : FALLBACK_STATS;

  return (
    <section id="stats" className="stats-section">
      <div className="stats-bg-gradient" />
      <div className="container">
        <div className="section-header center">
          <p className="section-label">Numbers</p>
          <h2 className="section-title">
            At a <span className="highlight">Glance</span>
          </h2>
          <div className="title-line" />
        </div>
        <div className="stats-grid">
          {items.map((s, idx) => (
            <StatCard key={idx} value={s.value} label={s.label} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;