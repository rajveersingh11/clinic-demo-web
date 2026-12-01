import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Heart,
  MoveUpRight,
  ScanLine,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { AssessmentForm } from '../components/AssessmentForm'
import { BlogPreview, ContactSection, ReviewsPreview } from '../components/Layout'
import { BusinessSchema, PageMeta } from '../components/PageMeta'
import { AssessmentLink, BookButton, DoctorCard, TrustLine } from '../components/UI'
import { useBooking } from '../context/BookingContext'
import { doctors } from '../data/clinicContent'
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
  ['3D CBCT imaging', 'Detailed views that help your specialist plan with care.', ScanLine],
  ['7-step sterilisation', 'Consistent protocols for a clean, prepared environment.', ShieldCheck],
  ['Written treatment plans', 'Your options, timeline and estimated cost range in writing.', CheckCircle2],
  ['Open 7 days', 'Appointments available every day, including weekends.', CalendarDays],
] as const

export function HomePage() {
  const { openBooking } = useBooking()

  return (
    <>
      <PageMeta
        title={`Gentle Dentist in ${siteConfig.city}`}
        description={`Comfortable, considered dental care in ${siteConfig.city}. Meet our specialists, explore treatments and request a visit at ${siteConfig.clinicName}.`}
      />
      <BusinessSchema />
      <main id="main-content">
        <section className="hero-section">
          <div className="hero-blob blob-one" />
          <div className="hero-blob blob-two" />
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <span className="eyebrow">
                <span className="eyebrow-dot" /> Gentle dentistry, thoughtfully done
              </span>
              <h1>
                Dental care in {siteConfig.city}, built around your <em>comfort.</em>
              </h1>
              <p className="hero-subtitle">
                Digital precision, transparent treatment plans and a team that takes the time to listen. Come as you are; we’ll take it one step at a time.
              </p>
              <TrustLine />
              <div className="hero-actions">
                <BookButton>Book your visit</BookButton>
                <AssessmentLink>Free smile assessment</AssessmentLink>
              </div>
              <div className="hero-footnote">
                <ShieldCheck size={15} aria-hidden="true" /> No pressure. No advance payment. Just good care.
              </div>
            </div>
            <div className="hero-image-wrap reveal">
              <div className="hero-image-frame image-skeleton">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85"
                  alt="A bright, welcoming modern dental clinic"
                  fetchPriority="high"
                  onLoad={markImageLoaded}
                  onError={handleImageError}
                />
                <div className="hero-image-label">
                  <span className="label-icon">
                    <Heart size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>Care that starts with listening</strong>
                    <small>Every visit, every smile</small>
                  </span>
                </div>
              </div>
              <div className="floating-review">
                <span className="review-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
                <strong>{siteConfig.googleRating} / 5</strong>
                <small>From {siteConfig.reviewCount} patient reviews</small>
              </div>
              <div className="hero-orbit" aria-hidden="true">
                <Sparkles size={21} />
              </div>
            </div>
          </div>
          <div className="hero-bottom container">
            <span>Thoughtful care for every age</span>
            <span className="hero-bottom-line" />
            <span>Specialists under one roof</span>
          </div>
        </section>

        <section className="stats-strip">
          <div className="container stats-grid">
            {[
              { value: siteConfig.yearsExperience, label: 'years of thoughtful care' },
              { value: siteConfig.implantCount, label: 'implants placed' },
              { value: siteConfig.specialists, label: 'dental specialists' },
              { value: siteConfig.dentalChairs, label: 'comfortable treatment rooms' },
            ].map((stat, index) => (
              <div key={stat.label} className="stat-item reveal">
                <span className="stat-number" style={{ animationDelay: `${index * 100}ms` }}>
                  {stat.value}
                </span>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section services-section">
          <div className="container">
            <div className="section-heading section-heading-row reveal">
              <div>
                <span className="eyebrow">Care for every kind of smile</span>
                <h2>
                  Expert hands. <em>Human care.</em>
                </h2>
              </div>
              <p>From a routine checkup to specialist treatment, the right next step starts with a conversation.</p>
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
                Not sure where to start?{' '}
                <button type="button" onClick={openBooking}>
                  Talk to our coordinator
                </button>
              </span>
            </div>
          </div>
        </section>

        <section className="assessment-section" id="smile-assessment">
          <div className="container assessment-grid">
            <div className="assessment-copy reveal">
              <span className="eyebrow eyebrow-light">A little clarity goes a long way</span>
              <h2>
                Curious about your smile? <em>Let’s talk.</em>
              </h2>
              <p>Share what’s on your mind. Our team will send a personalised plan and an estimated cost range within 24 hours—no obligation.</p>
              <div className="assessment-steps">
                {['Tell us your goal', 'Add a photo (optional)', 'Get your plan in 24 hours'].map((step, index) => (
                  <div key={step}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{step}</strong>
                  </div>
                ))}
              </div>
              <div className="assessment-promise">
                <ShieldCheck size={17} aria-hidden="true" /> Your details stay private and are only used to respond to you.
              </div>
            </div>
            <AssessmentForm />
          </div>
          <div className="assessment-shape" />
        </section>

        <section className="section doctors-section">
          <div className="container">
            <div className="section-heading section-heading-row reveal">
              <div>
                <span className="eyebrow">People who care for people</span>
                <h2>
                  Meet your <em>dental team.</em>
                </h2>
              </div>
              <p>Experienced specialists who explain your options and make room for your questions.</p>
            </div>
            <div className="doctor-grid">
              {doctors.map((doctor) => (
                <DoctorCard doctor={doctor} key={doctor.slug} />
              ))}
            </div>
            <div className="centered-link">
              <Link className="underlined-link" to="/doctors">
                Meet the whole team <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="why-section">
          <div className="container why-grid">
            <div className="why-visual reveal image-skeleton">
              <img
                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1100&q=85"
                loading="lazy"
                alt="Dental team preparing a modern treatment room"
                onLoad={markImageLoaded}
                onError={handleImageError}
              />
              <div className="why-image-note">
                <ScanLine size={21} aria-hidden="true" />
                <span>
                  <strong>Thoughtful by design</strong>
                  <small>Technology that supports better conversations</small>
                </span>
              </div>
            </div>
            <div className="why-copy reveal">
              <span className="eyebrow">A better kind of dental visit</span>
              <h2>
                Good care is in the <em>details.</em>
              </h2>
              <p className="muted-copy">The details matter: how we explain your options, how we prepare for your visit and how we support you afterwards.</p>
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
                Take a 360° virtual tour <MoveUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <ReviewsPreview />
        <BlogPreview />
        <ContactSection />
      </main>
    </>
  )
}
