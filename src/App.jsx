import React from "react";
import "./App.css";

const services = [
  {
    icon: "⌘",
    title: "Web Development",
    description: "Fast, responsive websites designed to help your business stand out online."
  },
  {
    icon: "☁",
    title: "Cloud Solutions",
    description: "Reliable cloud infrastructure to help your applications grow with confidence."
  },
  {
    icon: "▥",
    title: "Data Analytics",
    description: "Turn complex data into clear insights that support better decisions."
  }
];

function App() {
  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="logo" href="#home" aria-label="TechNova home">TechNova<span>.</span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="#contact">Let’s talk <span>↗</span></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot"></span> TECHNOLOGY THAT MOVES YOU FORWARD</p>
            <h1>Build what’s next.<br /><span>Make it matter.</span></h1>
            <p className="hero-description">
              We turn ambitious ideas into thoughtful digital experiences,
              combining technology, design and strategy to help businesses grow.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">Explore our services <span>→</span></a>
              <a className="text-link" href="#about">Discover TechNova <span>↗</span></a>
            </div>
            <div className="hero-note">
              <div className="avatar-stack"><span> T </span><span> N </span><span> + </span></div>
              <p><strong>Ideas into impact.</strong><br />A smarter way to move forward.</p>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract digital technology illustration">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>
            <div className="glow"></div>
            <div className="core"><span>TN</span><small>DIGITAL<br />STUDIO</small></div>
            <div className="floating-card card-top"><span className="mini-icon">✳</span><div><b>Creative thinking</b><small>Ideas with purpose</small></div></div>
            <div className="floating-card card-bottom"><span className="mini-icon">⌁</span><div><b>Smart technology</b><small>Built for tomorrow</small></div></div>
            <div className="spark spark-one">✦</div><div className="spark spark-two">✧</div>
          </div>
          <div className="hero-index"><span>01</span><i></i><span>03</span></div>
        </section>

        <section className="trust-strip">
          <span>THOUGHTFUL BY DESIGN</span><span>✳</span><span>BUILT FOR PEOPLE</span><span>✳</span><span>READY FOR WHAT’S NEXT</span>
        </section>

        <section className="about section" id="about">
          <div className="section-kicker">01 / WHO WE ARE</div>
          <div className="about-content">
            <h2>Good technology<br />starts with <em>good ideas.</em></h2>
            <div>
              <p>TechNova is a digital solutions studio focused on making technology useful, accessible and impactful. We bring clear thinking and practical execution to every project.</p>
              <a className="underlined-link" href="#contact">Get to know us <span>↗</span></a>
            </div>
          </div>
        </section>

        <section className="services-section section" id="services">
          <div className="section-heading">
            <div><div className="section-kicker">02 / WHAT WE DO</div><h2>Solutions for a<br /><em>digital world.</em></h2></div>
            <p>From the first idea to the final launch, we help you make the most of technology.</p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <div className="service-top"><span className="service-icon">{service.icon}</span><span className="service-number">0{index + 1}</span></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" aria-label={`Enquire about ${service.title}`}>↗</a>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-kicker">03 / START A CONVERSATION</div>
          <h2>Have a good idea?<br /><em>Let’s make it real.</em></h2>
          <p>Tell us what you’re thinking. We’d love to hear about your next project.</p>
          <a className="button button-light" href="mailto:hello@technova.example">Get in touch <span>↗</span></a>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home">TechNova<span>.</span></a>
        <p>© {new Date().getFullYear()} TechNova. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
