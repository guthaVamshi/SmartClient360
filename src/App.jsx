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
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [submittedName, setSubmittedName] = useState('')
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

  const closeSuccessModal = () => {
    setShowSuccessModal(false)
    setSubmittedName('')
  }

  useEffect(() => {
    if (showSuccessModal) {
      document.body.style.overflow = 'hidden'
      const handleEscape = (e) => {
        if (e.key === 'Escape') {
          closeSuccessModal()
        }
      }
      window.addEventListener('keydown', handleEscape)
      return () => {
        document.body.style.overflow = ''
        window.removeEventListener('keydown', handleEscape)
      }
    }
  }, [showSuccessModal])

  const handleContactSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget || event.target.closest('form')
    const formData = new FormData(form)
    
    setIsSubmitting(true)

<<<<<<< HEAD
    // Simulate a brief delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500))

    const userName = formData.get('name') || 'there'
    setSubmittedName(userName)
    setShowSuccessModal(true)
    
    // Reset the form
    if (form) {
      form.reset()
=======
    const templateParams = {
      from_name: formData.get('name'),
      from_email: formData.get('email'),
      phone: formData.get('phone') || 'Not provided',
      message: formData.get('details'),
      to_email: 'hello@smartclient360.com',
      subject: `New Contact Form Submission from ${formData.get('name')}`
    }

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS credentials are not configured. Please check your environment variables.')
      }

      const response = await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey
      )
      
      console.log('EmailJS Success:', response.status, response.text)
      
      // Store the name and show modal
      setSubmittedName(formData.get('name') || 'there')
      setShowSuccessModal(true)
      
      // Reset the form using the stored reference
      if (form) {
        form.reset()
      }
    } catch (error) {
      console.error('EmailJS Error Details:', error)
      window.alert('Sorry, there was an error submitting your form. Please try again or contact us directly at hello@smartclient360.com')
    } finally {
      setIsSubmitting(false)
>>>>>>> 52d41ea (Submit Form UI Changed)
    }
    
    setIsSubmitting(false)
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
              <button type="submit" className="cta primary" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </form>
            <div className="contact-side">
              <div>
                <h3>Email</h3>
                <a href="mailto:sravankumarbodakonda@smartclient360.com">hello@smartclient360.com</a>
              </div>
              <div>
                <h3>Phone</h3>
                <a href="tel:+18015158948">+1 (801) 515-8948</a>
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
        <div className="footer-content">
          <div className="footer-text">
            <p>© {new Date().getFullYear()} SmartClient360 LLC. All rights reserved.</p>
            <p>Clean, minimal, and built for what's next.</p>
          </div>
          <div className="social-links">
            <a 
              href="https://www.facebook.com/smartclient360" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="social-link"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="currentColor"/>
              </svg>
            </a>
            <a 
              href="https://twitter.com/smartclient360" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="social-link"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor"/>
              </svg>
            </a>
            <a 
              href="https://www.linkedin.com/company/smartclient360" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="social-link"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" fill="currentColor"/>
              </svg>
            </a>
            <a 
              href="https://www.instagram.com/smartclient360" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="social-link"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" fill="currentColor"/>
              </svg>
            </a>
            <a 
              href="https://github.com/smartclient360" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="social-link"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {/* Success Modal */}
      {showSuccessModal && (
<<<<<<< HEAD
        <div className="modal-overlay" onClick={closeSuccessModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeSuccessModal} aria-label="Close">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="modal-icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="32" fill="url(#gradient)" opacity="0.2"/>
                <path d="M22 32L28 38L42 24" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#57f3ff"/>
                    <stop offset="1" stopColor="#27b1ff"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h2 className="modal-title">Thanks for reaching out, {submittedName}! 🚀</h2>
            <p className="modal-message">
              We're thrilled you're interested in working with SmartClient360. Your message has been received and our team is already reviewing it.
            </p>
            <p className="modal-timeline">
              We typically respond within <strong>one business day</strong>, but you can expect to hear from us <strong>as soon as possible</strong>. We know great ideas can't wait!
            </p>
            <div className="modal-cta">
              <button className="cta primary" onClick={closeSuccessModal}>
                Got it, thanks!
=======
        <div className="modal-overlay" onClick={() => setShowSuccessModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close" 
              onClick={() => setShowSuccessModal(false)}
              aria-label="Close modal"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            
            <div className="modal-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="60" strokeDashoffset="60">
                  <animate attributeName="stroke-dashoffset" dur="0.5s" to="0" fill="freeze"/>
                </circle>
                <path d="M8 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="10" strokeDashoffset="10">
                  <animate attributeName="stroke-dashoffset" dur="0.3s" begin="0.2s" to="0" fill="freeze"/>
                </path>
              </svg>
            </div>
            
            <h2 className="modal-title">Thank You, {submittedName}!</h2>
            
            <p className="modal-message">
              We've received your message and will get back to you within one business day.
            </p>
            
            <div className="modal-timeline">
              <strong>What happens next?</strong><br />
              Our team will review your project details and reach out to discuss your needs and provide a transparent estimate.
            </div>
            
            <div className="modal-cta">
              <button className="cta primary" onClick={() => setShowSuccessModal(false)}>
                Got It
>>>>>>> 52d41ea (Submit Form UI Changed)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
