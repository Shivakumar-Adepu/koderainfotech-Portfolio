import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import Products from "./components/Products";
import Projects from "./components/Projects";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./index.css";

const FALLBACK = {
  company: {
    name: "KoderaInfotech",
    tagline: "Building Products. Incubating Talent.",
    email: "info@koderainfotech.com",
    location: "Hyderabad, India (Chandanagar)",
    github: "https://github.com/KoderaInfotech",
    linkedin: "https://linkedin.com/company/koderainfotech",
  },
  hero: {
    headline: "We Build Products. We Grow Talent.",
    subheadline:
      "KoderaInfotech is a Hyderabad-based Product Studio & Talent Incubator — delivering cutting-edge web, app, and AI solutions while nurturing the next generation of developers.",
  },
  about: {
    description:
      "KoderaInfotech is a hybrid Product Studio and Talent Incubator based in Hyderabad, India. Founded with a mission to bridge the gap between student talent and real-world technology delivery, we operate across 11 service lines — from Final Year Projects and Freelancing to building our own SaaS products. Our team of 9–12 members works lean, moves fast, and builds with purpose.",
    highlights: [
      { icon: "🔀", title: "Hybrid Model", desc: "Product Studio + Talent Incubator" },
      { icon: "📊", title: "11 Service Lines", desc: "End-to-end tech delivery" },
      { icon: "📍", title: "Hyderabad Based", desc: "Chandanagar, Telangana" },
      { icon: "👥", title: "Lean Team", desc: "9–12 focused members" },
    ],
  },
  services: [],
  products: [],
  portfolio: [],
  stats: [
    { value: "11", label: "Service Lines" },
    { value: "9–12", label: "Team Members" },
    { value: "3", label: "Products in Development" },
    { value: "HYD", label: "Hyderabad, India" },
  ],
  testimonials: [],
};

function App() {
  const [data, setData] = useState(FALLBACK);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/portfolio")
      .then((res) => res.json())
      .then((json) => {
        if (json && json.data) setData(json.data);
      })
      .catch(() => {
        console.warn("Backend unreachable — using fallback data");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          flexDirection: "column",
          gap: 16,
          background: "#030f0e",
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            border: "3px solid #051a18",
            borderTop: "3px solid #084742",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
          }}
        />
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            color: "#0d8a80",
            letterSpacing: 3,
            fontSize: 13,
          }}
        >
          LOADING...
        </p>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <Hero data={data.hero} />
      <AboutUs about={data.about} />
      <Services services={data.services} />
      <Products products={data.products} />
      <Projects projects={data.portfolio} />
      <Stats stats={data.stats} />
      <Testimonials testimonials={data.testimonials} />
      <Contact company={data.company} />
      <Footer company={data.company} />
    </>
  );
}

export default App;