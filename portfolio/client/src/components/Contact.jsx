 import React, { useState } from "react";
import ThreeDTilt from "./ThreeDTilt";
import "./Contact.css";

const Contact = ({ company }) => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    setSending(false);
    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header center">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">
            Let's <span className="highlight">Connect</span>
          </h2>
          <div className="title-line" />
        </div>

        <div className="contact-layout">
          <ThreeDTilt className="contact-info">
            <p className="contact-intro">
              Have a project in mind? Want to partner with us or join our team?
              Drop us a message and we'll get back to you.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-item-icon">✉️</div>
                <div>
                  <p className="contact-item-label">Email</p>
                  <a
                    href={`mailto:${company?.email || "info@koderainfotech.com"}`}
                    className="contact-item-value"
                  >
                    {company?.email || "info@koderainfotech.com"}
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon">📍</div>
                <div>
                  <p className="contact-item-label">Location</p>
                  <p className="contact-item-value">
                    {company?.location || "Hyderabad, India (Chandanagar)"}
                  </p>
                </div>
              </div>
            </div>
          </ThreeDTilt>

          <ThreeDTilt className="contact-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project or query..."
                  rows={5}
                  required
                />
              </div>
              <button type="submit" className="btn-primary form-submit" disabled={sending}>
                {sending ? "Sending..." : "Send Message"}
                {!sending && <span className="btn-arrow">→</span>}
              </button>

              {status === "success" && (
                <p className="form-status success">✓ Message sent successfully! We'll get back to you soon.</p>
              )}
              {status === "error" && (
                <p className="form-status error">Something went wrong. Please try again.</p>
              )}
            </form>
          </ThreeDTilt>
        </div>
      </div>
    </section>
  );
};

export default Contact;