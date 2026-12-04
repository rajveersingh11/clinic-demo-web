import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { DemoBookingNotice } from './UI'
import { useBooking } from '../context/BookingContext'
import { siteConfig } from '../siteConfig'

export function BookingModal() {
  const { isOpen, closeBooking } = useBooking()
  if (!isOpen) return null
  return <BookingModalDialog closeBooking={closeBooking} />
}

function BookingModalDialog({ closeBooking }: { closeBooking: () => void }) {
  const dialogRef = useRef<HTMLElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.classList.add('modal-open')
    closeButtonRef.current?.focus()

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

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeBooking()
      }}
    >
      <section ref={dialogRef} className="booking-modal booking-modal-demo" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <button ref={closeButtonRef} type="button" className="modal-close" aria-label="Close demo booking notice" onClick={closeBooking}>
          <X size={20} />
        </button>
        <div className="modal-aside">
          <span className="eyebrow eyebrow-light">{siteConfig.clinicName}</span>
          <h2 id="booking-title">Sample Dental Website</h2>
          <p>Sample design by SKYON IT Solutions. Not a real clinic.</p>
        </div>
        <div className="modal-content">
          <DemoBookingNotice />
        </div>
      </section>
    </div>
  )
}
