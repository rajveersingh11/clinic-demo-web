import { ArrowDownRight, ArrowRight, ShieldCheck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { submitBookingRequest } from '../utils/bookingSubmit'

const CONCERNS = [
  'Missing tooth / implants',
  'Teeth alignment',
  'Tooth pain',
  'Cosmetic smile changes',
  'My child’s dental health',
  'Something else',
]

export function AssessmentForm() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [concern, setConcern] = useState('')
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10))) {
      setError('Enter a valid 10-digit Indian mobile number.')
      return
    }
    setLoading(true)
    setError('')
    try {
      await submitBookingRequest({
        type: 'smile-assessment',
        name: name.trim(),
        phone: phone.trim(),
        concern,
        fileName: fileName || undefined,
      })
      navigate('/thank-you', { state: { name: name.trim(), concern } })
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to send assessment right now.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="assessment-form reveal" onSubmit={submit}>
      <div className="assessment-form-top">
        <span className="eyebrow">Free, no-obligation assessment</span>
        <span className="privacy-chip">
          <ShieldCheck size={13} aria-hidden="true" /> Private &amp; secure
        </span>
      </div>
      <h3>Tell us what’s on your mind.</h3>
      <div className="form-row">
        <label>
          Your name
          <input name="name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Aanya Sharma" autoComplete="name" />
        </label>
        <label>
          WhatsApp number
          <div className="phone-input">
            <span>+91</span>
            <input
              name="phone"
              required
              value={phone}
              onChange={(event) => setPhone(event.target.value.replace(/[^\d\s-]/g, '').slice(0, 12))}
              inputMode="tel"
              placeholder="98765 43210"
              title="Enter a valid 10-digit Indian mobile number"
            />
          </div>
        </label>
      </div>
      <label>
        What would you like help with?
        <select name="concern" required value={concern} onChange={(event) => setConcern(event.target.value)}>
          <option value="" disabled>
            Choose your main concern
          </option>
          {CONCERNS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="upload-field">
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file && file.size > 5 * 1024 * 1024) {
              setError('Please choose an image under 5 MB.')
              event.target.value = ''
              setFileName('')
              return
            }
            setError('')
            setFileName(file?.name ?? '')
          }}
        />
        <span className="upload-label">
          <span className="upload-icon">
            <ArrowDownRight size={16} aria-hidden="true" />
          </span>
          <span>
            <strong>{fileName || 'Add a smile photo (optional)'}</strong>
            <small>JPG, PNG or WebP · up to 5 MB</small>
          </span>
        </span>
      </label>
      <label className="consent">
        <input type="checkbox" required />
        <span>
          I agree to be contacted via WhatsApp/call and accept the <Link to="/privacy-policy">Privacy Policy</Link>.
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
            Send my free smile assessment <ArrowRight size={17} aria-hidden="true" />
          </>
        )}
      </button>
      <p className="form-microcopy">You’ll receive a personalised plan and estimated cost range within 24 hours.</p>
    </form>
  )
}
