import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Smile,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { articles } from '../data/clinicContent'
import { treatments } from '../data/treatments'
import { siteConfig, skyonTelHref, skyonWhatsappHref } from '../siteConfig'
import { handleImageError, markImageLoaded } from '../utils/media'
import { DemoBookingNotice, IllustrativeBadge } from './UI'

const currentYear = new Date().getFullYear()

export function Header() {
  const { openBooking } = useBooking()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false)
  const closeMenu = () => setMobileOpen(false)

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="demo-banner" role="note">
        <div className="container">Sample design by SKYON IT Solutions. Not a real clinic.</div>
      </div>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            <MapPin size={14} aria-hidden="true" />
            {siteConfig.address}
          </span>
          <div className="topbar-right">
            <span>
              <Clock3 size={14} aria-hidden="true" />
              {siteConfig.hours}
            </span>
            <a href={skyonTelHref}>
              <Phone size={14} aria-hidden="true" />
              Call SKYON
            </a>
            <a href={skyonWhatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle size={14} aria-hidden="true" />
              WhatsApp SKYON
            </a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" to="/" aria-label={`${siteConfig.clinicName} home`}>
            <span className="brand-mark">
              <Smile size={24} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="brand-copy">
              <strong>{siteConfig.clinicName}</strong>
              <small>Dental Website Sample</small>
            </span>
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          <nav className={`primary-nav ${mobileOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>
            <div className="nav-dropdown">
              <button type="button" className="nav-trigger">
                About <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div className="dropdown-panel about-panel">
                <Link to="/about" onClick={closeMenu}>
                  About this sample
                </Link>
                <Link to="/gallery" onClick={closeMenu}>
                  Sample gallery
                </Link>
                <Link to="/virtual-tour" onClick={closeMenu}>
                  Virtual tour preview
                </Link>
              </div>
            </div>
            <div className="nav-dropdown">
              <button type="button" className="nav-trigger">
                Treatments <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div className="mega-panel">
                <div className="mega-intro">
                  <span className="eyebrow">Sample treatment pages</span>
                  <h3>Explore general treatments</h3>
                  <p>General educational treatment pages included in this dental website sample.</p>
                  <Link to="/treatments" onClick={closeMenu}>
                    View all treatments <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
                <div className="mega-column">
                  <span>Restorative &amp; surgical</span>
                  {[treatments[0], treatments[2], treatments[3], treatments[4], treatments[5]].map((item) => (
                    <Link key={item.slug} to={`/treatments/${item.slug}`} onClick={closeMenu}>
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div className="mega-column">
                  <span>Cosmetic &amp; alignment</span>
                  {[treatments[1], treatments[6], treatments[7], treatments[8]].map((item) => (
                    <Link key={item.slug} to={`/treatments/${item.slug}`} onClick={closeMenu}>
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div className="mega-column">
                  <span>Preventive &amp; family</span>
                  {treatments.slice(9).map((item) => (
                    <Link key={item.slug} to={`/treatments/${item.slug}`} onClick={closeMenu}>
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <NavLink to="/blog" onClick={closeMenu}>
              Blog
            </NavLink>
            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>
            <button type="button" className="button button-primary header-book" onClick={openBooking}>
              Book appointment <ArrowRight size={16} aria-hidden="true" />
            </button>
            <div className="mobile-nav-extras">
              <button
                type="button"
                className="mobile-treatment-trigger"
                aria-expanded={mobileTreatmentsOpen}
                onClick={() => setMobileTreatmentsOpen(!mobileTreatmentsOpen)}
              >
                Treatments <ChevronDown size={16} aria-hidden="true" />
              </button>
              {mobileTreatmentsOpen && (
                <div className="mobile-treatment-list">
                  {treatments.map((item) => (
                    <Link key={item.slug} to={`/treatments/${item.slug}`} onClick={closeMenu}>
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
              <Link to="/about" onClick={closeMenu}>
                About this sample
              </Link>
              <Link to="/gallery" onClick={closeMenu}>
                Sample gallery
              </Link>
              <Link to="/blog" onClick={closeMenu}>
                Blog
              </Link>
              <Link to="/contact" onClick={closeMenu}>
                Contact
              </Link>
              <button
                type="button"
                className="button button-primary"
                onClick={() => {
                  closeMenu()
                  openBooking()
                }}
              >
                Book appointment <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}

export function BlogPreview() {
  return (
    <section className="section blog-section">
      <div className="container">
        <div className="section-heading section-heading-row reveal">
          <div>
            <span className="eyebrow">Patient education sample</span>
            <h2>
              Notes for a <em>dental visit.</em>
            </h2>
          </div>
          <p>Sample dental journal articles showing how patient education content can be presented.</p>
        </div>
        <div className="blog-grid">
          {articles.map((article) => (
            <Link to={`/blog/${article.slug}`} className="blog-card reveal" key={article.slug}>
              <div className="blog-image image-skeleton">
                <img src={article.image} alt="" loading="lazy" onLoad={markImageLoaded} onError={handleImageError} />
                <IllustrativeBadge />
                <span>{article.read}</span>
              </div>
              <div className="blog-content">
                <span className="eyebrow">{article.category}</span>
                <h3>{article.title}</h3>
                <span className="read-link">
                  Read article <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="centered-link">
          <Link className="underlined-link" to="/blog">
            Visit the journal <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  return (
    <section className="contact-section">
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <span className="eyebrow eyebrow-light">Sample contact layout</span>
          <h2>
            Demo clinic details &amp; <em>SKYON contact.</em>
          </h2>
          <p>
            Placeholder clinic address and hours are shown below for layout demonstration. Contact SKYON IT Solutions to customise this template for your dental clinic.
          </p>
          <div className="contact-detail">
            <MapPin size={18} aria-hidden="true" />
            <div>
              <strong>Sample address</strong>
              <span>{siteConfig.address}</span>
            </div>
          </div>
          <div className="contact-detail">
            <Clock3 size={18} aria-hidden="true" />
            <div>
              <strong>Sample hours</strong>
              <span>{siteConfig.hours}</span>
            </div>
          </div>
          <div className="contact-detail">
            <Phone size={18} aria-hidden="true" />
            <div>
              <strong>Call SKYON</strong>
              <a href={skyonTelHref} aria-label={`Call SKYON at ${siteConfig.phone}`}>
                Call SKYON: {siteConfig.phone}
              </a>
            </div>
          </div>
          <div className="contact-detail">
            <Mail size={18} aria-hidden="true" />
            <div>
              <strong>Email</strong>
              <span>{siteConfig.email}</span>
            </div>
          </div>
          <div className="contact-buttons">
            <a className="button button-light" href={skyonWhatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle size={17} aria-hidden="true" /> WhatsApp SKYON
            </a>
            <a className="contact-whatsapp" href={skyonTelHref}>
              <Phone size={17} aria-hidden="true" /> Call SKYON
            </a>
          </div>
        </div>
        <div className="demo-contact-panel reveal">
          <DemoBookingNotice />
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const navigate = useNavigate()
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="brand brand-light" to="/">
              <span className="brand-mark">
                <Smile size={24} aria-hidden="true" />
              </span>
              <span className="brand-copy">
                <strong>{siteConfig.clinicName}</strong>
                <small>Dental Website Sample</small>
              </span>
            </Link>
            <p>Sample dental clinic website design by SKYON IT Solutions. Not a real clinic.</p>
            <a className="footer-agency-link" href={siteConfig.agencyUrl} target="_blank" rel="noreferrer">
              Get a website like this <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/about">About this sample</Link>
            <Link to="/gallery">Sample gallery</Link>
            <Link to="/blog">Dental journal</Link>
            <Link to="/virtual-tour">Virtual tour preview</Link>
            <Link to="/emergency-dentist">Emergency dental info</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-column">
            <h3>Treatments</h3>
            {treatments.slice(0, 6).map((item) => (
              <Link key={item.slug} to={`/treatments/${item.slug}`}>
                {item.title}
              </Link>
            ))}
            <button type="button" className="text-button" onClick={() => navigate('/treatments')}>
              All treatments
            </button>
          </div>
          <div className="footer-column footer-contact">
            <h3>SKYON Contact</h3>
            <p>{siteConfig.address}</p>
            <span>{siteConfig.hours}</span>
            <a href={skyonTelHref}>Call SKYON: {siteConfig.phone}</a>
            <a href={skyonWhatsappHref} target="_blank" rel="noreferrer">
              WhatsApp SKYON
            </a>
            <span>Email: {siteConfig.email}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {currentYear} {siteConfig.clinicName}. Sample design by SKYON IT Solutions.
          </span>
          <div>
            <Link to="/privacy-policy">Privacy policy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/contact">Contact</Link>
            <a href={siteConfig.agencyUrl} target="_blank" rel="noreferrer">
              Get a website like this
            </a>
          </div>
          <span>Not a real clinic.</span>
        </div>
      </div>
    </footer>
  )
}

export function MobileBar() {
  const { openBooking } = useBooking()
  return (
    <div className="mobile-bottom-bar">
      <a href={skyonTelHref}>
        <Phone size={18} aria-hidden="true" /> Call SKYON
      </a>
      <button type="button" onClick={openBooking}>
        <CalendarDays size={18} aria-hidden="true" /> Book appointment
      </button>
    </div>
  )
}

export function WhatsAppFloat() {
  return (
    <a className="whatsapp-float" href={skyonWhatsappHref} aria-label="WhatsApp SKYON" target="_blank" rel="noreferrer">
      <MessageCircle size={23} aria-hidden="true" />
      <span>WhatsApp SKYON</span>
    </a>
  )
}
