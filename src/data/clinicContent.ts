export type Article = {
  slug: string
  category: string
  title: string
  read: string
  image: string
  imageAlt: string
  deck: string
  sections: { heading: string; body: string }[]
}

export const articles: Article[] = [
  {
    slug: 'helping-kids-feel-at-ease',
    category: 'A calmer first visit',
    title: 'How to help your child feel at ease at the dentist',
    read: '4 min read',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=840&q=80',
    imageAlt: 'Bright, calm dental treatment room prepared for a routine appointment',
    deck: 'Simple ways parents can turn an unfamiliar first appointment into a calm, curious experience.',
    sections: [
      {
        heading: 'Keep the conversation light and honest',
        body: 'Children pick up on adult tension quickly. Talking about the dentist as a normal, helpful checkup—without promising rewards for “being brave”—helps keep expectations calm and grounded.',
      },
      {
        heading: 'Start before something hurts',
        body: 'Booking a first visit for a routine look-and-count checkup rather than waiting for toothache lets a child meet the dentist, see the chair and build familiarity at their own pace.',
      },
    ],
  },
  {
    slug: 'clear-aligners-first-visit',
    category: 'A guide to clear aligners',
    title: 'What to expect from your first aligner consultation',
    read: '6 min read',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=840&q=80',
    imageAlt: 'Close-up of a person fitting a clear orthodontic aligner',
    deck: 'From oral health checks and bite assessments to realistic timelines, here is what typically happens at an initial consultation.',
    sections: [
      {
        heading: 'Health comes before movement',
        body: 'Before planning tooth movement, a dentist checks gum health, enamel and existing fillings so teeth can be assessed on a healthy foundation.',
      },
      {
        heading: 'Understanding wear time and retainers',
        body: 'Aligners require consistent daily wear as advised, followed by retainers afterwards. Discussing daily habits and realistic timelines upfront helps set clear expectations.',
      },
    ],
  },
  {
    slug: 'healthier-gums-routine',
    category: 'Everyday dental care',
    title: 'A simple routine for healthier gums and teeth',
    read: '3 min read',
    image: 'https://images.unsplash.com/photo-1663755489920-5e09f66d011a?auto=format&fit=crop&w=840&q=80',
    imageAlt: 'Smiling dentist performing a gentle routine checkup with a patient',
    deck: 'Small, sustainable daily habits make far more difference than aggressive brushing.',
    sections: [
      {
        heading: 'Gentle pressure beats stiff bristles',
        body: 'Using a soft-bristled brush angled gently towards the gumline cleans plaque effectively without wearing down enamel or irritating gums.',
      },
      {
        heading: 'Clean between teeth once a day',
        body: 'Floss or interdental brushes reach the tight spaces a toothbrush misses. Doing it at the same time every evening makes it easier to keep up.',
      },
    ],
  },
]

export const galleryImages: [string, string][] = [
  ['https://images.unsplash.com/photo-1662837775146-871f817c7887?auto=format&fit=crop&w=900&q=80', 'Dentist caring for a patient under operatory lighting'],
  ['https://images.unsplash.com/photo-1663755489920-5e09f66d011a?auto=format&fit=crop&w=900&q=80', 'Routine dental checkup and consultation'],
  ['https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80', 'Clear aligner fit demonstration'],
  ['https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80', 'Modern dental treatment room'],
]
