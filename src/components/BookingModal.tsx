import { ArrowRight, Check, CheckCircle2, Clock3, MapPin, MessageCircle, Star, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useBooking } from '../context/BookingContext'
import { siteConfig } from '../siteConfig'
import { submitBookingRequest } from '../utils/bookingSubmit'

const TREATMENT_OPTIONS = [
  'Emergency Pain',
  'Implants',
  'Clear Aligners',
  'Root Canal',
  'Kids Dentistry',
  'Cosmetic',
  'Checkup & Cleaning',
  'Not sure',
]

export function BookingModal() {
  const { isOpen, closeBooking } = useBooking()
  if (!isOpen) return null
  return <BookingModalDialog closeBooking={closeBooking} />
}

function BookingModalDialog({ closeBooking }: { closeBooking: () => void }) {
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [treatment, setTreatment] = useState('')
  const [day, setDay] = useState('')
  const [time, setTime] = useState('')
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState('')

  const dialogRef = useRef<HTMLElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.classList.add('modal-open')

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeBooking()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [closeBooking])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10))) {
      setError('Enter a valid 10-digit Indian mobile number.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await submitBookingRequest({
        type: 'appointment',
        name: name.trim(),
        phone: phone.trim(),
        treatment: treatment || 'Not specified',
        day: day || 'Flexible',
        time: time || 'Flexible',
      })
      setSuccess(true)
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to submit request.')
    } finally {
      setLoading(false)
    }
  }

  const firstName = name.trim().split(/\s+/)[0] || 'there'
  const summaryParts = [treatment, day, time].filter(Boolean)

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeBooking()
      }}
    >
      <section ref={dialogRef} className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button type="button" className="modal-close" aria-label="Close appointment form" onClick={closeBooking}>
          <X size={20} />
        </button>
        {!success ? (
          <>
            <div className="modal-aside">
              <span className="eyebrow eyebrow-light">
                <Star size={13} fill="currentColor" aria-hidden="true" /> {siteConfig.googleRating}★ Google rated
              </span>
              <h2>Let’s find a time that works for you.</h2>
              <p>Same-day slots may be available. Our coordinator will help you take the next step.</p>
              <div className="modal-aside-note">
                <CheckCircle2 size={17} aria-hidden="true" /> No advance payment required
              </div>
              <div className="modal-aside-note">
                <Clock3 size={17} aria-hidden="true" /> We’re open 9 AM–9 PM, every day
              </div>
            </div>
            <div className="modal-content">
              <span className="eyebrow">A good first step</span>
              <h2 id="booking-title">Book your visit at {siteConfig.clinicName}</h2>
              <p className="form-subtitle">No advance payment required. Our coordinator will confirm your slot shortly.</p>
              <form onSubmit={submit}>
                <label>
                  Full name
                  <input required autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" autoComplete="name" />
                </label>
                <label>
                  Phone / WhatsApp
                  <div className="phone-input">
                    <span>+91</span>
                    <input
                      required
                      value={phone}
                      onChange={(event) => setPhone(event.target.value.replace(/[^\d\s-]/g, '').slice(0, 12))}
                      placeholder="98765 43210"
                      inputMode="tel"
                      autoComplete="tel-national"
                    />
                  </div>
                </label>
                <label>
                  Treatment
                  <select value={treatment} onChange={(event) => setTreatment(event.target.value)}>
                    <option value="" disabled>
                      Select a treatment
                    </option>
                    {TREATMENT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="quick-picks">
                  <span>Preferred day</span>
                  <div>
                    {['Today', 'Tomorrow', 'Weekend'].map((item) => (
                      <button key={item} type="button" aria-pressed={day === item} className={day === item ? 'selected' : ''} onClick={() => setDay(item)}>
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="quick-picks">
                  <span>Preferred time</span>
                  <div>
                    {['Morning', 'Afternoon', 'Evening'].map((item) => (
                      <button key={item} type="button" aria-pressed={time === item} className={time === item ? 'selected' : ''} onClick={() => setTime(item)}>
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <label className="consent">
                  <input required type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
                  <span>
                    I agree to be contacted via WhatsApp/call and accept the{' '}
                    <Link to="/privacy-policy" onClick={closeBooking}>
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {error && (
                  <p className="inline-error" role="alert">
                    {error}
                  </p>
                )}
                <button className="button button-primary submit-button" type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <span className="spinner" aria-hidden="true" /> Sending your request…
                    </>
                  ) : (
                    <>
                      Confirm my appointment request <ArrowRight size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="after-hours">
                  <Clock3 size={14} aria-hidden="true" /> If we’re closed, we’ll reply at 9 AM.
                </p>
              </form>
            </div>
          </>
        ) : (
          <div className="success-panel">
            <span className="success-icon">
              <Check size={26} aria-hidden="true" />
            </span>
            <span className="eyebrow">Request received</span>
            <h2>Thank you, {firstName}.</h2>
            <p>
              Our coordinator will contact you shortly to confirm your preferred slot
              {summaryParts.length ? ` (${summaryParts.join(' · ')})` : ''}. If you need us sooner, send a WhatsApp message.
            </p>
            <div className="success-actions">
              <a className="button button-primary" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">
                <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
              </a>
              <a className="button button-outline" href={siteConfig.googleMapsUrl} target="_blank" rel="noreferrer">
                <MapPin size={17} aria-hidden="true" /> Get directions
              </a>
            </div>
            <button type="button" className="text-button" onClick={closeBooking}>
              Close
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
