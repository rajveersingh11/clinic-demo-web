import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import type { FAQItem } from '../data/treatments'
import { siteConfig } from '../siteConfig'

const DEFAULT_SITE_URL = 'https://dental.skyonitsolutions.com'

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.content = content
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = href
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
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = exactTitle ? title : `${title} | ${siteConfig.clinicName}`
    const siteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') || DEFAULT_SITE_URL
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')

    document.title = fullTitle
    upsertMeta('meta[name="description"]', 'name', 'description', description)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description)
    upsertCanonical(`${siteUrl}${normalizedPath}`)
  }, [description, exactTitle, pathname, title])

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
