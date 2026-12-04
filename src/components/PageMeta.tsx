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

export function PageMeta({
  title,
  description,
  faqs,
  exactTitle = false,
}: {
  title: string
  description: string
  faqs?: FAQItem[]
  exactTitle?: boolean
}) {
  useEffect(() => {
    const fullTitle = exactTitle ? title : `${title} | ${siteConfig.clinicName}`
    document.title = fullTitle
    upsertMeta('meta[name="description"]', 'name', 'description', description)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description)
  }, [description, exactTitle, title])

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
