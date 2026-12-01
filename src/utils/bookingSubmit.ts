import { siteConfig } from '../siteConfig'

export type BookingSubmission = {
  type: 'appointment' | 'smile-assessment'
  name: string
  phone: string
  treatment?: string
  day?: string
  time?: string
  concern?: string
  fileName?: string
}

/** Submits a request to `siteConfig.bookingEndpoint` when configured, or resolves cleanly in demo mode. */
export async function submitBookingRequest(payload: BookingSubmission): Promise<void> {
  if (!siteConfig.bookingEndpoint) {
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 350)
    })
    return
  }

  const response = await fetch(siteConfig.bookingEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error('We could not send your request right now. Please call or message us on WhatsApp.')
  }
}
