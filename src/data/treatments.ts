import type { LucideIcon } from 'lucide-react'
import {
  Activity,
  Baby,
  BadgeCheck,
  Bone,
  CheckCircle2,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  Zap,
} from 'lucide-react'

export type FAQItem = {
  question: string
  answer: string
}

export type TreatmentSummary = {
  title: string
  slug: string
  icon: LucideIcon
  line: string
}

export type TreatmentDetail = {
  title: string
  intro: string
  benefits: string[]
  options: { option: string; suitable: string; detail: string }[]
  steps: { title: string; text: string }[]
  prices: { name: string; from: string; note: string }[]
  faqs: FAQItem[]
  image: string
}

export const treatments: TreatmentSummary[] = [
  { title: 'Dental Implants', slug: 'dental-implants', icon: Bone, line: 'A steady, natural-feeling way to replace missing teeth.' },
  { title: 'Clear Aligners', slug: 'clear-aligners', icon: Activity, line: 'A discreet plan to bring your smile into alignment.' },
  { title: 'Root Canal', slug: 'root-canal', icon: Zap, line: 'Careful treatment to help save a tooth and ease discomfort.' },
  { title: 'Crowns & Bridges', slug: 'crowns-bridges', icon: ShieldCheck, line: 'Thoughtfully made restorations for everyday confidence.' },
  { title: 'Wisdom Teeth', slug: 'wisdom-teeth', icon: Microscope, line: 'Clear guidance for wisdom tooth concerns and removal.' },
  { title: 'Oral Surgery', slug: 'oral-surgery', icon: Stethoscope, line: 'Specialist-led surgical care in a calm setting.' },
  { title: 'Smile Makeover', slug: 'smile-makeover', icon: Sparkles, line: 'A personal plan shaped around your smile goals.' },
  { title: 'Laser Whitening', slug: 'laser-whitening', icon: Sun, line: 'A brighter smile with options that suit your teeth.' },
  { title: 'Veneers', slug: 'veneers', icon: Smile, line: 'Subtle changes, designed with your natural features in mind.' },
  { title: 'Kids Dentistry', slug: 'kids-dentistry', icon: Baby, line: 'Positive, patient visits for little smiles and big milestones.' },
  { title: 'Gum Treatment', slug: 'gum-treatment', icon: HeartPulse, line: 'Gentle support for healthier gums and a fresher mouth.' },
  { title: 'Fillings', slug: 'fillings', icon: BadgeCheck, line: 'Tooth-coloured repairs that fit naturally into your smile.' },
  { title: 'Checkups & Cleaning', slug: 'checkups-cleaning', icon: CheckCircle2, line: 'A comfortable routine visit to keep your smile on track.' },
  { title: 'Cosmetic Dentistry', slug: 'cosmetic-dentistry', icon: Sparkles, line: 'A thoughtful range of ways to refresh your smile.' },
]

export const defaultFAQs: FAQItem[] = [
  {
    question: 'Will my first visit include treatment?',
    answer: 'Your first visit begins with a conversation and an examination. We will explain what we find and discuss your options before any treatment starts.',
  },
  {
    question: 'How much will my treatment cost?',
    answer: 'The cost depends on your needs and the treatment plan. After an examination, we provide a written estimate and discuss payment options. Any online amount is an estimated cost range only.',
  },
  {
    question: 'Can I book a consultation first?',
    answer: 'Absolutely. A consultation is a good way to talk through your concerns, ask questions and understand the next steps without pressure.',
  },
]

const IMAGES = {
  clinicRoom: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1400&q=85',
  aligners: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1400&q=85',
  clinicalCare: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1400&q=85',
  reception: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85',
}

