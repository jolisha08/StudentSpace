
import { useState } from 'react'
import './App.css'

const services = [
  {
    number: '01',
    icon: '▤',
    title: 'Student Records',
    subtitle: 'YOUR INFORMATION',
    description: 'Your academic journey, organized. Access student details and academic records in one place.',
    color: 'peach',
    link: '#contact'
  },
  {
    number: '02',
    icon: '◷',
    title: 'Attendance',
    subtitle: 'STAY ON TRACK',
    description: 'Keep track of your attendance and stay updated on your academic progress.',
    color: 'lavender',
    link: '#contact'
  },
  {
    number: '03',
    icon: '✳',
    title: 'Examination',
    subtitle: 'BE EXAM READY',
    description: 'Find examination schedules, results and important academic information.',
    color: 'lime',
    link: '#contact'
  }
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="navbar navbar-expand-lg ss-navbar">
      <div className="container">
        <a className="navbar-brand ss-brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">S.</span>
          StudentSpace<span className="brand-period">.</span>
        </a>

        <button
          className="navbar-toggler ss-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          <div className="navbar-nav ms-auto align-items-lg-center">
            <a className="nav-link" href="#home" onClick={closeMenu}>Home</a>
            <a className="nav-link" href="#services" onClick={closeMenu}>Services</a>
            <a className="nav-link" href="#about" onClick={closeMenu}>About</a>
            <a className="nav-link" href="#contact" onClick={closeMenu}>Contact</a>
            <a className="btn nav-cta ms-lg-3" href="#services" onClick={closeMenu}>
              Explore Portal <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-decoration decor-one"></div>
      <div className="hero-decoration decor-two"></div>

      <div className="container position-relative">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6">
            <div className="hero-eyebrow">
              <span className="live-dot"></span>
              YOUR CAMPUS. YOUR SPACE.
            </div>

            <h1>
              Campus life,
              <br />
              <span className="hero-highlight">without</span>
              <br />
              the chaos<span className="hero-dot">.</span>
            </h1>

            <p className="hero-description">
              Meet your new academic companion. From student records
              to attendance and examinations, everything you need
              is finally in one place.
            </p>

            <div className="hero-actions">
              <a href="#services" className="btn btn-explore">
                Explore Services <span>↗</span>
              </a>
              <a href="#about" className="hero-secondary">
                Discover more <span>↓</span>
              </a>
            </div>

            <div className="hero-caption">
              <span>✳</span> LESS SEARCHING. MORE ACHIEVING.
            </div>
          </div>

          <div className="col-lg-6">
            <Dashboard />
          </div>
        </div>
      </div>
    </section>
  )
}

function Dashboard() {
  return (
    <div className="dashboard-wrap">
      <div className="floating-sticker sticker-top">
        <span>✳</span> YOUR DAY, SORTED!
      </div>

      <div className="dashboard">
        <div className="dashboard-header">
          <div className="dashboard-brand">
            <span className="mini-brand">S.</span>
            <strong>StudentSpace</strong>
          </div>
          <span className="dashboard-status">● ACTIVE</span>
        </div>

        <div className="dashboard-welcome">
          <div>
            <span className="dashboard-label">STUDENT DASHBOARD</span>
            <h3>Hey, Superstar! ✨</h3>
            <p>Your academic world looks good today.</p>
          </div>
          <div className="avatar">S</div>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card stat-peach">
            <span className="stat-icon">▤</span>
            <small>RECORDS</small>
            <h3>01</h3>
            <p>Academic profile</p>
          </div>

          <div className="stat-card stat-lavender">
            <span className="stat-icon">◷</span>
            <small>ATTENDANCE</small>
            <h3>92%</h3>
            <p>Sample attendance</p>
          </div>
        </div>

        <div className="progress-card">
          <div className="progress-heading">
            <div>
              <span className="dashboard-label">YOUR PROGRESS</span>
              <h5>Keep that momentum!</h5>
            </div>
            <span className="progress-emoji">🚀</span>
          </div>

          <div className="progress-line">
            <div className="progress-fill"></div>
          </div>

          <div className="progress-footer">
            <span>Semester progress</span>
            <strong>75%</strong>
          </div>
        </div>

        <div className="dashboard-bottom">
          <span>✳ Small steps. Big achievements.</span>
          <span>STUDENT LIFE</span>
        </div>
      </div>

      <div className="floating-sticker sticker-bottom">
        <span>✦</span> MAKE IT COUNT.
      </div>
    </div>
  )
}

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-top">
          <div>
            <span className="section-eyebrow">01 — WHAT WE OFFER</span>
            <h2>
              Your essentials.
              <br />
              <span>One beautiful space.</span>
            </h2>
          </div>

          <p className="section-intro">
            Everything important, thoughtfully organized.
            Spend less time navigating and more time doing.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service) => (
            <div className="col-md-4" key={service.number}>
              <article className={`service-card ${service.color}`}>
                <div className="service-card-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-icon">{service.icon}</span>
                </div>

                <span className="service-subtitle">{service.subtitle}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <a href={service.link} className="service-link">
                  Explore service <span>↗</span>
                </a>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-box">
          <div className="about-symbol">✳</div>
          <span className="section-eyebrow">02 — THE IDEA</span>
          <h2>
            Student life is busy.
            <br />
            Your portal shouldn't be.
          </h2>
          <p>
            StudentSpace brings essential academic information together
            through a clean, accessible and responsive interface.
            Designed to make your campus experience simpler.
          </p>

          <div className="about-bottom">
            <span>THOUGHTFULLY DESIGNED FOR STUDENTS.</span>
            <span>MADE TO KEEP YOU MOVING →</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-main">
            <span className="section-eyebrow">03 — LET'S CONNECT</span>
            <h2>
              Need a hand?
              <br />
              <span>We've got you.</span>
            </h2>
            <p>
              Have a question or need assistance with the student portal?
              Our support team is happy to help.
            </p>
            <a href="mailto:support@studentspace.com" className="btn contact-btn">
              Say Hello <span>↗</span>
            </a>
          </div>

          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-icon">✉</span>
              <div>
                <small>EMAIL ADDRESS</small>
                <p>support@studentspace.com</p>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">☎</span>
              <div>
                <small>PHONE NUMBER</small>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">⌖</span>
              <div>
                <small>OUR ADDRESS</small>
                <p>Coimbatore, Tamil Nadu, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <a href="#home" className="footer-brand">
            <span className="brand-mark">S.</span>
            StudentSpace<span className="brand-period">.</span>
          </a>
          <p>Making student life a little more organized. ✳</p>
          <a href="#home" className="back-top">BACK TO TOP ↑</a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 StudentSpace. All Rights Reserved.</span>
          <span>DESIGNED FOR BETTER CAMPUS EXPERIENCES.</span>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
