export const siteConfig = {
  clinicName: 'SKYON Demo Dental Clinic',
  city: 'Demo City',
  address: 'SKYON Demo Address',
  hours: 'SKYON Demo Hours',
  phone: '+91 70148 65202',
  whatsapp: '917014865202',
  email: '[SKYON EMAIL]',
  agencyUrl: 'https://skyonitsolutions.com/',
  whatsappMessage: 'I am interested in a dental website',
} as const

export const skyonTelHref = `tel:${siteConfig.phone.replace(/\s/g, '')}`

export const skyonWhatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`
