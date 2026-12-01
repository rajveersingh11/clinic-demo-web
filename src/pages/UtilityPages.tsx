import { ArrowRight, Check, CheckCircle2, MessageCircle, Phone, ScanLine } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { ContactSection } from '../components/Layout'
import { PageMeta } from '../components/PageMeta'
import { BookButton, ButtonLink, PageIntro } from '../components/UI'
import { useBooking } from '../context/BookingContext'
import { siteConfig } from '../siteConfig'

export function ContactPage() {
  return (
    <>
      <PageMeta title="Contact & Location" description={`Find ${siteConfig.clinicName}, view opening hours or request an appointment in ${siteConfig.city}.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="We’re easy to find"
          title={
            <>
              We’re here when <em>you need us.</em>
            </>
          }
          lead="Ask a question, plan your first visit or find your way to our clinic. We’re happy to help."
        />
        <ContactSection />
      </main>
    </>
  )
}

export function EmergencyPage() {
  const { openBooking } = useBooking()
  return (
    <>
      <PageMeta
        title="Emergency Dentist"
        description={`Dental pain or urgent concern? Contact ${siteConfig.clinicName} for guidance and appointment availability.`}
      />
      <main id="main-content">
        <section className="emergency-hero">
          <div className="container emergency-inner">
            <span className="eyebrow emergency-eyebrow">Urgent dental concern</span>
            <h1>
              Dental pain can feel worrying. <em>Let’s help you find care.</em>
            </h1>
            <p>
              If you have a dental concern that needs attention, call us and we’ll help you understand the next step and check appointment availability.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}>
                <Phone size={17} aria-hidden="true" /> Call {siteConfig.phone}
              </a>
              <button type="button" className="button button-outline" onClick={openBooking}>
                Request an appointment <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
            <span className="emergency-small">
              Open {siteConfig.hours}. If you have severe facial swelling, difficulty breathing or swallowing, seek urgent medical care.
            </span>
          </div>
        </section>
        <section className="section">
          <div className="container emergency-guidance">
            <span className="eyebrow">What to do now</span>
            <h2>
              Small steps while you arrange <em>care.</em>
            </h2>
            <div className="guidance-grid">
              {[
                ['Call us first', 'We can advise on appointment availability and help you plan a visit.'],
                ['Share what you’re feeling', 'Let the team know when symptoms began and what makes them better or worse.'],
                ['Seek urgent medical help', 'For facial swelling with difficulty breathing or swallowing, go to emergency care.'],
              ].map(([title, text], index) => (
                <article className="guidance-card" key={title}>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export function PricingPage() {
  const { openBooking } = useBooking()
  return (
    <>
      <PageMeta title="Pricing & EMI" description={`Learn about treatment estimates and payment options at ${siteConfig.clinicName}.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="Clear plans, thoughtful care"
          title={
            <>
              Care that fits your <em>life and budget.</em>
            </>
          }
          lead="Fees depend on your individual needs. We’ll explain an estimated cost range in writing before treatment, and answer questions about payment options."
        />
        <section className="section">
          <div className="container pricing-grid pricing-page-grid">
            {[
              ['Consultation & checkup', '₹[XX,XXX]', 'A first step to understand your needs.'],
              ['Clear aligners', '₹[XX,XXX]', 'An estimated range based on your smile assessment.'],
              ['Dental implants', '₹[XX,XXX]', 'Your plan depends on 3D imaging and clinical findings.'],
              ['Root canal treatment', '₹[XX,XXX]', 'Cost depends on the tooth and restoration required.'],
            ].map(([name, amount, text]) => (
              <article className="price-card" key={name}>
                <span className="eyebrow">{name}</span>
                <strong>{amount}</strong>
                <p>{text}</p>
                <span className="emi-badge">
                  <CheckCircle2 size={14} aria-hidden="true" /> 0% EMI options available
                </span>
                <button type="button" className="price-link" onClick={openBooking}>
                  Ask about costs <ArrowRight size={15} aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
          <div className="container pricing-info">
            <p>
              <strong>Please note:</strong> Online prices are placeholders and not a quote. Your dentist will provide an estimated cost range after assessment; the final cost may vary based on clinical needs.
            </p>
            <BookButton>Discuss your treatment plan</BookButton>
          </div>
        </section>
      </main>
    </>
  )
}

export function VirtualTourPage() {
  return (
    <>
      <PageMeta title="360° Virtual Tour" description={`Take a look around the calm, modern spaces at ${siteConfig.clinicName}.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="Take a look around"
          title={
            <>
              A space designed to help you <em>feel at ease.</em>
            </>
          }
          lead="We want your first visit to feel a little more familiar. Explore the kind of spaces and details you can expect when you visit."
          image="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=85"
        />
        <section className="section">
          <div className="container virtual-note">
            <span className="service-icon">
              <ScanLine size={24} aria-hidden="true" />
            </span>
            <h2>Your virtual tour is coming soon.</h2>
            <p>In the meantime, our team would be happy to show you around when you visit or answer questions before you book.</p>
            <BookButton>Plan a visit</BookButton>
          </div>
        </section>
      </main>
    </>
  )
}

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const privacy = type === 'privacy'
  return (
    <>
      <PageMeta
        title={privacy ? 'Privacy Policy' : 'Terms of Use'}
        description={`${privacy ? 'Privacy information' : 'Terms of use'} for ${siteConfig.clinicName}.`}
      />
      <main id="main-content">
        <PageIntro
          eyebrow="The important details"
          title={
            privacy ? (
              <>
                Your privacy <em>matters.</em>
              </>
            ) : (
              <>
                Clear terms, <em>clear care.</em>
              </>
            )
          }
          lead={
            privacy
              ? 'We take your trust seriously. Here is how we handle information you share with our team.'
              : 'These terms explain how to use this website and the information it provides.'
          }
        />
        <section className="section legal-section">
          <div className="container legal-copy">
            {privacy ? (
              <>
                <h2>Information you share with us</h2>
                <p>
                  We use the details you submit through appointment and assessment forms to respond to your request and coordinate care. Please do not share highly sensitive medical information through this website.
                </p>
                <h2>How we use your information</h2>
                <p>
                  Your information may be used to contact you about a requested appointment or assessment, provide relevant clinic information and improve our services. We do not sell your personal information.
                </p>
                <h2>Photos and attachments</h2>
                <p>
                  Photos you choose to upload are used only to help us respond to your assessment request. A photo is not a diagnosis. Any use of patient photos for other purposes requires separate consent.
                </p>
                <h2>Your choices</h2>
                <p>
                  You may ask us about the personal information you have shared or request that we update it by contacting {siteConfig.email}.
                </p>
                <p>Last updated: December 2026</p>
              </>
            ) : (
              <>
                <h2>Website information</h2>
                <p>
                  The information on this website is for general educational purposes and is not a substitute for a consultation, diagnosis or treatment advice from a qualified dental professional.
                </p>
                <h2>Clinical outcomes</h2>
                <p>
                  Dental treatment and results vary based on individual circumstances. Your dentist will discuss benefits, risks, alternatives and expected outcomes before treatment.
                </p>
                <h2>Appointments and estimates</h2>
                <p>
                  Submitting an appointment request does not confirm a booking. A coordinator will contact you to confirm a suitable time. Online prices are placeholders and represent estimated cost ranges only.
                </p>
                <h2>Contact</h2>
                <p>For questions about these terms, contact {siteConfig.email}.</p>
                <p>Last updated: December 2026</p>
              </>
            )}
          </div>
        </section>
      </main>
    </>
  )
}

export function ThankYouPage() {
  const location = useLocation()
  const state = (location.state as { name?: string; concern?: string } | null) ?? null
  const firstName = state?.name?.trim().split(/\s+/)[0]

  return (
    <>
      <PageMeta title="Thank You" description="Your request has been received." />
      <main id="main-content">
        <section className="thankyou-page">
          <div className="success-icon">
            <Check size={28} aria-hidden="true" />
          </div>
          <span className="eyebrow">Thank you</span>
          <h1>{firstName ? `Your request is with us, ${firstName}.` : 'Your request is with us.'}</h1>
          <p>
            Our coordinator will be in touch shortly{state?.concern ? ` regarding ${state.concern.toLowerCase()}` : ''}. If you need help sooner, call or message our team.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/">
              Back to home <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a className="button button-outline" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">
              <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>
        </section>
      </main>
    </>
  )
}

export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page Not Found" description="This page could not be found." />
      <main id="main-content">
        <section className="thankyou-page">
          <span className="eyebrow">That page moved</span>
          <h1>Let’s find your way back.</h1>
          <p>The page you’re looking for may have moved or is no longer available.</p>
          <ButtonLink to="/">Back to home</ButtonLink>
        </section>
      </main>
    </>
  )
}
