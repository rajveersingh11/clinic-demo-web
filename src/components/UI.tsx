import { ArrowRight, ChevronDown, Star } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import type { Doctor, Review } from '../data/clinicContent'
import type { FAQItem } from '../data/treatments'
import { siteConfig } from '../siteConfig'
import { handleImageError, markImageLoaded } from '../utils/media'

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

export function AssessmentLink({ children = 'Get a free smile assessment' }: { children?: ReactNode }) {
  return (
    <Link className="button button-outline" to="/#smile-assessment">
      {children}
      <ArrowRight size={17} aria-hidden="true" />
    </Link>
  )
}

export function TrustLine() {
  return (
    <div className="trust-line">
      <span>
        <Star size={15} fill="currentColor" aria-hidden="true" /> {siteConfig.googleRating} Google rating
      </span>
      <i aria-hidden="true" />
      <span>{siteConfig.reviewCount} verified reviews</span>
    </div>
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
            <img src={image} alt="" fetchPriority="high" onLoad={markImageLoaded} onError={handleImageError} />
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

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="doctor-card reveal">
      <Link to={`/doctors/${doctor.slug}`} className="doctor-image image-skeleton">
        <img src={doctor.image} alt={`Portrait of ${doctor.name}`} loading="lazy" onLoad={markImageLoaded} onError={handleImageError} />
        <span className="doctor-image-arrow" aria-hidden="true">
          <ArrowRight size={17} />
        </span>
      </Link>
      <div className="doctor-info">
        <span className="eyebrow">{doctor.degree}</span>
        <h3>
          <Link to={`/doctors/${doctor.slug}`}>{doctor.name}</Link>
        </h3>
        <p>{doctor.specialty}</p>
        <Link className="doctor-link" to={`/doctors/${doctor.slug}`}>
          Meet your doctor <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card reveal">
      <div className="review-card-top">
        <span className="review-avatar" aria-hidden="true">
          {review.initials}
        </span>
        <span className="review-stars" aria-label="5 out of 5 stars">
          ★★★★★
        </span>
        <span className="google-g" aria-hidden="true">
          G
        </span>
      </div>
      <blockquote>“{review.text}”</blockquote>
      <div className="review-byline">
        <strong>{review.name}</strong>
        <span>{review.meta}</span>
      </div>
    </article>
  )
}
