import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import './Home.css'
import Services from './sections/Services.jsx'
import About from './sections/About.jsx'
import Testimonials from './sections/Testimonials.jsx'
import Portfolio from './sections/Portfolio.jsx'
import MapSection from './sections/MapSection.jsx'
import CallToAction from './sections/CallToAction.jsx'
import FAQ from './sections/FAQ.jsx'
import Footer from './sections/Footer.jsx'
import splashScrubLogo from './assets/images/splash-scrub-logo.png'
import carHeroImage from './assets/images/home-car-state.webp'
import homeHeroImage from './assets/images/hero-home-cleaning.webp'
import officeHeroImage from './assets/images/hero-office-cleaning.webp'

const heroImages = [carHeroImage, homeHeroImage, officeHeroImage]

function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHeroSlide, setActiveHeroSlide] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let carouselTimer
    const firstChange = window.setTimeout(() => {
      setActiveHeroSlide(1)
      carouselTimer = window.setInterval(() => {
        setActiveHeroSlide((activeSlide) => (activeSlide + 1) % heroImages.length)
      }, 6000)
    }, 2000)

    return () => {
      window.clearTimeout(firstChange)
      window.clearInterval(carouselTimer)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-backgrounds" aria-hidden="true">
          {heroImages.map((image, index) => (
            <img
              className={`hero-background hero-background--${['car', 'home', 'office'][index]} ${activeHeroSlide === index ? 'is-active' : ''}`}
              src={image}
              alt=""
              key={image}
            />
          ))}
        </div>
        <header className="site-header">
          <a className="brand" href="#home" aria-label="Splash and Scrub home">
            <span className="brand-mark" aria-hidden="true"><img src={splashScrubLogo} alt="" /></span>
            <span className="brand-wordmark" aria-hidden="true">
              <span>SPLASH</span>
              <span><span className="brand-ampersand">&amp;</span> SCRUB</span>
            </span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#services" className="nav-services">Services <span aria-hidden="true">&#8964;</span></a>
            <a href="#portfolio">Portfolio</a>
            <a href="#contact">Contact</a>
            <a className="nav-book" href="#contact">Book Appointment</a>
          </nav>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          {menuOpen && (
            <nav className="mobile-nav-panel" id="mobile-navigation" aria-label="Mobile navigation">
              <a href="#about" onClick={closeMenu}>About</a>
              <a href="#services" onClick={closeMenu}>Services</a>
              <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
              <a className="mobile-nav-book" href="#contact" onClick={closeMenu}>Book Appointment</a>
            </nav>
          )}
        </header>
        <div className="hero-copy" id="home">
          <h1 id="home-title">Detailing at a<br className="desktop-break" /> Higher Level</h1>
          <p>We bring detailed car, home, and office cleaning to Pretoria Central. Get back to what matters while we take care of the clean.</p>
          <a className="hero-book" href="#contact">Book Appointment</a>
        </div>
        <span className="hero-indicator" aria-hidden="true">
          {heroImages.map((image, index) => (
            <i className={activeHeroSlide === index ? 'is-active' : ''} key={image} />
          ))}
        </span>
      </section>
      <Services />
      <About />
      <Testimonials />
      <Portfolio />
      <MapSection />
      <CallToAction />
      <FAQ />
      <Footer />
    </main>
  )
}

export default Home
