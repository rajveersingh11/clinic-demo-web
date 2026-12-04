import { ArrowRight, ChevronDown, MessageCircle, Phone } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import type { FAQItem } from '../data/treatments'
import { siteConfig, skyonTelHref, skyonWhatsappHref } from '../siteConfig'
import { handleImageError, markImageLoaded } from '../utils/media'

export function IllustrativeBadge() {
  return <span className="illustrative-badge">Illustrative image</span>
}

export function DemoBookingNotice({
  heading = 'Demo only. No appointments are booked.',
  compact = false,
}: {
  heading?: string
  compact?: boolean
}) {
  return (
    <div className={`demo-notice-box ${compact ? 'demo-notice-compact' : ''}`}>
      <span className="eyebrow">SKYON IT Solutions Sample</span>
      <h3>{heading}</h3>
      <p>
        This is a generic dental clinic website sample. To request a website like this for your dental practice, contact SKYON IT Solutions directly.
      </p>
      <div className="demo-notice-actions">
        <a className="button button-primary" href={skyonWhatsappHref} target="_blank" rel="noreferrer">
          <MessageCircle size={17} aria-hidden="true" />
          WhatsApp SKYON — {siteConfig.whatsappMessage}
        </a>
        <a className="button button-outline" href={skyonTelHref}>
          <Phone size={17} aria-hidden="true" />
          Call SKYON ({siteConfig.phone})
        </a>
      </div>
    </div>
  )
}

export function ButtonLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return (
    <Link className={`button ${light ? 'button-light' : 'button-primary'}`} to={to}>
      {children}
      <ArrowRight size={17} aria-hidden="true" />
    </Link>
  )
}

export function BookButton({ children = 'Book an appointment', className = '' }: { children?: ReactNode; className?: string }) {
  const { openBooking } = useBooking()
  return (
    <button type="button" className={`button button-primary ${className}`} onClick={openBooking}>
      {children}
      <ArrowRight size={17} aria-hidden="true" />
    </button>
  )
}

export function AssessmentLink({ children = 'View demo inquiry note' }: { children?: ReactNode }) {
  return (
    <Link className="button button-outline" to="/#smile-assessment">
      {children}
      <ArrowRight size={17} aria-hidden="true" />
    </Link>
  )
}

export function PageIntro({ eyebrow, title, lead, image }: { eyebrow: string; title: ReactNode; lead: string; image?: string }) {
  return (
    <section className="page-intro">
      <div className="container page-intro-grid">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
        {image && (
          <div className="page-intro-image image-skeleton">
            <img src={image} alt="Illustrative dental clinic interior" fetchPriority="high" onLoad={markImageLoaded} onError={handleImageError} />
            <IllustrativeBadge />
          </div>
        )}
      </div>
    </section>
  )
}

export function FAQ({ items }: { items: FAQItem[] }) {
  const [active, setActive] = useState<number | null>(0)
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <article className={`faq-item ${active === index ? 'faq-open' : ''}`} key={item.question}>
          <h3>
            <button type="button" aria-expanded={active === index} onClick={() => setActive(active === index ? null : index)}>
              {item.question}
              <ChevronDown size={19} aria-hidden="true" />
            </button>
          </h3>
          {active === index && (
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          )}
        </article>
      ))}
    </div>
  )
}
