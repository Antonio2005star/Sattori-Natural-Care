import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import LeafParticles from "../components/LeafParticles";
import { products } from "../data/products";
import heroPhoto from "../data/Sattori New/Mix.png";

// Decorative floating botanical dust for the hero — pure CSS, no JS animation loop.
const heroDust = [
  { x: "6%", y: "20%", s: "0.5rem", tone: "gold", o: 0.42, t: "18s", d: "-2s" },
  { x: "17%", y: "70%", s: "0.3rem", tone: "sage", o: 0.45, t: "15s", d: "-9s" },
  { x: "29%", y: "10%", s: "0.36rem", tone: "sage", o: 0.4, t: "20s", d: "-5s" },
  { x: "41%", y: "82%", s: "0.55rem", tone: "gold", o: 0.38, t: "22s", d: "-12s" },
  { x: "52%", y: "26%", s: "0.3rem", tone: "gold", o: 0.46, t: "16s", d: "-4s" },
  { x: "63%", y: "12%", s: "0.62rem", tone: "sage", o: 0.36, t: "21s", d: "-8s" },
  { x: "73%", y: "84%", s: "0.4rem", tone: "gold", o: 0.4, t: "17s", d: "-1s" },
  { x: "85%", y: "40%", s: "0.48rem", tone: "sage", o: 0.42, t: "19s", d: "-6s" },
  { x: "93%", y: "72%", s: "0.32rem", tone: "gold", o: 0.45, t: "14s", d: "-11s" },
  { x: "11%", y: "46%", s: "0.26rem", tone: "gold", o: 0.4, t: "13s", d: "-7s" },
  { x: "38%", y: "40%", s: "0.44rem", tone: "sage", o: 0.34, t: "23s", d: "-3s" },
  { x: "79%", y: "22%", s: "0.28rem", tone: "gold", o: 0.44, t: "14.5s", d: "-10s" },
];

const featuredProducts = products.slice(0, 3);

const trustPoints = [
  {
    title: "Kerala-Made Recipes",
    text: "Traditional botanicals and time-tested family rituals.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 21c0-7 4-12 8-13 0 7-3 12-8 13Z" />
        <path d="M12 21c0-5-3-9-7-10 0 5 3 9 7 10Z" />
        <path d="M12 21v-6" />
      </svg>
    ),
  },
  {
    title: "Naturally Inspired",
    text: "Plant-led formulas with simple, honest ingredients.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3.5c3.2 3.6 5.5 6.7 5.5 9.6a5.5 5.5 0 1 1-11 0c0-2.9 2.3-6 5.5-9.6Z" />
        <path d="M9.4 13.6a2.6 2.6 0 0 0 2.6 2.6" />
      </svg>
    ),
  },
  {
    title: "Made for Indian Climates",
    text: "Care that holds up to changing water, weather and routines.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.6v2.1M12 19.3v2.1M4.9 4.9l1.5 1.5M17.6 17.6l1.5 1.5M2.6 12h2.1M19.3 12h2.1M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="home-hero">
        <LeafParticles className="hero-leaf-particles" />

        <div className="hero-dust" aria-hidden="true">
          {heroDust.map((dot) => (
            <span
              key={`${dot.x}-${dot.y}`}
              className={`hero-dust-dot is-${dot.tone}`}
              style={{
                "--x": dot.x,
                "--y": dot.y,
                "--s": dot.s,
                "--o": dot.o,
                "--t": dot.t,
                "--d": dot.d,
              }}
            />
          ))}
        </div>

        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="eyebrow">Handcrafted in Kerala</p>
            <h1>
              Natural Care for <em>Modern India</em>
            </h1>
            <p className="home-hero-lead">
              Traditional beauty wisdom from Kerala, thoughtfully made into 
              pure handmade soaps for your everyday skin care.
            </p>
            <div className="home-hero-actions">
              <Link to="/shop" className="btn btn-primary">
                Shop Products
              </Link>
              <Link to="/about" className="btn btn-outline">
                Our Story
              </Link>
            </div>
            <p className="home-hero-note">
              Handcrafted in small batches · Inspired by Kerala’s traditional
              beauty rituals
            </p>
          </div>

          <div className="home-hero-visual">
            <LeafParticles className="hero-visual-leaves" count={6} />
            <div className="home-hero-card">
              <img src={heroPhoto} alt="Sattori handmade soap collection" />
            </div>
            <div className="home-hero-badge">
              <span className="home-hero-badge-num">7+</span>
              <span className="home-hero-badge-text">years of handmade soap</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3-icon trust bar */}
      <section className="trust-bar" aria-label="Why choose Sattori">
        <ul className="trust-bar-inner">
          {trustPoints.map((point) => (
            <li key={point.title} className="trust-item">
              <span className="trust-icon" aria-hidden="true">
                {point.icon}
              </span>
              <div>
                <p className="trust-title">{point.title}</p>
                <p className="trust-text">{point.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Featured Products preview */}
      <section className="featured-products">
        <div className="page-shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">The Essentials</p>
              <h2>Featured Products</h2>
              <p className="section-sub">
                Simple, natural care for everyday life
              </p>
            </div>
            <Link to="/shop" className="text-link section-head-link">
              View all products <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="featured-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="featured-more">
            <Link to="/shop" className="btn btn-primary">
              View all products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
