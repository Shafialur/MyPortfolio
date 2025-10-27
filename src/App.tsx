import React, { useEffect, useMemo, useRef, useState } from 'react'
import emailjs from '@emailjs/browser';


const sectionIds = ['hero', 'about', 'projects', 'skills', 'contact'] as const
type SectionId = typeof sectionIds[number]

export function App() {
  const [theme, setTheme] = useState<string>(() => localStorage.getItem('theme') || 'auto')
  const [active, setActive] = useState<SectionId>('hero')
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' })

  useEffect(() => {
    const html = document.documentElement
    html.setAttribute('data-theme', theme)
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDark = theme === 'dark' || (theme === 'auto' && prefersDark)
    const btn = document.getElementById('themeToggle')
    if (btn) btn.textContent = isDark ? '☀️' : '🌙'
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-list a'))
    const header = document.querySelector('.site-header')
    
    // Scroll effect for header
    const handleScroll = () => {
      if (window.scrollY > 50) {
        header?.classList.add('scrolled')
      } else {
        header?.classList.remove('scrolled')
      }
    }
    
    // Active section observer
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId
            setActive(id)
          }
        })
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    )
    
    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    
    window.addEventListener('scroll', handleScroll)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  function cycleTheme() {
    setTheme(prev => (prev === 'auto' ? 'dark' : prev === 'dark' ? 'light' : 'auto'))
  }

  function handleAnchorClick(e: React.MouseEvent<HTMLAnchorElement>) {
    const href = (e.currentTarget.getAttribute('href') || '').trim()
    if (href.startsWith('#')) {
      const id = href.slice(1)
      const target = document.getElementById(id)
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
        setMenuOpen(false)
      }
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormStatus({ type: null, message: '' })
  
    // ✅ Save the form reference before async call
    const form = e.currentTarget
  
    const formData = new FormData(form)
    const data = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      message: formData.get('message') as string,
      to_email: 'shafialur313@gmail.com'
    }
  
    try {
      // EmailJS configuration
      const SERVICE_ID = 'service_xa72gu8'
      const TEMPLATE_ID = 'template_mc4l9pd'
      const PUBLIC_KEY = '0HMwzn1y7iO9XbCUS'
  
      emailjs.init(PUBLIC_KEY)
  
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        name: data.name,
        email: data.email,
        message: data.message,
        reply_to: data.email,
      })
  
      setFormStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.'
      })
  
      // ✅ Safely reset form after send
      form.reset()
    } catch (error) {
      console.error('Failed to send email:', error)
      setFormStatus({
        type: 'error',
        message: 'Failed to send message. Please try again or contact me directly.'
      })
    }
  }
  

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="logo" href="#hero" aria-label="Go to top">MS</a>
          <nav className="nav" aria-label="Primary">
            <button className="nav-toggle" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(v => !v)}>☰</button>
            <ul className={`nav-list ${menuOpen ? 'open' : ''}`}>
              {sectionIds.filter(s => s !== 'hero').map(id => (
                <li key={id}><a href={`#${id}`} className={active === id ? 'active' : ''} onClick={handleAnchorClick}>{id[0].toUpperCase() + id.slice(1)}</a></li>
              ))}
            </ul>
          </nav>
          <button className="theme-toggle" id="themeToggle" aria-label="Toggle dark mode" title="Toggle dark mode" onClick={cycleTheme}>🌙</button>
        </div>
      </header>

      <main>
        <section id="hero" className="section hero">
          <div className="container hero-inner">
            <div className="hero-content">
              <div className="hero-text">
                <p className="eyebrow">Hello, I'm</p>
                <h1>Muhammed Shafi</h1>
                <p className="subtitle"><p className="subtitle">I design and build delightful web experiences as a Full Stack Developer.</p>
                </p>
                <div className="hero-cta">
                  <a className="button primary" href="#projects" onClick={handleAnchorClick}>View Projects</a>
                  <a className="button" href="#contact" onClick={handleAnchorClick}>Get in Touch</a>
                </div>
              </div>
              <div className="hero-photo">
                <div className="photo-container">
                  <div className="floating-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                    <div className="shape shape-4"></div>
                    <div className="shape shape-5"></div>
                  </div>
                  <img src="/photo.jpg" alt="Muhammed Shafi" className="profile-photo" />
                  <div className="photo-glow"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="gradient-bg" aria-hidden="true"></div>
        </section>

        <section id="about" className="section">
          <div className="container two-col">
            <div>
              <h2>About</h2>
              <p>
  I'm a Full Stack Developer with a passion for building fast, scalable, and user-friendly web applications.
  I focus on modern web technologies, clean architecture, and seamless user experiences.
</p>
<p>
  Outside of work, I enjoy exploring new technologies, contributing to projects, and learning about design and innovation.
</p>

            </div>
            <div>
            <div className="info-card">
  <ul className="info-list">
    <li><strong>Location:</strong> Bangalore, India</li>
    <li><strong>Experience:</strong> Full Stack Development</li>
    <li><strong>Focus:</strong> MERN Stack, APIs, Scalable Web Apps</li>
    <li><strong>Open to:</strong> Full-time & freelance opportunities</li>
  </ul>
</div>

            </div>
          </div>
        </section>

        <section id="projects" className="section section-alt">
          <div className="container">
            <h2>Projects</h2>
            <div className="grid">
              {[1,2,3].map(i => (
                <article className="card" key={i}>
                  <div className="card-body">
                    <h3>{`Project ${i}`}</h3>
                    <p>{i === 1 ? 'An Ecommerce website built with semantic HTML, modern CSS, and a11y in mind.' : i === 2 ? 'Responsive dashboard UI with charts, theming, and component architecture.' : 'Design system starter with tokens, utilities, and accessible components.'}</p>
                    <div className="tag-row">
                      {(i === 1 ? ['HTML','CSS','JS'] : i === 2 ? ['React','TypeScript','Charts'] : ['Design','Tokens','A11y']).map(t => (<span className="tag" key={t}>{t}</span>))}
                    </div>
                  </div>
                  <div className="card-actions">
                    <a className="button small" href="#" target="_blank" rel="noreferrer noopener">Live</a>
                    <a className="button small" href="#" target="_blank" rel="noreferrer noopener">Code</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container">
            <h2>Skills</h2>
            <ul className="skills">
              {['HTML5','CSS, Sass','JavaScript, TypeScript','React','Accessibility (WCAG)','Performance','Design Systems'].map(s => (<li key={s}>{s}</li>))}
            </ul>
          </div>
        </section>

        <section id="contact" className="section section-alt">
          <div className="container">
            <h2>Contact</h2>
            <p>Have a project in mind or want to say hello? Let's talk.</p>
            <form className="contact-form" name="contact" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  <span>Name</span>
                  <input type="text" name="name" placeholder="Your name" required />
                </label>
                <label>
                  <span>Email</span>
                  <input type="email" name="email" placeholder="you@example.com" required />
                </label>
              </div>
              <label>
                <span>Message</span>
                <textarea name="message" rows={5} placeholder="How can I help?" required />
              </label>
              {formStatus.type && (
                <div className={`form-status ${formStatus.type}`}>
                  {formStatus.message}
                </div>
              )}
              <button className="button primary" type="submit">Send</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
          <a href="#hero" className="to-top" onClick={handleAnchorClick} aria-label="Back to top">↑</a>
        </div>
      </footer>
    </>
  )
}
