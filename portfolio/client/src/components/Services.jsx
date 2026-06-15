import React, { useState } from "react";
import "./Services.css";

const SERVICES = [
  {
    id: 1,
    title: "Web & App Development",
    icon: "</>",
    description: "Custom websites and apps for any business",
    details: {
      intro: "From a clean landing page to a full mobile app — we design and build modern, fast, mobile-friendly products that actually convert.",
      includes: [
        "Business websites & landing pages",
        "E-commerce stores with payments",
        "iOS & Android mobile apps",
        "Admin dashboards & internal tools",
        "SEO-ready, fast and mobile-friendly",
        "Free 30-day post-launch support",
      ],
      audience: ["Small Businesses", "Startups", "Creators", "Shops", "Service Providers"],
      steps: ["Discuss goals & features", "Design mockups for approval", "Build & test", "Go live + support"],
    },
  },
  {
    id: 2,
    title: "Final Year Projects",
    icon: "🎓",
    description: "Affordable, high-quality minor and major projects with full ownership.",
    details: {
      intro: "Complete source code, documentation, and full rights included. 100% original projects across all tech domains.",
      includes: [
        "Minor, Major & Custom project packages",
        "Web, Mobile, AI/ML, Data Science, Cybersecurity",
        "Complete source code ownership",
        "Detailed project documentation",
        "Presentation materials provided",
        "Post-delivery support for 30 days",
      ],
      audience: ["Engineering Students", "BCA / MCA", "Diploma Students", "Research Scholars"],
      steps: ["Pick a category", "Choose Minor / Major / Custom", "We build & document", "Handover with support"],
    },
  },
  {
    id: 3,
    title: "Freelancing & Client Work",
    icon: "🌍",
    description: "Quality work delivered to clients around the world.",
    details: {
      intro: "We take projects from Upwork, Fiverr and Freelancer and deliver them end-to-end — web, design, content and more. Hire us as your remote tech team.",
      includes: [
        "Web & app development on demand",
        "Design, branding and content work",
        "On-time delivery with daily updates",
        "Top-rated style of communication",
        "Fixed-price or hourly engagement",
        "Long-term partnership available",
      ],
      audience: ["Agencies", "Startups", "Solo Founders", "Marketplaces", "Studios"],
      steps: ["Share scope & timeline", "Fixed price + plan", "Daily check-ins", "Handover & support"],
    },
  },
  {
    id: 4,
    title: "Micro SaaS Development",
    icon: "⚙️",
    description: "Simple billing & booking software for local businesses.",
    details: {
      intro: "Affordable SaaS tools built for shops, clinics, salons and small studios. Manage bookings, invoices and customers from one easy dashboard.",
      includes: [
        "Online booking & appointments",
        "Billing & invoice generation",
        "Customer database with WhatsApp follow-ups",
        "Payment links (UPI, cards, QR)",
        "Owner dashboard with daily reports",
        "Pay monthly — no big upfront cost",
      ],
      audience: ["Salons", "Clinics", "Local Shops", "Tutors", "Studios"],
      steps: ["Pick tool (booking, billing, or both)", "We configure for you", "Quick 15 min walkthrough", "Go live & start saving time"],
    },
  },
  {
    id: 5,
    title: "College Training & Internships",
    icon: "🏫",
    description: "Industry-ready training programs and placement drives.",
    details: {
      intro: "Comprehensive learning solutions with expert-led training programs and industry-relevant curriculum.",
      includes: [
        "Professional Development Program (3 months)",
        "Technical Skills Bootcamp (6 months)",
        "Career Transition Program (4 months)",
        "Expert instructors with 10+ years experience",
        "Industry-recognized certifications",
        "Flexible weekend, evening & bootcamp formats",
      ],
      audience: ["College Students", "Fresh Graduates", "Career Switchers", "Working Professionals"],
      steps: ["Choose a program", "Enroll & get schedule", "Learn with live projects", "Placement support"],
    },
  },
  {
    id: 6,
    title: "White Label Development",
    icon: "🏷️",
    description: "Your silent development partner.",
    details: {
      intro: "We build websites, apps, designs and tech solutions under your brand. You handle the client — we handle the build. 100% confidential.",
      includes: [
        "Websites, apps & dashboards under your brand",
        "Branding, design and creative work",
        "NDA-protected confidential delivery",
        "White-labeled reports & demo links",
        "Dedicated point of contact",
        "Volume discounts for ongoing work",
      ],
      audience: ["Marketing Agencies", "Design Studios", "Branding Firms", "Consultants", "Freelancers"],
      steps: ["Sign NDA", "We quote for you", "Build under your brand", "Source + docs handover"],
    },
  },
  {
    id: 7,
    title: "Content & Social Media",
    icon: "📱",
    description: "Creating content and managing your social accounts.",
    details: {
      intro: "We plan, shoot, edit and post — so your brand stays active and growing on Instagram, YouTube, LinkedIn and more.",
      includes: [
        "Reels, shorts & long-form videos",
        "Posters, carousels & branded graphics",
        "Monthly content calendar",
        "Caption writing & hashtag strategy",
        "Posting & community replies",
        "Monthly growth reports",
      ],
      audience: ["Local Brands", "Coaches", "Restaurants", "D2C Stores", "Personal Brands"],
      steps: ["Brand & audience audit", "30-day calendar plan", "Shoot & edit", "Schedule & track"],
    },
  },
  {
    id: 8,
    title: "Online Courses",
    icon: "📚",
    description: "Structured courses with live classes and mentorship.",
    details: {
      intro: "Structured learning paths covering theoretical concepts and practical implementations — led by industry professionals.",
      includes: [
        "Live classes + recorded sessions",
        "Programming, databases & system design",
        "Resume building & interview prep",
        "Portfolio development support",
        "Networking events & community",
        "Industry-recognized certificates",
      ],
      audience: ["Students", "Job Seekers", "Working Professionals", "Career Switchers"],
      steps: ["Pick a course", "Join live sessions", "Build projects", "Get certified"],
    },
  },
  {
    id: 9,
    title: "SkillSwap Platform",
    icon: "🔄",
    description: "Exchange skills — no money needed.",
    details: {
      intro: "A community platform where people teach what they know and learn what they want — directly from each other. Trade a coding lesson for a guitar class.",
      includes: [
        "Match with people by skill & interest",
        "1-on-1 sessions and group sessions",
        "Built-in chat and video calls",
        "Skill verification & reviews",
        "Local + global skill matching",
        "Early access for beta users",
      ],
      audience: ["Students", "Hobbyists", "Creators", "Self-learners", "Communities"],
      steps: ["List your skill", "Browse & match", "Schedule a session", "Swap & grow"],
    },
  },
  {
    id: 10,
    title: "Territory AI",
    icon: "🗺️",
    description: "Walk. Jog. Conquer territory.",
    details: {
      intro: "A gamified fitness app where every step paints the map. Walk or jog to capture territory solo, defend it from friends, and join team modes.",
      includes: [
        "Real-world GPS-based territory capture",
        "Solo & team game modes",
        "Daily streaks, badges & leaderboards",
        "AI coach to match your fitness level",
        "Safe routes & community challenges",
        "Free to play — premium perks optional",
      ],
      audience: ["Runners", "Walkers", "Fitness Beginners", "Friend Groups", "College Clubs"],
      steps: ["Download app", "Set your zone", "Start walking/jogging", "Capture & defend"],
    },
  },
  {
    id: 11,
    title: "K-Bot",
    icon: "🤖",
    description: "Our smart AI assistant — chatbot today, robot tomorrow.",
    details: {
      intro: "K-Bot starts as a powerful AI chatbot that answers, automates and assists. Roadmap: a physical robot with computer vision that can see, move and help.",
      includes: [
        "AI chatbot for websites & WhatsApp",
        "Custom-trained on your business",
        "Voice assistant capabilities",
        "Smart home & IoT integrations (roadmap)",
        "Computer vision for physical robot (roadmap)",
        "Early supporter perks available",
      ],
      audience: ["Businesses", "Schools", "Innovators", "Tech Enthusiasts", "Investors"],
      steps: ["Define use case", "Train on your data", "Deploy on your channels", "Monitor & improve"],
    },
  },
];

