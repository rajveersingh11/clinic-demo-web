import { ArrowRight, Phone, ScanLine } from 'lucide-react'
import { ContactSection } from '../components/Layout'
import { PageMeta } from '../components/PageMeta'
import { BookButton, ButtonLink, PageIntro } from '../components/UI'
import { useBooking } from '../context/BookingContext'
import { siteConfig, skyonTelHref } from '../siteConfig'

export function ContactPage() {
  return (
    <>
      <PageMeta title="Contact" description={`Contact details for the ${siteConfig.clinicName} sample website by SKYON IT Solutions.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="Sample contact page"
          title={
            <>
              Contact &amp; <em>sample details.</em>
            </>
          }
          lead="Demo clinic details and direct SKYON IT Solutions contact options."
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
        title="Emergency Dental Information"
        description={`General urgent dental care guidance page in the ${siteConfig.clinicName} sample website.`}
      />
      <main id="main-content">
        <section className="emergency-hero">
          <div className="container emergency-inner">
            <span className="eyebrow emergency-eyebrow">Urgent dental information</span>
            <h1>
              Dental pain can feel worrying. <em>Know the general steps.</em>
            </h1>
            <p>
              This sample page demonstrates how an urgent dental guidance page can be structured. For real dental emergencies, contact a local dentist or emergency medical service.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={skyonTelHref}>
                <Phone size={17} aria-hidden="true" /> Call SKYON ({siteConfig.phone})
              </a>
              <button type="button" className="button button-outline" onClick={openBooking}>
                Book appointment <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
            <span className="emergency-small">
              Sample hours: {siteConfig.hours}. If you experience severe facial swelling, difficulty breathing or swallowing, seek urgent medical care immediately.
            </span>
          </div>
        </section>
        <section className="section">
          <div className="container emergency-guidance">
            <span className="eyebrow">General guidance</span>
            <h2>
              Steps to take when seeking <em>urgent care.</em>
            </h2>
            <div className="guidance-grid">
              {[
                ['Contact a clinic promptly', 'Call a dental practice early to describe symptoms and check appointment availability.'],
                ['Note key symptoms', 'Keep track of when discomfort began, any swelling and what triggers pain.'],
                ['Seek urgent medical help', 'For facial swelling affecting breathing or swallowing, go to emergency medical care.'],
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

export function VirtualTourPage() {
  return (
    <>
      <PageMeta title="Virtual Tour Preview" description={`Sample virtual tour placeholder page for ${siteConfig.clinicName}.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="Sample tour page"
          title={
            <>
              Virtual clinic tour <em>placeholder.</em>
            </>
          }
          lead="This page shows where a clinic can embed a 360-degree clinic walkthrough or facility preview."
          image="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=85"
        />
        <section className="section">
          <div className="container virtual-note">
            <span className="service-icon">
              <ScanLine size={24} aria-hidden="true" />
            </span>
            <h2>360° tour space reserved for clinic media.</h2>
            <p>In a live clinic site, an interactive tour embed or photography showcase can be placed here.</p>
            <BookButton>Book appointment</BookButton>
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
          eyebrow="Sample legal page"
          title={
            privacy ? (
              <>
                Sample privacy <em>information.</em>
              </>
            ) : (
              <>
                Sample terms of <em>use.</em>
              </>
            )
          }
          lead={
            privacy
              ? 'Placeholder privacy policy layout for the SKYON Demo Dental Clinic website sample.'
              : 'Placeholder terms layout explaining the demonstration nature of this sample website.'
          }
        />
        <section className="section legal-section">
          <div className="container legal-copy">
            {privacy ? (
              <>
                <h2>Demo website notice</h2>
                <p>
                  {siteConfig.clinicName} is a sample design by SKYON IT Solutions and is not a real clinic. Appointment and assessment forms are disabled and no patient bookings or photos are collected through this site.
                </p>
                <h2>External contact links</h2>
                <p>
                  Call and WhatsApp buttons connect directly to SKYON IT Solutions for website inquiries. Reviewing or messaging via WhatsApp is governed by WhatsApp’s own terms and privacy policies.
                </p>
                <h2>Contact</h2>
                <p>
                  For questions about this website sample, contact {siteConfig.email}.
                </p>
                <p>Last updated: December 2026</p>
              </>
            ) : (
              <>
                <h2>Sample website purpose</h2>
                <p>
                  This website is a demonstration template created by SKYON IT Solutions. Content is for general educational and layout illustration only and is not medical or dental advice.
                </p>
                <h2>No clinical services</h2>
                <p>
                  {siteConfig.clinicName} is not an operating dental practice. No appointments are booked and no diagnosis or treatment outcomes are offered or guaranteed.
                </p>
                <h2>Contact</h2>
                <p>For inquiries regarding a dental website, contact {siteConfig.email}.</p>
                <p>Last updated: December 2026</p>
              </>
            )}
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
          <span className="eyebrow">Page not found</span>
          <h1>Let’s find your way back.</h1>
          <p>The page you’re looking for may have moved or is not part of this sample site.</p>
          <ButtonLink to="/">Back to home</ButtonLink>
        </section>
      </main>
    </>
  )
}
