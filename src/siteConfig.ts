export const siteConfig = {
  clinicName: 'Oakwood Dental Studio',
  city: 'Parkview',
  address: '142 Parkview Avenue, Suite 2B',
  hours: 'Mon–Sat · 9:00 AM – 6:30 PM',
  phone: '+91 70148 65202',
  whatsapp: '917014865202',
  email: 'hello@oakwooddental.example',
  agencyUrl: 'https://skyonitsolutions.com/',
  whatsappMessage: 'I am interested in a dental website',
} as const

export const skyonTelHref = `tel:${siteConfig.phone.replace(/\s/g, '')}`

export const skyonWhatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`
