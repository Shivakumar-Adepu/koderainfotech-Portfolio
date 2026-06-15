require("dotenv").config();
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(express.json());

// Rate limiter for contact form
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: "Too many requests. Please try again after 15 minutes." },
});

// ─── DATA ────────────────────────────────────────────────────────────────────

const portfolioData = {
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
  services: [
    {
      id: 1,
      title: "Web & App Development",
      icon: "</> ",
      description: "End-to-end web and mobile application development — from UI design to backend APIs and cloud deployment.",
    },
    {
      id: 2,
      title: "Final Year Projects",
      icon: "🎓",
      description: "We help students build impressive final year projects with real-world tech stacks, documentation, and deployment support.",
    },
    {
      id: 3,
      title: "Freelancing & Client Work",
      icon: "🌍",
      description: "We connect skilled developers with international clients, handling projects across the globe with professional delivery.",
    },
    {
      id: 4,
      title: "Micro SaaS Development",
      icon: "⚙️",
      description: "We build focused, lightweight SaaS products that solve specific problems and generate recurring revenue.",
    },
    {
      id: 5,
      title: "College Training & Internships",
      icon: "🏫",
      description: "We partner with colleges to deliver industry-ready training programs, workshops, and placement drives on campus.",
    },
    {
      id: 6,
      title: "White Label Development",
      icon: "🏷️",
      description: "We build complete products under your brand — websites, apps, and tools delivered ready to resell.",
    },
    {
      id: 7,
      title: "Content & Social Media",
      icon: "📱",
      description: "We create and manage content strategies, social media pages, and brand storytelling for businesses.",
    },
    {
      id: 8,
      title: "Online Courses",
      icon: "📚",
      description: "Structured courses with live classes, mentorship programs, and internships designed to make learners industry-ready.",
    },
    {
      id: 9,
      title: "SkillSwap Platform",
      icon: "🔄",
      description: "Our peer-to-peer skill exchange platform lets people trade expertise — learn something new by teaching what you know.",
    },
    {
      id: 10,
      title: "Territory AI",
      icon: "🤖",
      description: "An AI-powered gamified fitness app where users walk/jog in real life to conquer map territory.",
    },
  ],
  products: [
    {
      id: 1,
      title: "Territory AI",
      description:
        "A gamified geo-spatial fitness app where users walk/jog in real life to conquer map territory. Features solo and group battle modes.",
      status: "In Development",
      icon: "🗺️",
    },
    {
      id: 2,
      title: "SkillSwap",
      description:
        "A peer-to-peer skill exchange platform with SkillCoin currency, designed to connect students and professionals.",
      status: "In Development",
      icon: "🔄",
    },
    {
      id: 3,
      title: "Clutch CRM",
      description:
        "An internal CRM tool built for managing leads, clients, and team workflows.",
      status: "Live — Internal Use",
      icon: "📋",
    },
    {
      id: 4,
      title: "Loc8",
      description:
        "A smart attendance tracking tool built for colleges and businesses, using location-based check-in technology to automate and simplify attendance management.",
      status: "Developed",
      icon: "📍",
    },
  ],
  // ── Updated portfolio with real project URLs ──────────────────────────────
  portfolio: [
    { id: 1, title: "Vignesh Balu Infotech",        client: "Client Project",   category: "Web Development", tags: ["React", "Node.js", "MongoDB"],          url: "https://vignesh.baluinfotech.com/" },
    { id: 2, title: "Chocomelts",                   client: "Client Project",   category: "Web Development", tags: ["WordPress", "PHP", "SEO"],               url: "https://stage3.chocomelts.in/" },
    { id: 3, title: "The Mobi Hub",                 client: "Client Project",   category: "Mobile Apps",     tags: ["React", "Firebase", "UI/UX"],            url: "https://www.themobihub.com/" },
    { id: 4, title: "Magnetize My Moments",         client: "Client Project",   category: "Web Development", tags: ["HTML/CSS", "JavaScript", "SEO"],         url: "https://magnetizemymoments.com/" },
    { id: 5, title: "Just Socks",                   client: "Client Project",   category: "SaaS",            tags: ["E-Commerce", "React", "Stripe"],         url: "https://justsocks.in/" },
    { id: 6, title: "Lifeflow Technologies",        client: "Client Project",   category: "Web Development", tags: ["React", "Node.js", "AWS"],               url: "https://lifeflotechnologies.com/" },
    { id: 7, title: "Shivakumar Adepu – Mentorship",client: "FYP Project",     category: "FYP Projects",    tags: ["Next.js", "Tailwind", "Vercel"],         url: "https://shivakumaradepu.vercel.app/mentorship" },
    { id: 8, title: "SkillSwap",                    client: "Internal Product", category: "SaaS",            tags: ["React", "Firebase", "Community"],        url: "https://skillswap-in.vercel.app/" },
    { id: 9, title: "Text Analyzer Pro",            client: "Internal Product", category: "Training",        tags: ["JavaScript", "NLP", "Blogspot"],         url: "https://textanalyzer-pro.blogspot.com/" },
  ],
  stats: [
    { value: "11", label: "Service Lines" },
    { value: "9–12", label: "Team Members" },
    { value: "3", label: "Products in Development" },
    { value: "HYD", label: "Hyderabad, India" },
  ],
  testimonials: [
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
  ],
};

// ─── ROUTES ──────────────────────────────────────────────────────────────────

app.get("/api/portfolio", (req, res) => {
  res.json({ success: true, data: portfolioData });
});

app.get("/api/services", (req, res) => {
  res.json({ success: true, data: portfolioData.services });
});

app.get("/api/products", (req, res) => {
  res.json({ success: true, data: portfolioData.products });
});

app.get("/api/projects", (req, res) => {
  res.json({ success: true, data: portfolioData.portfolio });
});

app.get("/api/testimonials", (req, res) => {
  res.json({ success: true, data: portfolioData.testimonials });
});

app.get("/api/about", (req, res) => {
  res.json({ success: true, data: portfolioData.about });
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: "Name, email, and message are required." });
  }

  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: portfolioData.company.email,
        subject: `New Enquiry from ${name}`,
        html: `<h2>New Enquiry</h2>
               <p><strong>Name:</strong> ${name}</p>
               <p><strong>Email:</strong> ${email}</p>
               <p><strong>Message:</strong> ${message}</p>`,
      });
    } catch (err) {
      console.error("Email error:", err.message);
    }
  }

  console.log(`📩 Contact: ${name} <${email}>`);
  res.json({ success: true, message: "Your enquiry has been received. We'll contact you soon!" });
});

app.get("/api/health", (req, res) => res.json({ status: "ok", timestamp: new Date() }));

app.listen(PORT, () => console.log(`🚀 KoderaInfotech API running on port ${PORT}`));
