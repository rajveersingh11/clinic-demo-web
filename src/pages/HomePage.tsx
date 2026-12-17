import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Heart,
  MoveUpRight,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { AssessmentForm } from '../components/AssessmentForm'
import { BlogPreview, ContactSection } from '../components/Layout'
import { PageMeta } from '../components/PageMeta'
import { AssessmentLink, BookButton } from '../components/UI'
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
  ['Clear treatment plans upfront', 'Written options, timelines, and fees before any procedure begins.', CheckCircle2],
  ['Digital imaging & gentle care', 'Low-dose diagnostics and unhurried appointments tailored to your comfort.', ShieldCheck],
  ['Evening & Saturday hours', 'Early, late, and weekend slots so routine care fits around work and school.', Clock3],
  ['Preventive-first approach', 'Practical guidance focused on keeping natural teeth and gums healthy long term.', Heart],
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
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <span className="eyebrow">
                {siteConfig.clinicName} · {siteConfig.city}
              </span>
              <h1>
                Thoughtful dental care, without the rush.
              </h1>
              <p className="hero-subtitle">
                Preventive, restorative, and cosmetic dentistry with straightforward treatment plans, gentle clinicians, and calm appointment pacing.
              </p>
              <div className="hero-actions">
                <BookButton>Book appointment</BookButton>
                <AssessmentLink>Request a callback</AssessmentLink>
              </div>
              <div className="hero-footnote">
                {siteConfig.hours} · {siteConfig.address}
              </div>
            </div>
            <div className="hero-image-wrap reveal">
              <div className="hero-image-frame image-skeleton">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                  alt="Bright modern dental treatment room at Oakwood Dental Studio"
                  fetchPriority="high"
                  onLoad={markImageLoaded}
                  onError={handleImageError}
                />
              </div>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>Preventive &amp; restorative care</span>
            <span className="hero-bottom-line" />
            <span>Same-week consultations</span>
          </div>
        </section>

        <section className="section services-section">
          <div className="container">
            <div className="section-heading section-heading-row reveal">
              <div>
                <span className="eyebrow">Clinical services</span>
                <h2>
                  General &amp; restorative treatments
                </h2>
              </div>
              <p>Clear guides on what each procedure involves, typical timelines, and when it is recommended.</p>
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
              <span className="eyebrow eyebrow-light">First visit</span>
              <h2>
                Not sure which treatment fits? Start with a consultation.
              </h2>
              <p>
                Every new-patient visit begins with an unhurried exam, digital imaging when needed, and a plain-language discussion of your options.
              </p>
              <div className="assessment-steps">
                {['Exam & digital check', 'Plain-language options', 'Written fee estimate'].map((step, index) => (
                  <div key={step}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{step}</strong>
                  </div>
                ))}
              </div>
              <div className="assessment-promise">
                Demo site by SKYON IT Solutions — no real appointments are booked here.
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
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1100&q=85"
                loading="lazy"
                alt="Dentist and patient reviewing a dental scan in a clinic room"
                onLoad={markImageLoaded}
                onError={handleImageError}
              />
              <div className="why-image-note">
                <ShieldCheck size={20} aria-hidden="true" />
                <span>
                  <strong>Transparent care plans</strong>
                  <small>Reviewed with you before treatment</small>
                </span>
              </div>
            </div>
            <div className="why-copy reveal">
              <span className="eyebrow">Patient approach</span>
              <h2>
                Calm, practical care from checkups to complex work
              </h2>
              <p className="muted-copy">
                Whether you are coming in for a routine cleaning or planning restorative work, we explain every step clearly and move at your pace.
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
