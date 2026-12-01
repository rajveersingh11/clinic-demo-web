import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock3,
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
import { articles, reviews } from '../data/clinicContent'
import { treatments } from '../data/treatments'
import { siteConfig } from '../siteConfig'
import { handleImageError, markImageLoaded } from '../utils/media'
import { ReviewCard } from './UI'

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
      <div className="topbar">
        <div className="container topbar-inner">
          <a href={siteConfig.googleMapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={14} aria-hidden="true" />
            {siteConfig.address}
          </a>
          <div className="topbar-right">
            <span>
              <Clock3 size={14} aria-hidden="true" />
              {siteConfig.hours}
            </span>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>
              <Phone size={14} aria-hidden="true" />
              Call now
            </a>
            <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">
              <MessageCircle size={14} aria-hidden="true" />
              WhatsApp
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
              <small>Thoughtful dental care</small>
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
                  Our story
                </Link>
                <Link to="/doctors" onClick={closeMenu}>
                  Meet our doctors
                </Link>
                <Link to="/virtual-tour" onClick={closeMenu}>
                  360° virtual tour
                </Link>
              </div>
            </div>
            <div className="nav-dropdown">
              <button type="button" className="nav-trigger">
                Treatments <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div className="mega-panel">
                <div className="mega-intro">
                  <span className="eyebrow">Care, your way</span>
                  <h3>Explore our treatments</h3>
                  <p>Clear options, thoughtful care and a plan that starts with listening.</p>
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
                  {treatments.slice(9, 13).map((item) => (
                    <Link key={item.slug} to={`/treatments/${item.slug}`} onClick={closeMenu}>
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <NavLink to="/reviews" onClick={closeMenu}>
              Reviews
            </NavLink>
            <NavLink to="/blog" onClick={closeMenu}>
              Blog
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
                Our story
              </Link>
              <Link to="/doctors" onClick={closeMenu}>
                Doctors
              </Link>
              <Link to="/reviews" onClick={closeMenu}>
                Reviews
              </Link>
              <Link to="/blog" onClick={closeMenu}>
                Blog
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

export function ReviewsPreview() {
  return (
    <section className="section reviews-section">
      <div className="container">
        <div className="section-heading section-heading-row reveal">
          <div>
            <span className="eyebrow">Kind words from our community</span>
            <h2>
              Care that feels <em>different.</em>
            </h2>
          </div>
          <div className="rating-summary">
            <strong>{siteConfig.googleRating}</strong>
            <span>
              <span className="review-stars" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
              <small>From {siteConfig.reviewCount} Google reviews</small>
            </span>
          </div>
        </div>
        <div className="reviews-grid">
          {reviews.slice(0, 3).map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>
        <div className="centered-link">
          <Link className="underlined-link" to="/reviews">
            Read more patient stories <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function BlogPreview() {
  return (
    <section className="section blog-section">
      <div className="container">
        <div className="section-heading section-heading-row reveal">
          <div>
            <span className="eyebrow">A little more clarity</span>
            <h2>
              Notes for your <em>next visit.</em>
            </h2>
          </div>
          <p>Helpful, honest answers from our dental team. No jargon, just what you need to know.</p>
        </div>
        <div className="blog-grid">
          {articles.map((article) => (
            <Link to={`/blog/${article.slug}`} className="blog-card reveal" key={article.slug}>
              <div className="blog-image image-skeleton">
                <img src={article.image} alt="" loading="lazy" onLoad={markImageLoaded} onError={handleImageError} />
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
  const { openBooking } = useBooking()
  return (
    <section className="contact-section">
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <span className="eyebrow eyebrow-light">We’re easy to find</span>
          <h2>
            Come in as you are. <em>We’ll take it from here.</em>
          </h2>
          <p>A question, a concern or just time for a checkup? We’re here every day and happy to help you find a good time.</p>
          <div className="contact-detail">
            <MapPin size={18} aria-hidden="true" />
            <div>
              <strong>Find us</strong>
              <a href={siteConfig.googleMapsUrl} target="_blank" rel="noreferrer">
                {siteConfig.address}
              </a>
            </div>
          </div>
          <div className="contact-detail">
            <Clock3 size={18} aria-hidden="true" />
            <div>
              <strong>Opening hours</strong>
              <span>{siteConfig.hours}</span>
            </div>
          </div>
          <div className="contact-detail">
            <Phone size={18} aria-hidden="true" />
            <div>
              <strong>Call us</strong>
              <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>{siteConfig.phone}</a>
            </div>
          </div>
          <div className="contact-buttons">
            <button type="button" className="button button-light" onClick={openBooking}>
              Book your visit <ArrowRight size={17} aria-hidden="true" />
            </button>
            <a className="contact-whatsapp" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">
              <MessageCircle size={17} aria-hidden="true" /> WhatsApp us
            </a>
          </div>
        </div>
        <div className="map-frame reveal">
          <iframe
            src={siteConfig.mapEmbedUrl}
            title={`Map showing ${siteConfig.clinicName} in ${siteConfig.city}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="map-directions" href={siteConfig.googleMapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={15} aria-hidden="true" /> Get directions <ArrowRight size={14} aria-hidden="true" />
          </a>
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
                <small>Thoughtful dental care</small>
              </span>
            </Link>
            <p>Gentle, considered dental care for every age. Here to listen, explain and help you feel comfortable.</p>
            <div className="social-links">
              <a href={siteConfig.instagramUrl} aria-label="Instagram" target="_blank" rel="noreferrer">
                ig
              </a>
              <a href={siteConfig.facebookUrl} aria-label="Facebook" target="_blank" rel="noreferrer">
                f
              </a>
              <a href={siteConfig.youtubeUrl} aria-label="YouTube" target="_blank" rel="noreferrer">
                ▶
              </a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/about">Our story</Link>
            <Link to="/doctors">Our doctors</Link>
            <Link to="/reviews">Patient reviews</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/blog">Dental journal</Link>
            <Link to="/virtual-tour">360° virtual tour</Link>
            <Link to="/emergency-dentist">Emergency dentist</Link>
            <Link to="/pricing">Pricing &amp; EMI</Link>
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
            <h3>Visit us</h3>
            <p>{siteConfig.address}</p>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>{siteConfig.phone}</a>
            <span>{siteConfig.hours}</span>
            <span>DCI Reg. No. {siteConfig.dciRegistration}</span>
            <iframe src={siteConfig.mapEmbedUrl} title="Clinic location map" loading="lazy" />
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {currentYear} {siteConfig.clinicName}. All rights reserved.
          </span>
          <div>
            <Link to="/privacy-policy">Privacy policy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <span>Care that begins with listening.</span>
        </div>
      </div>
    </footer>
  )
}

export function MobileBar() {
  const { openBooking } = useBooking()
  return (
    <div className="mobile-bottom-bar">
      <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>
        <Phone size={18} aria-hidden="true" /> Call now
      </a>
      <button type="button" onClick={openBooking}>
        <CalendarDays size={18} aria-hidden="true" /> Book appointment
      </button>
    </div>
  )
}

export function WhatsAppFloat() {
  return (
    <a className="whatsapp-float" href={`https://wa.me/${siteConfig.whatsapp}`} aria-label="Chat with us on WhatsApp" target="_blank" rel="noreferrer">
      <MessageCircle size={23} aria-hidden="true" />
      <span>Need a hand?</span>
    </a>
  )
}
