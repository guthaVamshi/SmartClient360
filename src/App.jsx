import { useEffect, useRef, useState } from 'react'
import './App.css'

const services = [
  {
    title: 'Website Creation',
    description:
      'Strategy, UX, copy, and custom development focused on what moves the needle for your business.',
    benefits: ['Custom-fit layout', 'Conversion-ready messaging', 'Launch in weeks'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    gradient: 'linear-gradient(135deg, rgba(87, 243, 255, 0.2), rgba(39, 177, 255, 0.15))',
  },
  {
    title: 'Website Management',
    description:
      'On-demand updates, landing pages, and ongoing enhancements so your site stays sharp.',
    benefits: ['Prioritized requests', 'Content edits handled', 'New campaigns supported'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    gradient: 'linear-gradient(135deg, rgba(39, 177, 255, 0.2), rgba(87, 243, 255, 0.15))',
  },
  {
    title: 'Maintenance Plans',
    description: 'Hosting, backups, monitoring, and performance tuning handled by our team.',
    benefits: ['Patches & backups', '24/7 uptime watch', 'Performance reviews'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    gradient: 'linear-gradient(135deg, rgba(87, 243, 255, 0.15), rgba(39, 177, 255, 0.2))',
  },
  {
    title: 'SEO Basics',
    description: 'Technical setup, search-friendly copy, and analytics visibility baked in.',
    benefits: ['Schema & meta data', 'Speed optimized', 'Analytics-ready'],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    gradient: 'linear-gradient(135deg, rgba(39, 177, 255, 0.15), rgba(87, 243, 255, 0.2))',
  },
]

const proofPoints = [
  {
    label: 'Speed',
    title: 'Launch quickly without cutting corners.',
    detail: 'Streamlined process with weekly checkpoints keeps momentum high.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80',
    gradient: 'linear-gradient(135deg, rgba(87, 243, 255, 0.25), rgba(39, 177, 255, 0.2))',
  },
  {
    label: 'Reliability',
    title: 'A partner who sticks around.',
    detail: 'Ongoing management ensures your site evolves with the business.',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&q=80',
    gradient: 'linear-gradient(135deg, rgba(39, 177, 255, 0.25), rgba(87, 243, 255, 0.2))',
  },
  {
    label: 'Modern Design',
    title: 'Premium visuals, purposeful motion.',
    detail: 'Bold typography, refined palettes, and micro-interactions that feel alive.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',
    gradient: 'linear-gradient(135deg, rgba(87, 243, 255, 0.2), rgba(39, 177, 255, 0.25))',
  },
  {
    label: 'Business Focused',
    title: 'Built for outcomes, not just aesthetics.',
    detail: 'Positioning, messaging, and funnels aligned to your offers.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
    gradient: 'linear-gradient(135deg, rgba(39, 177, 255, 0.2), rgba(87, 243, 255, 0.25))',
  },
]

function App() {
  const [headerSolid, setHeaderSolid] = useState(false)
  const revealRefs = useRef([])

  const addRevealRef = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el)
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setHeaderSolid(window.scrollY > 40)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        }),
      { threshold: 0.2 }
    )

    revealRefs.current.forEach((el) => observer.observe(el))
    return () => {
      revealRefs.current.forEach((el) => observer.unobserve(el))
    }
  }, [])

  const handleContactSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    window.alert(`Thanks ${name || 'there'} — we’ll respond within one business day.`)
    event.currentTarget.reset()
  }

  return (
    <div className="app">
      <header className={`site-header ${headerSolid ? 'is-solid' : ''}`}>
        <div className="brand">SmartClient360</div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="cta ghost" href="#contact">
          Start Your Project
        </a>
      </header>

      <main>
        <section id="home" className="hero reveal" ref={addRevealRef}>
          <div className="hero-content">
            <p className="eyebrow">Premium websites for modern service businesses</p>
            <h1>
              Build, launch, and manage your entire web presence with{' '}
              <span>SmartClient360</span>.
            </h1>
            <p className="lede">
              We craft high-performing websites, handle the updates, and keep everything running so
              you can stay focused on your business.
            </p>
            <div className="hero-ctas">
              <a className="cta primary" href="#contact">
                Start Your Project
              </a>
              <a className="cta secondary" href="#services">
                Explore Services
              </a>
            </div>
          </div>
          <div className="hero-panel">
            <div className="badge">Future-ready</div>
            <h3>Full-cycle website partner</h3>
            <ul>
              <li>Strategy & UX</li>
              <li>Design & development</li>
              <li>Management & growth</li>
            </ul>
            <div className="hero-metric">
              <span>2 week</span>
              <p>Average kickoff to prototype</p>
            </div>
          </div>
        </section>

        <section className="contact-strip reveal" ref={addRevealRef}>
          <p>Ready for a site that feels built for tomorrow?</p>
          <a className="cta primary" href="#contact">
            Talk With Us
          </a>
        </section>

        <div className="parallax-band" aria-hidden="true">
          <div className="parallax-content">
            <span>Speed</span>
            <span>Reliability</span>
            <span>Modern Design</span>
            <span>Business Focused</span>
          </div>
        </div>

        <section id="services" className="section reveal" ref={addRevealRef}>
          <div className="section-heading">
            <p className="eyebrow">Services</p>
            <h2>Everything you need to launch and keep momentum.</h2>
            <p>
              SmartClient360 operates as your end-to-end website arm—from the first planning call to
              the hundredth enhancement.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.title} className="service-card">
                <div className="service-image-wrapper">
                  <img src={service.image} alt={service.title} className="service-image" />
                  <div className="service-gradient" style={{ background: service.gradient }}></div>
                </div>
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section split reveal" ref={addRevealRef}>
          <div>
            <p className="eyebrow">Why SmartClient360</p>
            <h2>Premium delivery with a small-team feel.</h2>
            <p>
              We’re a startup built specifically for small and mid-sized businesses that need an
              experienced website partner without the agency bloat. Expect responsive communication,
              clear accountability, and work that looks like the future.
            </p>
          </div>
          <div className="proof-grid">
            {proofPoints.map((point) => (
              <article key={point.label} className="proof-card">
                <div className="proof-image-wrapper">
                  <img src={point.image} alt={point.label} className="proof-image" />
                  <div className="proof-gradient" style={{ background: point.gradient }}></div>
                </div>
                <div className="proof-content">
                  <span>{point.label}</span>
                  <h3>{point.title}</h3>
                  <p>{point.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section reveal" ref={addRevealRef}>
          <div className="section-heading">
            <p className="eyebrow">About</p>
            <h2>SmartClient360 is the modern web team for growing brands.</h2>
          </div>
          <div className="about-grid">
            <article className="about-card">
              <div className="about-image-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=900&q=80"
                  alt="SmartClient360 founders collaborating"
                  className="about-image"
                />
                <div className="about-gradient"></div>
              </div>
              <div className="about-content">
                <p className="about-kicker">Our story</p>
                <h3>Built for small business momentum</h3>
                <p>
                  SmartClient360 started as a founder-first studio dedicated to removing the friction
                  between an idea and a live, high-performing website. We operate like an embedded
                  product team—lean, experimental, and obsessed with measurable lift.
                </p>
                <p>
                  Every engagement includes strategy jams, rapid prototyping, and transparent
                  checkpoints so you always know what’s next.
                </p>
              </div>
            </article>
            <article className="about-card">
              <div className="about-image-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1485217988980-11786ced9454?w=900&q=80"
                  alt="SmartClient360 mission and vision"
                  className="about-image"
                />
                <div className="about-gradient accent"></div>
              </div>
              <div className="about-content">
                <p className="about-kicker">Mission</p>
                <h3>Simplicity, quality, long-term support</h3>
                <ul>
                  <li>
                    <strong>Simplicity.</strong> Clear roadmaps, decisive communication, and no
                    jargon.
                  </li>
                  <li>
                    <strong>Quality.</strong> Bold design systems, scalable build standards, and
                    purposeful motion.
                  </li>
                  <li>
                    <strong>Support.</strong> Proactive maintenance, optimization cycles, and growth
                    partners who stay on.
                  </li>
                </ul>
                <p>
                  We cap the number of concurrent engagements so every launch and iteration receives
                  senior-level attention.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact reveal" ref={addRevealRef}>
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Tell us about your project.</h2>
            <p>
              Drop a quick note. We’ll respond within one business day with a next-step plan and
              transparent estimate.
            </p>
          </div>
          <div className="contact-content">
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label>
                Name
                <input type="text" name="name" placeholder="Your name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" placeholder="you@company.com" required />
              </label>
              <label>
                Phone
                <input type="tel" name="phone" placeholder="(555) 000-1234" />
              </label>
              <label>
                Tell us about your project
                <textarea
                  name="details"
                  placeholder="What are you building? Timeline? Must-haves?"
                  rows={5}
                  required
                />
              </label>
              <button type="submit" className="cta primary">
                Submit
              </button>
            </form>
            <div className="contact-side">
              <div>
                <h3>Email</h3>
                <a href="mailto:hello@smartclient360.com">hello@smartclient360.com</a>
              </div>
              <div>
                <h3>Phone</h3>
                <a href="tel:+15551234567">(555) 123-4567</a>
              </div>
              <div className="contact-note">
                <p>
                  We dedicate a small number of launches per quarter to keep quality high. Let’s set
                  up a 20-minute discovery call.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} SmartClient360 LLC. All rights reserved.</p>
        <p>Clean, minimal, and built for what’s next.</p>
      </footer>
    </div>
  )
}

export default App
