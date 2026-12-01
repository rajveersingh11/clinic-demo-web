export type Doctor = {
  name: string
  degree: string
  specialty: string
  image: string
  slug: string
  reg: string
  quote: string
  memberships: string
}

export type Review = {
  name: string
  meta: string
  text: string
  initials: string
}

export type Article = {
  slug: string
  category: string
  title: string
  read: string
  image: string
  deck: string
  sections: { heading: string; body: string }[]
}

export const doctors: Doctor[] = [
  {
    name: 'Dr. Ananya Rao',
    degree: 'MDS, Prosthodontics',
    specialty: 'Dental Implants & Smile Rehabilitation',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=960&q=80',
    slug: 'dr-ananya-rao',
    reg: '[Doctor DCI Reg. No.]',
    quote: 'Good dentistry begins with listening. Every treatment plan should feel as considered as the smile it is built around.',
    memberships: 'Indian Prosthodontic Society · Indian Dental Association',
  },
  {
    name: 'Dr. Rohan Mehta',
    degree: 'MDS, Orthodontics',
    specialty: 'Clear Aligners & Orthodontics',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=960&q=80',
    slug: 'dr-rohan-mehta',
    reg: '[Doctor DCI Reg. No.]',
    quote: 'The best smile journey is one that fits real life. We make sure you understand every step before we begin.',
    memberships: 'Indian Orthodontic Society · World Federation of Orthodontists',
  },
]

export const reviews: Review[] = [
  {
    name: 'Priya S.',
    meta: 'Dental implants · 2 weeks ago',
    text: 'I felt listened to from the very first visit. The team explained each step clearly and made the whole experience feel manageable.',
    initials: 'PS',
  },
  {
    name: 'Arjun K.',
    meta: 'Clear aligners · 1 month ago',
    text: 'The treatment plan was easy to understand and the follow-ups have been really thoughtful. I appreciate how comfortable the clinic feels.',
    initials: 'AK',
  },
  {
    name: 'Meera N.',
    meta: 'Kids dentistry · 3 weeks ago',
    text: 'My daughter was nervous but the doctor took time to help her settle in. She is already asking when we can come back!',
    initials: 'MN',
  },
  {
    name: 'Siddharth V.',
    meta: 'Root canal · 1 month ago',
    text: 'I came in with tooth pain and anxiety, and left feeling completely reassured. Everything was shown on the X-ray before we began.',
    initials: 'SV',
  },
  {
    name: 'Kavya R.',
    meta: 'Checkups & cleaning · 2 months ago',
    text: 'No rushing, no surprise charges, and a written plan I could take home and think about. Truly refreshing dental care.',
    initials: 'KR',
  },
  {
    name: 'Nikhil D.',
    meta: 'Crowns & bridges · 3 months ago',
    text: 'The digital scan was quick and the crown feels completely natural. Checking in the next day was a kind touch.',
    initials: 'ND',
  },
]

export const articles: Article[] = [
  {
    slug: 'helping-kids-feel-at-ease',
    category: 'A calmer first visit',
    title: 'How to help your child feel at ease at the dentist',
    read: '4 min read',
    image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=840&q=80',
    deck: 'Simple ways parents can turn an unfamiliar first appointment into a calm, curious experience.',
    sections: [
      {
        heading: 'Keep the conversation light and honest',
        body: 'Children pick up on adult tension quickly. Talking about the dentist as a normal, helpful checkup—without promising rewards for “being brave”—helps keep expectations calm and grounded.',
      },
      {
        heading: 'Start before something hurts',
        body: 'Booking a first visit for a routine look-and-count checkup rather than waiting for toothache lets your child meet the clinician, explore the chair and build trust at their own pace.',
      },
    ],
  },
  {
    slug: 'clear-aligners-first-visit',
    category: 'A guide to clear aligners',
    title: 'What to expect from your first aligner consultation',
    read: '6 min read',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=840&q=80',
    deck: 'From digital scans and bite checks to realistic timelines, here is what happens at your initial assessment.',
    sections: [
      {
        heading: 'Health comes before movement',
        body: 'Before planning tooth movement, your dentist checks gum health, enamel and existing fillings so teeth shift safely on a healthy foundation.',
      },
      {
        heading: 'Understanding wear time and retainers',
        body: 'Aligners work best when worn consistently each day, followed by retainers afterwards. We talk through daily habits and realistic timelines upfront so there are no surprises.',
      },
    ],
  },
  {
    slug: 'healthier-gums-routine',
    category: 'Everyday dental care',
    title: 'A simple routine for healthier gums and teeth',
    read: '3 min read',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=840&q=80',
    deck: 'Small, sustainable daily habits make far more difference than aggressive brushing.',
    sections: [
      {
        heading: 'Gentle pressure beats stiff bristles',
        body: 'Using a soft-bristled brush angled gently towards the gumline cleans plaque effectively without wearing down enamel or irritating gums.',
      },
      {
        heading: 'Clean between teeth once a day',
        body: 'Floss or interdental brushes reach the tight spaces a toothbrush misses. Doing it at the same time every evening makes it effortless to keep up.',
      },
    ],
  },
]

export const galleryImages: [string, string][] = [
  ['https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80', 'Welcoming clinic reception'],
  ['https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80', 'Modern dental treatment room'],
  ['https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80', 'Dental team preparing for a visit'],
  ['https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80', 'A calm clinical space'],
  ['https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80', 'Treatment room details'],
  ['https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80', 'Our welcoming clinic'],
]
