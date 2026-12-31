import { Link } from "react-router-dom";
import LeafParticles from "../components/LeafParticles";
import logo from "../data/Sattori New/Sattori-Logo.png";
import storyImage from "../data/Sattori New/about-mission.jpg";
import qualityImage from "../data/Sattori New/about-quality.jpg";
import promiseImage from "../data/Sattori New/about-promise.jpg";

const promiseItems = [
  "Inspired by traditional Kerala wisdom",
  "Nature-inspired, everyday-friendly formulas",
  "Designed for real Indian climates & water",
  "Simple products for everyone",
];

export default function About() {
  return (
    <div className="about-page">
      <LeafParticles className="about-leaf-particles" />

      {/* Editorial header */}
      <section className="about-header">
        <div className="about-header-copy">
          <p className="eyebrow">Our Story</p>
          <h1>
            Handcrafted in Kerala. <em>Made for Modern India.</em>
          </h1>
          <p className="about-lead">
            Sattori began long before it had a name. For more than seven years,
            our family has been crafting natural care products inspired by
            Kerala’s traditional beauty practices, herbs, and time-tested
            rituals.
          </p>
        </div>
        <div className="about-header-mark">
          <img src={logo} alt="Sattori Natural Care" />
        </div>
      </section>

      {/* Alternating image + text sections */}
      <div className="about-rows">
        <section className="about-row">
          <div className="about-row-media">
            <span className="about-row-num" aria-hidden="true">
              01
            </span>
            <img
              src={storyImage}
              alt="Natural handmade soap bars on a wooden board with eucalyptus and sea salt"
              loading="lazy"
            />
          </div>
          <div className="about-row-copy">
            <p className="eyebrow">Our Mission</p>
            <h2>A quiet family ritual, shared with India</h2>
            <p>
              What started as a quiet practice of making pure soaps for our own
              family slowly grew into something we wanted to share —
              simple, honest products that respect both tradition and the
              realities of modern life.
            </p>
            <p>
              We believe good care doesn’t have to be complicated. Every formula
              is made to fit naturally into your day.
            </p>
            <blockquote className="about-quote">
              “Good care doesn’t have to be complicated.”
            </blockquote>
          </div>
        </section>

        <section className="about-row about-row-flip">
          <div className="about-row-media">
            <span className="about-row-num" aria-hidden="true">
              02
            </span>
            <img
              src={qualityImage}
              alt="Fresh herbs, petals and botanicals being ground in a mortar and pestle"
              loading="lazy"
            />
          </div>
          <div className="about-row-copy">
            <p className="eyebrow">Our Quality</p>
            <h2>Rooted in botanicals, made for real life</h2>
            <p>
              Our formulas draw from familiar botanical ingredients used for
              generations in Kerala, thoughtfully adapted for everyday use
              across India’s changing climates and water conditions.
            </p>
            <ul className="about-checklist">
              {promiseItems.map((item) => (
                <li key={item}>
                  <span className="about-check" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12.5 4.3 4.3L19 7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about-row">
          <div className="about-row-media">
            <span className="about-row-num" aria-hidden="true">
              03
            </span>
            <img
              src={promiseImage}
              alt="Lush green tea plantations in Munnar, Kerala"
              loading="lazy"
            />
          </div>
          <div className="about-row-copy">
            <p className="eyebrow">Our Promise</p>
            <h2>From Kerala to every corner of India</h2>
            <p>
              From Kerala to Bengaluru, Hyderabad, Mumbai and beyond, Sattori is
              made for people who want natural care that actually fits into
              their daily routine.
            </p>
            <p>
              Bringing the wisdom of Kerala’s natural care traditions into
              simple, everyday products for everyone.
            </p>
          </div>
        </section>
      </div>

      {/* Closing CTA */}
      <section className="about-cta">
        <div>
          <p className="eyebrow">Discover Sattori</p>
          <h2>Natural care for your everyday routine</h2>
          <p>
            Explore our handmade soaps, made with Kerala’s traditional wisdom.
          </p>
        </div>
        <Link to="/shop" className="btn btn-light">
          Explore Our Products
        </Link>
      </section>
    </div>
  );
}
