import { useState } from "react";
import LeafParticles from "../components/LeafParticles";

// Change this to your real Instagram username when ready
const INSTAGRAM_URL = "https://www.instagram.com/sattori.naturalcare";
const INSTAGRAM_HANDLE = "@sattori.naturalcare";

const faqs = [
  {
    question: "How do I choose the right products for my routine?",
    answer:
      "Our range is built around simple, handmade soaps for gentle everyday cleansing. Browse the shop, or send us a message and we’ll happily help you pick.",
  },
  {
    question: "Are Sattori products suitable for all skin types?",
    answer:
      "Our formulas are inspired by gentle, time-tested Kerala botanicals. As with any new product, we recommend a small patch test first — and if you have specific concerns, reach out before you order.",
  },
  {
    question: "How can I get help with an order or a collaboration?",
    answer:
      "Use the form on this page, email us at hello@sattori.in, or send a DM on Instagram. We usually reply within 1–2 business days.",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Later: connect to Formspree / EmailJS / your backend
    console.log("Contact form submitted:", form);
    setSubmitted(true);
  };

  return (
    <div className="contact-page page-shell">
      <LeafParticles className="contact-leaf-particles" />

      <div className="contact-split">
        {/* Left: direct contact info */}
        <div className="contact-info">
          <p className="eyebrow">Get in Touch</p>
          <h1>We’d love to hear from you</h1>
          <p className="contact-lead">
            Questions about products, orders, or collaboration? Reach out
            directly or send us a message — we usually reply within 1–2
            business days.
          </p>

          <ul className="contact-channels">
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <span className="contact-channel-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle
                      cx="17.2"
                      cy="6.8"
                      r="0.9"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                </span>
                <span className="contact-channel-body">
                  <span className="contact-channel-label">Instagram</span>
                  <span className="contact-channel-value">
                    {INSTAGRAM_HANDLE}
                  </span>
                  <span className="contact-channel-note">
                    Product updates, tips & behind the scenes
                  </span>
                </span>
              </a>
            </li>

            <li>
              <a href="mailto:hello@sattori.in" className="contact-channel">
                <span className="contact-channel-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                    <path d="m4 7.5 8 5.5 8-5.5" />
                  </svg>
                </span>
                <span className="contact-channel-body">
                  <span className="contact-channel-label">Email</span>
                  <span className="contact-channel-value">
                    hello@sattori.in
                  </span>
                  <span className="contact-channel-note">
                    We usually reply within 1–2 business days
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        {/* Right: message form */}
        <div className="contact-form-col">
          <h2 className="contact-form-title">Send us a message</h2>

          {submitted ? (
            <div className="contact-success">
              <div className="contact-success-icon" aria-hidden="true">
                🌿
              </div>
              <h3>Thank you!</h3>
              <p>
                We’ve received your message and will get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: "", email: "", message: "" });
                }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div>
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How can we help?"
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>

      {/* FAQ */}
      <section className="faq" aria-labelledby="faq-title">
        <div className="faq-head">
          <p className="eyebrow">Quick Answers</p>
          <h2 id="faq-title">Frequently asked questions</h2>
        </div>
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.question} className="faq-item">
              <summary>
                {item.question}
                <span className="faq-marker" aria-hidden="true">
                  +
                </span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
