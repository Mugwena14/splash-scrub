import '../Footer.css'
import splashScrubLogo from '../assets/images/splash-scrub-logo.png'
import { Phone } from 'lucide-react'
import { FaTiktok, FaWhatsapp } from 'react-icons/fa'

const footerLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'FAQs', href: '#faq' },
]

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <div className="footer-main">
          <a className="footer-brand" href="#home" aria-label="Splash and Scrub, back to top">
            <span className="footer-brand-mark" aria-hidden="true"><img src={splashScrubLogo} alt="" /></span>
            <span className="footer-brand-wordmark" aria-hidden="true">
              <span>SPLASH</span>
              <span><span className="footer-brand-ampersand">&amp;</span> SCRUB</span>
            </span>
          </a>
          <p className="footer-tagline">Car, home, and office cleaning, brought to you.</p>
          <nav className="footer-socials" aria-label="Social media and contact links">
            <a href="https://www.tiktok.com/@splashandscrub_autocare" target="_blank" rel="noreferrer" aria-label="Visit Splash and Scrub on TikTok">
              <FaTiktok aria-hidden="true" />
            </a>
            <a href="https://wa.me/27661037332" target="_blank" rel="noreferrer" aria-label="Message Splash and Scrub on WhatsApp">
              <FaWhatsapp aria-hidden="true" />
            </a>
            <a href="tel:+27661037332" aria-label="Call Splash and Scrub">
              <Phone aria-hidden="true" />
            </a>
          </nav>
          <a className="footer-top-link" href="#home">Back to top <span aria-hidden="true">&#8593;</span></a>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <h2>Explore</h2>
          {footerLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>

        <div className="footer-contact">
          <h2>Contact</h2>
          <p>Have a question or ready to book? Tell us what you need.</p>
          <address className="footer-contact-details">
            <a href="tel:+27661037332">066 103 7332</a>
            <a href="mailto:your@email.com">your@email.com</a>
            <span>Pretoria Central, Gauteng</span>
          </address>
        </div>
      </div>
      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} Splash &amp; Scrub</span>
        <span>Professional detailing, made convenient.</span>
      </div>
    </footer>
  )
}

export default Footer
