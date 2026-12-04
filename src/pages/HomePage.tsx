import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Heart,
  MoveUpRight,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { AssessmentForm } from '../components/AssessmentForm'
import { BlogPreview, ContactSection } from '../components/Layout'
import { PageMeta } from '../components/PageMeta'
import { AssessmentLink, BookButton, IllustrativeBadge } from '../components/UI'
import { useBooking } from '../context/BookingContext'
import { treatments } from '../data/treatments'
import { siteConfig } from '../siteConfig'
import { handleImageError, markImageLoaded } from '../utils/media'

const FEATURED_SERVICES = [
  treatments[0],
  treatments[1],
  treatments[2],
  treatments[3],
  treatments[9],
  treatments[6],
]

const WHY_POINTS = [
  ['General treatment guides', 'Structured pages covering common dental procedures.', CheckCircle2],
  ['Mobile-ready layout', 'Responsive design adapted for phones, tablets and desktops.', Smartphone],
  ['Clear contact sections', 'Dedicated placement for clinic hours, address and inquiries.', CalendarDays],
  ['Customisable branding', 'Colours, copy and photography tailored for each clinic.', Sparkles],
] as const

export function HomePage() {
  const { openBooking } = useBooking()

  return (
    <>
      <PageMeta
        title="SKYON Demo | Dental Website Sample"
        exactTitle
        description={`Sample dental website design by SKYON IT Solutions for ${siteConfig.clinicName} in ${siteConfig.city}.`}
      />
      <main id="main-content">
        <section className="hero-section">
          <div className="hero-blob blob-one" />
          <div className="hero-blob blob-two" />
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <span className="eyebrow">
                <span className="eyebrow-dot" /> {siteConfig.clinicName}
              </span>
              <h1>
                Dental care in {siteConfig.city}, built around patient <em>comfort.</em>
              </h1>
              <p className="hero-subtitle">
                A sample dental website layout featuring clear treatment information, calm typography and responsive navigation across desktop and mobile.
              </p>
              <div className="hero-actions">
                <BookButton>Book appointment</BookButton>
                <AssessmentLink>View inquiry demo</AssessmentLink>
              </div>
              <div className="hero-footnote">
                Sample design by SKYON IT Solutions. Not a real clinic.
              </div>
            </div>
            <div className="hero-image-wrap reveal">
              <div className="hero-image-frame image-skeleton">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                  alt="Illustrative modern dental clinic interior"
                  fetchPriority="high"
                  onLoad={markImageLoaded}
                  onError={handleImageError}
                />
                <IllustrativeBadge />
                <div className="hero-image-label">
                  <span className="label-icon">
                    <Heart size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Sample clinic homepage</strong>
                    <small>Responsive dental web template</small>
                  </span>
                </div>
              </div>
              <div className="hero-orbit" aria-hidden="true">
                <Sparkles size={21} />
              </div>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>General dental treatment guides</span>
            <span className="hero-bottom-line" />
            <span>Sample clinic website layout</span>
          </div>
        </section>

        <section className="section services-section">
          <div className="container">
            <div className="section-heading section-heading-row reveal">
              <div>
                <span className="eyebrow">Sample treatment pages</span>
                <h2>
                  General dental <em>treatments.</em>
                </h2>
              </div>
              <p>Explore how individual treatment pages present options, steps and frequently asked questions.</p>
            </div>
            <div className="services-grid">
              {FEATURED_SERVICES.map((service, index) => {
                const Icon = service.icon
                return (
                  <Link to={`/treatments/${service.slug}`} className={`service-card reveal service-card-${index + 1}`} key={service.slug}>
                    <span className="service-icon">
                      <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3>{service.title}</h3>
                    <p>{service.line}</p>
                    <span className="card-arrow">
                      <MoveUpRight size={17} aria-hidden="true" />
                    </span>
                  </Link>
                )
              })}
            </div>
            <div className="section-link-row">
              <Link className="underlined-link" to="/treatments">
                Explore all treatments <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <span>
                Interested in a dental website?{' '}
                <button type="button" onClick={openBooking}>
                  Contact SKYON
                </button>
              </span>
            </div>
          </div>
        </section>

        <section className="assessment-section" id="smile-assessment">
          <div className="container assessment-grid">
            <div className="assessment-copy reveal">
              <span className="eyebrow eyebrow-light">Website inquiry demo</span>
              <h2>
                Want a site like this? <em>Let’s talk.</em>
              </h2>
              <p>
                This area demonstrates how an inquiry callout appears on the homepage. Booking and assessment forms are disabled in this sample.
              </p>
              <div className="assessment-steps">
                {['Browse sample pages', 'Review treatment guides', 'Message SKYON on WhatsApp'].map((step, index) => (
                  <div key={step}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{step}</strong>
                  </div>
                ))}
              </div>
              <div className="assessment-promise">
                Demo only. No appointments are booked on this website.
              </div>
            </div>
            <AssessmentForm />
          </div>
          <div className="assessment-shape" />
        </section>

        <section className="why-section">
          <div className="container why-grid">
            <div className="why-visual reveal image-skeleton">
              <img
                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=85"
                loading="lazy"
                alt="Illustrative dental treatment room"
                onLoad={markImageLoaded}
                onError={handleImageError}
              />
              <IllustrativeBadge />
              <div className="why-image-note">
                <Sparkles size={21} aria-hidden="true" />
                <span>
                  <strong>Sample clinic layout</strong>
                  <small>Customisable for dental practices</small>
                </span>
              </div>
            </div>
            <div className="why-copy reveal">
              <span className="eyebrow">Template overview</span>
              <h2>
                Built for clarity on <em>every screen.</em>
              </h2>
              <p className="muted-copy">
                This sample demonstrates how a dental clinic can organise treatment guides, patient education articles and contact details.
              </p>
              <div className="why-points">
                {WHY_POINTS.map(([title, text, PointIcon]) => (
                  <div className="why-point" key={title}>
                    <span>
                      <PointIcon size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/virtual-tour" className="button button-outline">
                View virtual tour preview <MoveUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <BlogPreview />
        <ContactSection />
      </main>
    </>
  )
}
