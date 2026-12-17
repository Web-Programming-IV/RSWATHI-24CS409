import { Link } from "react-router-dom";
import "../styles/Home.css";

const benefits = [
  {
    number: "01",
    icon: "↗",
    title: "Smart machinery sharing",
    description:
      "Find the right tractor, harvester, or tool nearby—without the cost of owning every machine.",
  },
  {
    number: "02",
    icon: "₹",
    title: "More affordable rentals",
    description:
      "Make the most of your budget with practical, transparent access to equipment when you need it.",
  },
  {
    number: "03",
    icon: "⌁",
    title: "Booking made simple",
    description:
      "Spend less time coordinating and more time in the field with an easy digital booking journey.",
  },
];

const steps = [
  ["01", "Discover", "Browse available machinery and find a good fit for your work."],
  ["02", "Connect", "Choose Farmer or Machinery Owner and arrange a rental."],
  ["03", "Grow", "Put the right equipment to work and make the season count."],
];

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero__image" aria-hidden="true" />
        <div className="hero__shade" aria-hidden="true" />
        <div className="page-container hero__content">
          <span className="hero__eyebrow">
            <span /> A little more growing, together
          </span>
          <h1>
            Grow More.
            <br />
            <em>Share Smarter.</em>
          </h1>
          <p>
            Empowering farmers through smart agricultural machinery sharing.
            Find, rent and manage farming equipment with ease.
          </p>
          <div className="hero__actions">
            <Link className="button button--light" to="/register">
              Get started <span aria-hidden="true">↗</span>
            </Link>
            <a className="hero__secondary" href="#features">
              Explore features <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero__caption">
            <span className="hero__caption-line" />
            Better access. Stronger harvests.
          </div>
        </div>
        <div className="hero__stamp" aria-hidden="true">
          <span>Grow</span>
          <span>together</span>
          <span>✳</span>
        </div>
      </section>

      <section className="section why-section" id="features">
        <div className="page-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Good tools. Good neighbors.</p>
              <h2>Why grow with FarmOrbit?</h2>
            </div>
            <p className="section-heading__aside">
              The right machinery, at the right moment, can make all the
              difference.
            </p>
          </div>
          <div className="benefit-grid">
            {benefits.map((benefit) => (
              <article className="benefit-card" key={benefit.number}>
                <div className="benefit-card__top">
                  <span className="benefit-card__icon">{benefit.icon}</span>
                  <span className="benefit-card__number">{benefit.number}</span>
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
                <span aria-hidden="true" className="benefit-card__arrow">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="page-container about-section__grid">
          <div className="about-section__photo">
            <img
              alt="A farmer walking through sunlit green crop rows"
              loading="lazy"
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85"
            />
            <div className="about-photo-note">
              <span>✳</span>
              Made for the people who grow
            </div>
          </div>
          <div className="about-section__copy">
            <p className="eyebrow">A better way to share</p>
            <h2>Big harvests start with a helping hand.</h2>
            <p>
              FarmOrbit brings farmers and machinery owners closer. Instead of
              equipment sitting idle or a farmer going without, we make it
              easier to find one another and put useful machinery to work.
            </p>
            <p>
              It’s a simple idea with room to grow: share resources, support
              local farming communities, and make every season a little
              brighter.
            </p>
            <Link className="text-link" to="/register">
              Be part of the growing community <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section how-section" id="how-it-works">
        <div className="page-container">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">Simple as the seasons</p>
            <h2>From search to soil.</h2>
            <p>Three clear steps to get your next job moving.</p>
          </div>
          <div className="steps-grid">
            {steps.map(([number, title, description]) => (
              <article className="step-card" key={number}>
                <span className="step-card__number">{number}</span>
                <div className="step-card__line" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="page-container closing-cta__inner">
          <div>
            <p className="eyebrow">There’s room for everyone</p>
            <h2>Let’s make the next season your best one yet.</h2>
          </div>
          <Link className="button button--light" to="/register">
            Get started <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
