import { useEffect } from 'react'
import type { FAQItem } from '../data/treatments'
import { siteConfig } from '../siteConfig'

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.content = content
}

export function PageMeta({ title, description, faqs }: { title: string; description: string; faqs?: FAQItem[] }) {
  useEffect(() => {
    const fullTitle = `${title} | ${siteConfig.clinicName}`
    document.title = fullTitle
    upsertMeta('meta[name="description"]', 'name', 'description', description)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description)
  }, [description, title])

  useEffect(() => {
    if (!faqs?.length) return
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.schema = 'faq'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    })
    document.head.appendChild(script)
    return () => {
      script.remove()
    }
  }, [faqs])

  return null
}

export function BusinessSchema() {
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.schema = 'dentist'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Dentist',
      name: siteConfig.clinicName,
      telephone: siteConfig.phone,
      address: { '@type': 'PostalAddress', streetAddress: siteConfig.address, addressCountry: 'IN' },
      openingHours: 'Mo-Su 09:00-21:00',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: siteConfig.googleRating,
        reviewCount: siteConfig.reviewCount.replace('+', ''),
      },
      url: window.location.origin,
    })
    document.head.appendChild(script)
    return () => {
      script.remove()
    }
  }, [])

  return null
}