export const detailBySlug: Record<string, TreatmentDetail> = {
  'dental-implants': {
    title: 'Dental Implants',
    intro: 'A considered way to replace a missing tooth, planned around your health, bite and everyday comfort. We use 3D imaging to understand your needs before recommending options.',
    benefits: ['3D CBCT planning', 'Options for one tooth or a full arch', 'Written treatment plan before you begin'],
    options: [
      { option: 'Single tooth', suitable: 'One missing tooth', detail: 'An implant and a custom crown, planned to sit comfortably beside your natural teeth.' },
      { option: 'Implant bridge', suitable: 'Several nearby gaps', detail: 'A small number of implants can support a bridge of replacement teeth.' },
      { option: 'All-on-4 / All-on-6', suitable: 'A full arch', detail: 'A full-arch option supported by four or six implants, subject to clinical assessment.' },
      { option: 'Immediate loading', suitable: 'Selected cases', detail: 'A temporary tooth may be possible on the day for some patients after assessment.' },
    ],
    steps: [
      { title: 'Listen & assess', text: 'We discuss your goals, medical history and take the images needed for careful planning.' },
      { title: 'Plan together', text: 'Your dentist explains options, timing, risks and an estimated cost range in writing.' },
      { title: 'Place the implant', text: 'The procedure is planned for your comfort, with follow-up support from our team.' },
      { title: 'Restore & review', text: 'Once healing is ready, your custom restoration is fitted and reviewed over time.' },
    ],
    prices: [
      { name: 'Single implant', from: '₹[XX,XXX]', note: 'Implant placement' },
      { name: 'Implant + crown', from: '₹[XX,XXX]', note: 'Complete tooth replacement' },
      { name: 'Full arch options', from: '₹[XX,XXX]', note: 'Personalised after 3D assessment' },
    ],
    faqs: [
      { question: 'What are the parts of a dental implant?', answer: 'A dental implant has three parts: a small titanium implant that sits in the jaw, an abutment connector, and a visible crown made to suit your bite and smile.' },
      { question: 'Am I suitable for dental implants?', answer: 'Suitability depends on your overall health, gum health and available bone. A consultation and 3D scan help your dentist assess what options may work for you.' },
      { question: 'How long does implant treatment take?', answer: 'Treatment time varies. Healing between placement and the final tooth can take several months; your dentist will share a timeline tailored to your case.' },
      ...defaultFAQs.slice(1),
    ],
    image: IMAGES.clinicRoom,
  },
  'clear-aligners': {
    title: 'Clear Aligners',
    intro: 'A discreet, removable way to guide teeth into a healthier alignment. Your dentist will map a personalised plan and talk through what is realistic for your smile.',
    benefits: ['Digital planning with progress reviews', 'Removable for meals and brushing', 'A plan guided by a qualified dentist'],
    options: [
      { option: 'Clear aligners', suitable: 'Mild to moderate concerns', detail: 'Removable clear trays changed in sequence, with regular progress checks.' },
      { option: 'Fixed braces', suitable: 'Some complex movements', detail: 'A fixed option may offer more control for certain types of tooth movement.' },
      { option: 'Retainers', suitable: 'After active treatment', detail: 'Custom retainers help maintain your result after your planned movement is complete.' },
    ],
    steps: [
      { title: 'Talk through goals', text: 'We discuss what you would like to change and check your teeth and gum health.' },
      { title: 'Plan your smile', text: 'Digital records help your dentist map a sequence and explain your estimated timeline.' },
      { title: 'Wear & check in', text: 'You wear each set as advised and visit for planned reviews with your care team.' },
      { title: 'Keep your result', text: 'Retainers and follow-up help your smile settle after active aligner treatment.' },
    ],
    prices: [
      { name: 'Minor correction', from: '₹[XX,XXX]', note: 'Estimated after consultation' },
      { name: 'Comprehensive plan', from: '₹[XX,XXX]', note: 'Includes progress reviews' },
      { name: 'Retainers', from: '₹[XX,XXX]', note: 'After active treatment' },
    ],
    faqs: [
      { question: 'How are clear aligners different from braces?', answer: 'Aligners are removable clear trays, while braces are fixed to the teeth. Your dentist can explain which approach is suitable for the movement your teeth need.' },
      { question: 'How many hours a day do I wear aligners?', answer: 'Wear time depends on your prescribed plan. Your dentist will give specific instructions and explain how to care for your trays.' },
      { question: 'Can clear aligners treat every case?', answer: 'Not every case is suitable for aligners. An examination and digital assessment help your dentist recommend the right approach.' },
      ...defaultFAQs.slice(1),
    ],
    image: IMAGES.aligners,
  },
  'root-canal': {
    title: 'Root Canal Treatment',
    intro: 'When the inner part of a tooth becomes inflamed or infected, root canal treatment may help preserve it. We take time to explain the process and keep you comfortable throughout.',
    benefits: ['Careful diagnosis before treatment', 'Options for single or multiple visits', 'Restoration planning to protect the tooth'],
    options: [
      { option: 'Single-sitting care', suitable: 'Selected straightforward cases', detail: 'Some root canal treatments can be completed in one appointment after examination.' },
      { option: 'Traditional visits', suitable: 'Complex or infected cases', detail: 'More than one visit may be recommended to clean, monitor and complete treatment.' },
      { option: 'Tooth restoration', suitable: 'After root canal care', detail: 'A filling or crown may be advised to protect the treated tooth, depending on its condition.' },
    ],
    steps: [
      { title: 'Examine the tooth', text: 'We listen to your symptoms, examine the tooth and take an X-ray if needed.' },
      { title: 'Explain your options', text: 'Your dentist talks you through the diagnosis, timing and estimated cost range.' },
      { title: 'Treat the inside', text: 'The inflamed tissue is carefully removed and the inside of the tooth is cleaned and sealed.' },
      { title: 'Protect the tooth', text: 'A filling or crown may be placed and your dentist will advise on follow-up care.' },
    ],
    prices: [
      { name: 'Front tooth', from: '₹[XX,XXX]', note: 'Estimate depends on findings' },
      { name: 'Back tooth', from: '₹[XX,XXX]', note: 'Restoration may be additional' },
      { name: 'Crown restoration', from: '₹[XX,XXX]', note: 'Recommended in some cases' },
    ],
    faqs: [
      { question: 'What are common warning signs?', answer: 'Ongoing toothache, sensitivity to hot or cold, pain when chewing, gum swelling or a darkened tooth can be reasons to seek an assessment. Only an examination can identify the cause.' },
      { question: 'Can a root canal be completed in one visit?', answer: 'Some cases can be treated in one appointment, while others need multiple visits. Your dentist will recommend a schedule based on the tooth and your symptoms.' },
      { question: 'Will I need a crown afterwards?', answer: 'A crown may be recommended to protect a tooth after root canal treatment, particularly when a lot of the natural tooth structure is weakened.' },
      ...defaultFAQs.slice(1),
    ],
    image: IMAGES.clinicalCare,
  },
  'crowns-bridges': {
    title: 'Crowns & Bridges',
    intro: 'Custom-made restorations designed to strengthen weakened teeth or bridge a gap comfortably, crafted to blend naturally with your bite and shade.',
    benefits: ['Digital scans without messy impressions', 'Tooth-coloured ceramic options', 'Bite-checked for everyday comfort'],
    options: [
      { option: 'Zirconia crown', suitable: 'Back or high-bite teeth', detail: 'Strong, metal-free ceramic suited for molars and everyday chewing forces.' },
      { option: 'E-max ceramic crown', suitable: 'Visible front teeth', detail: 'Natural translucency designed to match surrounding teeth seamlessly.' },
      { option: 'Dental bridge', suitable: 'One or more missing teeth', detail: 'Uses neighbouring teeth or implants to span a gap securely.' },
    ],
    steps: [
      { title: 'Assess tooth strength', text: 'We examine the tooth structure, gums and X-rays to confirm a crown or bridge is appropriate.' },
      { title: 'Prepare & scan', text: 'The tooth is gently shaped and scanned digitally, with a comfortable temporary placed.' },
      { title: 'Custom lab crafting', text: 'Your restoration is shaped and shade-matched to your surrounding teeth.' },
      { title: 'Fit & fine-tune', text: 'We check the fit, contact and bite carefully before bonding it in place.' },
    ],
    prices: [
      { name: 'Ceramic crown', from: '₹[XX,XXX]', note: 'Per tooth, material dependent' },
      { name: 'Zirconia crown', from: '₹[XX,XXX]', note: 'High-strength metal-free option' },
      { name: 'Dental bridge', from: '₹[XX,XXX]', note: 'Depends on number of units' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.reception,
  },
  'wisdom-teeth': {
    title: 'Wisdom Teeth',
    intro: 'Calm, clear guidance for erupting, impacted or painful wisdom teeth. We use digital imaging to help you decide whether monitoring or removal is the right step.',
    benefits: ['Digital OPG / 3D CBCT assessment', 'Clear aftercare guidance', 'Comfort-focused local anaesthesia options'],
    options: [
      { option: 'Active monitoring', suitable: 'Symptom-free, well-positioned teeth', detail: 'Regular checks and X-rays when removal is not immediately necessary.' },
      { option: 'Simple extraction', suitable: 'Fully erupted wisdom teeth', detail: 'A straightforward removal under local anaesthesia when the tooth is accessible.' },
      { option: 'Surgical removal', suitable: 'Impacted or angled teeth', detail: 'Planned specialist removal with imaging to protect nearby nerves and bone.' },
    ],
    steps: [
      { title: 'Image & evaluate', text: 'We check the tooth position, gum health and root proximity with digital X-rays.' },
      { title: 'Discuss timing', text: 'Your clinician explains whether removal is advised now or can safely wait.' },
      { title: 'Gentle procedure', text: 'Local numbing keeps you comfortable while the tooth is carefully removed.' },
      { title: 'Recovery support', text: 'You leave with written recovery instructions and a direct team check-in.' },
    ],
    prices: [
      { name: 'Assessment & X-ray', from: '₹[XX,XXX]', note: 'Initial evaluation' },
      { name: 'Simple removal', from: '₹[XX,XXX]', note: 'Erupted wisdom tooth' },
      { name: 'Surgical impaction', from: '₹[XX,XXX]', note: 'Complexity assessed on scan' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.clinicRoom,
  },
  'oral-surgery': {
    title: 'Oral Surgery',
    intro: 'Specialist-led surgical care delivered in a calm, unhurried environment with strict sterilisation and clear step-by-step communication.',
    benefits: ['Specialist surgical planning', '7-step sterilisation protocol', 'Detailed post-operative follow-up'],
    options: [
      { option: 'Atraumatic extraction', suitable: 'Damaged or non-restorable teeth', detail: 'Gentle removal techniques that help preserve surrounding bone.' },
      { option: 'Bone grafting', suitable: 'Preparing for future implants', detail: 'Supports jawbone volume where needed before implant placement.' },
      { option: 'Minor soft-tissue care', suitable: 'Frenectomy or biopsy needs', detail: 'Targeted minor procedures carried out comfortably under local care.' },
    ],
    steps: [
      { title: 'Medical review', text: 'We review your health history, medications and imaging thoroughly.' },
      { title: 'Written consent & plan', text: 'Every step, alternative and recovery expectation is explained clearly.' },
      { title: 'Calm surgical care', text: 'Performed in a prepared suite with comfort checks throughout.' },
      { title: 'Healing review', text: 'Scheduled follow-up ensures healing is progressing smoothly.' },
    ],
    prices: [
      { name: 'Surgical consultation', from: '₹[XX,XXX]', note: 'Includes treatment planning' },
      { name: 'Minor oral surgery', from: '₹[XX,XXX]', note: 'Depends on procedure scope' },
      { name: 'Bone graft support', from: '₹[XX,XXX]', note: 'Assessed via 3D scan' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.clinicalCare,
  },
  'smile-makeover': {
    title: 'Smile Makeover',
    intro: 'A coordinated, personalised plan combining whitening, alignment or subtle restorations around your facial proportions and natural preferences.',
    benefits: ['Digital Smile Design preview', 'Combined specialist perspective', 'Staged timeline and transparent estimates'],
    options: [
      { option: 'Conservative refresh', suitable: 'Shade and minor edge wear', detail: 'Whitening paired with subtle tooth-coloured bonding.' },
      { option: 'Align & brighten', suitable: 'Crowding or spacing concerns', detail: 'Clear aligners followed by whitening and edge refinement.' },
      { option: 'Comprehensive restoration', suitable: 'Multiple worn or uneven teeth', detail: 'Custom veneers or crowns planned together for balanced harmony.' },
    ],
    steps: [
      { title: 'Goal conversation', text: 'Share what feels out of balance and what you want to preserve.' },
      { title: 'Digital records', text: 'Photos and 3D scans let our team map realistic possibilities.' },
      { title: 'Preview & refine', text: 'Review a Trial Smile concept and adjust details before starting.' },
      { title: 'Phased care', text: 'Complete treatments in a comfortable order with long-term maintenance.' },
    ],
    prices: [
      { name: 'Smile design consult', from: '₹[XX,XXX]', note: 'Photos, scan & plan' },
      { name: 'Conservative makeover', from: '₹[XX,XXX]', note: 'Whitening & bonding options' },
      { name: 'Full smile plan', from: '₹[XX,XXX]', note: 'Custom multi-step estimate' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.aligners,
  },
  'laser-whitening': {
    title: 'Laser Whitening',
    intro: 'Dentist-supervised whitening designed to lift everyday stains safely while prioritising enamel health and managing sensitivity.',
    benefits: ['Enamel and gum check first', 'Sensitivity-aware protocols', 'In-clinic or take-home options'],
    options: [
      { option: 'In-clinic whitening', suitable: 'Faster visible brightening', detail: 'Controlled clinical application with protective gum barriers.' },
      { option: 'Custom home trays', suitable: 'Gradual, flexible whitening', detail: 'Fitted trays used at home with dentist-guided gel strength.' },
      { option: 'Combined approach', suitable: 'Deeper staining concerns', detail: 'An in-clinic session supported by top-up home trays.' },
    ],
    steps: [
      { title: 'Suitability check', text: 'We check for cavities, gum inflammation or restorations that will not lighten.' },
      { title: 'Clean & shade record', text: 'Surface plaque is cleared and your starting shade is documented.' },
      { title: 'Controlled brightening', text: 'Protective barriers are placed before applying clinical whitening gel.' },
      { title: 'Care guidance', text: 'Simple aftercare tips help minimise sensitivity and maintain brightness.' },
    ],
    prices: [
      { name: 'Take-home trays', from: '₹[XX,XXX]', note: 'Custom trays & gel' },
      { name: 'In-clinic whitening', from: '₹[XX,XXX]', note: 'Single-visit clinical session' },
      { name: 'Combined package', from: '₹[XX,XXX]', note: 'In-clinic + maintenance trays' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.reception,
  },
  veneers: {
    title: 'Veneers',
    intro: 'Ultra-thin custom shells crafted to refine tooth shape, gaps or discolouration while preserving as much natural tooth structure as possible.',
    benefits: ['Conservative tooth preparation', 'Natural surface texture & shade', 'Preview before final bonding'],
    options: [
      { option: 'Composite veneers', suitable: 'Minor chips or small gaps', detail: 'Sculpted directly in clinic with minimal or no enamel adjustment.' },
      { option: 'Porcelain veneers', suitable: 'Long-term colour & shape stability', detail: 'Lab-crafted ceramic shells resistant to staining and wear.' },
      { option: 'Minimal-prep veneers', suitable: 'Selected alignment cases', detail: 'Ultra-thin ceramics where tooth position allows minimal shaping.' },
    ],
    steps: [
      { title: 'Smile analysis', text: 'We review bite forces, enamel thickness and your aesthetic goals.' },
      { title: 'Mock-up preview', text: 'See a temporary preview to test proportions and comfort in real life.' },
      { title: 'Precision crafting', text: 'Digital scans guide our ceramist in creating natural-looking veneers.' },
      { title: 'Careful bonding', text: 'Each veneer is checked for fit and polish before final placement.' },
    ],
    prices: [
      { name: 'Composite veneer', from: '₹[XX,XXX]', note: 'Per tooth estimate' },
      { name: 'Porcelain veneer', from: '₹[XX,XXX]', note: 'Per tooth estimate' },
      { name: 'Multi-tooth plan', from: '₹[XX,XXX]', note: 'Personalised after mock-up' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.aligners,
  },
  'kids-dentistry': {
    title: 'Kids Dentistry',
    intro: 'Small, positive visits can help children feel at home in the dental chair. We meet each child at their pace and give families practical guidance as their smile grows.',
    benefits: ['Friendly, unhurried introductions', 'Advice for each stage of growing', 'Preventive care built around your child'],
    options: [
      { option: 'First visits', suitable: 'Babies & toddlers', detail: 'Gentle introductions, a quick check and practical tips for home care.' },
      { option: 'Prevention', suitable: 'Growing children', detail: 'Regular reviews, cleaning advice and preventive care where recommended.' },
      { option: 'Growing smiles', suitable: 'School-age children', detail: 'Monitoring new teeth, bite development and changing oral care needs.' },
    ],
    steps: [
      { title: 'Get to know each other', text: 'We make the first visit a chance for your child to meet the team and explore the room.' },
      { title: 'Check & explain', text: 'The dentist checks teeth and gums gently, explaining what is happening in child-friendly words.' },
      { title: 'Plan the next step', text: 'You receive clear guidance for home care and any follow-up your child may need.' },
      { title: 'Build good habits', text: 'Regular, positive visits help children become familiar with caring for their teeth.' },
    ],
    prices: [
      { name: 'First visit', from: '₹[XX,XXX]', note: 'Age-appropriate checkup' },
      { name: 'Preventive care', from: '₹[XX,XXX]', note: 'Based on your child’s needs' },
      { name: 'Treatment visit', from: '₹[XX,XXX]', note: 'Estimate after examination' },
    ],
    faqs: [
      { question: 'When should my child first visit a dentist?', answer: 'A first visit around the appearance of the first tooth, or by your child’s first birthday, is a helpful starting point. Ask us if you would like advice.' },
      { question: 'How often should children have checkups?', answer: 'The right interval depends on your child’s needs and risk factors. The dentist will suggest a schedule after checking their teeth.' },
      { question: 'What if my child is nervous?', answer: 'That is completely understandable. We can keep the first visit simple, explain each step and let your child get comfortable at their own pace.' },
      ...defaultFAQs.slice(1),
    ],
    image: IMAGES.clinicRoom,
  },
  'gum-treatment': {
    title: 'Gum Treatment',
    intro: 'Supportive periodontal care for bleeding, tender or receding gums, focused on calming inflammation and helping you keep natural teeth healthy long term.',
    benefits: ['Gentle ultrasonic scaling', 'Detailed gum-pocket charting', 'Practical daily hygiene coaching'],
    options: [
      { option: 'Deep cleaning', suitable: 'Early gum inflammation', detail: 'Thorough scaling and root surface smoothing under local comfort.' },
      { option: 'Laser gum care', suitable: 'Targeted pocket support', detail: 'Assists bacterial reduction alongside mechanical cleaning where appropriate.' },
      { option: 'Maintenance visits', suitable: 'Ongoing gum stability', detail: 'Scheduled 3–6 month reviews to keep inflammation from returning.' },
    ],
    steps: [
      { title: 'Gum charting', text: 'We measure gum pockets gently and check for tartar beneath the gumline.' },
      { title: 'Calm inflammation', text: 'Gentle cleaning removes plaque and calculus around tooth roots.' },
      { title: 'Home care plan', text: 'Tailored brush, interdental and rinse guidance for your routine.' },
      { title: 'Track healing', text: 'Follow-up measurements confirm gums are tightening and settling.' },
    ],
    prices: [
      { name: 'Gum assessment', from: '₹[XX,XXX]', note: 'Full periodontal charting' },
      { name: 'Deep scaling', from: '₹[XX,XXX]', note: 'Per quadrant or full mouth' },
      { name: 'Maintenance visit', from: '₹[XX,XXX]', note: 'Ongoing supportive care' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.clinicalCare,
  },
  fillings: {
    title: 'Fillings',
    intro: 'Conservative, tooth-coloured composite fillings that repair decay or small fractures while preserving healthy natural enamel.',
    benefits: ['Shade-matched composite resin', 'Minimally invasive preparation', 'Comfortable single-visit care'],
    options: [
      { option: 'Tooth-coloured filling', suitable: 'Small to medium cavities', detail: 'Bonded composite resin shaped to match your natural tooth anatomy.' },
      { option: 'Edge bonding', suitable: 'Chipped front corners', detail: 'Seamless repair for minor chips or worn biting edges.' },
      { option: 'Ceramic inlay/onlay', suitable: 'Larger cavities', detail: 'A stronger lab-crafted option when a standard filling is not enough.' },
    ],
    steps: [
      { title: 'Spot decay early', text: 'Visual exam and digital X-rays locate decay before it reaches the nerve.' },
      { title: 'Gentle numbing', text: 'Local anaesthetic keeps the area completely comfortable.' },
      { title: 'Layer & bond', text: 'Composite resin is placed in thin layers and hardened with curing light.' },
      { title: 'Polish & bite check', text: 'Smoothed and adjusted so your bite feels natural immediately.' },
    ],
    prices: [
      { name: 'Simple filling', from: '₹[XX,XXX]', note: 'Single surface composite' },
      { name: 'Multi-surface filling', from: '₹[XX,XXX]', note: 'Depends on cavity depth' },
      { name: 'Inlay / onlay', from: '₹[XX,XXX]', note: 'For larger restorations' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.clinicRoom,
  },
  'checkups-cleaning': {
    title: 'Checkups & Cleaning',
    intro: 'Unhurried preventive visits focused on catching small concerns early, removing stubborn tartar gently, and giving you clear feedback without judgement.',
    benefits: ['Thorough tooth, gum & bite check', 'Gentle ultrasonic scaling & polish', 'Clear home-care takeaways'],
    options: [
      { option: 'New patient exam', suitable: 'First visit or long gap', detail: 'Full oral examination, baseline photos and X-rays if indicated.' },
      { option: 'Routine scale & polish', suitable: '6-month maintenance', detail: 'Removes plaque, tartar and surface stains comfortably.' },
      { option: 'Preventive sealants', suitable: 'Deep molar grooves', detail: 'Protective resin coatings for cavity-prone teeth.' },
    ],
    steps: [
      { title: 'Listen first', text: 'Share any sensitivities, habits or questions before we recline the chair.' },
      { title: 'Examine gently', text: 'We check teeth, gums, existing fillings and soft tissues thoroughly.' },
      { title: 'Scale & polish', text: 'Comfortable ultrasonic cleaning leaves teeth smooth and refreshed.' },
      { title: 'Plan ahead', text: 'Leave knowing what looks great and whether anything needs attention.' },
    ],
    prices: [
      { name: 'Comprehensive checkup', from: '₹[XX,XXX]', note: 'Consultation & oral exam' },
      { name: 'Scaling & polishing', from: '₹[XX,XXX]', note: 'Routine hygiene visit' },
      { name: 'Checkup + cleaning', from: '₹[XX,XXX]', note: 'Combined preventive visit' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.reception,
  },
  'cosmetic-dentistry': {
    title: 'Cosmetic Dentistry',
    intro: 'From whitening to veneers, cosmetic dentistry can take many forms. We begin with your goals, check your oral health and help you compare options without pressure.',
    benefits: ['Personalised options, not a one-size plan', 'Digital Smile Design Trial Smile preview', 'An estimated cost range before you decide'],
    options: [
      { option: 'Veneers', suitable: 'Shape, shade or spacing concerns', detail: 'Thin custom shells may change the visible front surface of selected teeth.' },
      { option: 'Bonding', suitable: 'Small chips or gaps', detail: 'Tooth-coloured material can be shaped to refine selected areas.' },
      { option: 'Whitening', suitable: 'Suitable natural teeth', detail: 'Professional options can brighten natural teeth after a suitability check.' },
      { option: 'Gum recontouring', suitable: 'Selected gumline concerns', detail: 'A dentist assesses whether reshaping the gumline is appropriate.' },
    ],
    steps: [
      { title: 'Share your goals', text: 'Tell us what you hope to change and what you would like to keep looking natural.' },
      { title: 'Check your oral health', text: 'We check teeth and gums before discussing cosmetic options.' },
      { title: 'Preview & plan', text: 'Digital Smile Design can help you preview a Trial Smile before committing to a plan.' },
      { title: 'Choose your pace', text: 'You receive written options and an estimated cost range, then decide when you are ready.' },
    ],
    prices: [
      { name: 'Whitening', from: '₹[XX,XXX]', note: 'Subject to suitability' },
      { name: 'Bonding', from: '₹[XX,XXX]', note: 'Estimate per tooth' },
      { name: 'Veneers', from: '₹[XX,XXX]', note: 'Personalised plan' },
    ],
    faqs: [
      { question: 'What is a Digital Smile Design Trial Smile?', answer: 'It is a planning process that can help you preview a proposed smile design before treatment. Your dentist will explain what a preview can and cannot tell you.' },
      { question: 'Which cosmetic option is right for me?', answer: 'That depends on your goals, tooth health, bite and budget. We compare suitable options and discuss their benefits and limitations.' },
      { question: 'Are results guaranteed?', answer: 'No. Outcomes vary between people and depend on many factors. Your dentist will explain expected results and limitations before treatment.' },
      ...defaultFAQs.slice(1),
    ],
    image: IMAGES.clinicalCare,
  },
}

export const titleFromSlug = (slug: string) =>
  treatments.find((item) => item.slug === slug)?.title ??
  slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

export const genericTreatment = (title: string): TreatmentDetail => ({
  title,
  intro: `Explore ${title.toLowerCase()} care with a team that takes time to understand your needs, explain your options and help you feel comfortable at every step.`,
  benefits: ['A plan shaped around your needs', 'Clear explanations at every visit', 'Written next steps and cost estimate'],
  options: [
    { option: 'Assessment', suitable: 'A new concern', detail: 'A thorough examination to understand your oral health and goals.' },
    { option: 'Conservative care', suitable: 'Early or mild concerns', detail: 'Your dentist explains suitable options and ways to protect your oral health.' },
    { option: 'Specialist care', suitable: 'When needed', detail: 'A specialist-led option may be recommended after clinical assessment.' },
  ],
  steps: [
    { title: 'Tell us what is on your mind', text: 'We begin by listening and learning about your goals and dental history.' },
    { title: 'Examine & understand', text: 'Your dentist completes an assessment and explains what they find.' },
    { title: 'Choose a plan', text: 'We discuss suitable options, timing and an estimated cost range.' },
    { title: 'Care & follow-up', text: 'Your care team supports you through treatment and any recommended review.' },
  ],
  prices: [
    { name: 'Initial visit', from: '₹[XX,XXX]', note: 'Assessment and consultation' },
    { name: 'Treatment plan', from: '₹[XX,XXX]', note: 'Estimate after examination' },
    { name: 'Follow-up care', from: '₹[XX,XXX]', note: 'As recommended by your dentist' },
  ],
  faqs: defaultFAQs,
  image: IMAGES.clinicRoom,
})

export const getTreatmentDetail = (slug: string): TreatmentDetail =>
  detailBySlug[slug] ?? genericTreatment(titleFromSlug(slug))