const Services = () => {
  const [expanded, setExpanded] = useState(null);

  const handleCardClick = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  const handleOverlayClick = () => setExpanded(null);

  const activeService = SERVICES.find((s) => s.id === expanded);

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header center">
          <p className="section-label">What We Do</p>
          <h2 className="section-title">
            Our <span className="highlight">Services</span>
          </h2>
          <div className="title-line" />
          <p className="services-subtitle">
            We operate across 11 service lines — from building MVPs to training
            the next generation of developers.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div
              key={s.id}
              className={`service-card ${expanded === s.id ? "active" : ""}`}
              onClick={() => handleCardClick(s.id)}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="service-icon">{s.icon}</div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.description}</p>
              <div className="service-bar" />
              <div className="service-tap-hint">Tap to explore →</div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {expanded && activeService && (
        <div className="service-modal-overlay" onClick={handleOverlayClick}>
          <div className="service-modal" onClick={(e) => e.stopPropagation()}>
            <button className="service-modal-close" onClick={() => setExpanded(null)}>✕</button>

            <div className="service-modal-header">
              <div className="service-modal-icon">{activeService.icon}</div>
              <div>
                <h2 className="service-modal-title">{activeService.title}</h2>
                <p className="service-modal-intro">{activeService.details.intro}</p>
              </div>
            </div>

            <div className="service-modal-body">
              <div className="service-modal-col">
                <h4 className="service-modal-section-title">What's Included</h4>
                <ul className="service-modal-list">
                  {activeService.details.includes.map((item, i) => (
                    <li key={i}>
                      <span className="service-modal-check">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-modal-col">
                <h4 className="service-modal-section-title">Who It's For</h4>
                <div className="service-modal-tags">
                  {activeService.details.audience.map((tag, i) => (
                    <span key={i} className="service-modal-tag">{tag}</span>
                  ))}
                </div>

                <h4 className="service-modal-section-title" style={{ marginTop: "24px" }}>How We Work</h4>
                <div className="service-modal-steps">
                  {activeService.details.steps.map((step, i) => (
                    <div key={i} className="service-modal-step">
                      <span className="service-modal-step-num">{i + 1}</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;