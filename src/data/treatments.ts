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
  faqs: FAQItem[]
  image: string
}

export const treatments: TreatmentSummary[] = [
  { title: 'Dental Implants', slug: 'dental-implants', icon: Bone, line: 'An overview of tooth replacement options using dental implants.' },
  { title: 'Clear Aligners', slug: 'clear-aligners', icon: Activity, line: 'General information on removable aligner treatment for teeth alignment.' },
  { title: 'Root Canal', slug: 'root-canal', icon: Zap, line: 'How root canal care helps address inflamed or infected tooth pulp.' },
  { title: 'Crowns & Bridges', slug: 'crowns-bridges', icon: ShieldCheck, line: 'Restorative options for weakened or missing teeth.' },
  { title: 'Wisdom Teeth', slug: 'wisdom-teeth', icon: Microscope, line: 'General guidance on monitoring or removing wisdom teeth.' },
  { title: 'Oral Surgery', slug: 'oral-surgery', icon: Stethoscope, line: 'Information about minor surgical dental procedures and aftercare.' },
  { title: 'Smile Makeover', slug: 'smile-makeover', icon: Sparkles, line: 'Combining restorative and cosmetic options around individual goals.' },
  { title: 'Teeth Whitening', slug: 'teeth-whitening', icon: Sun, line: 'General information on dentist-supervised tooth brightening options.' },
  { title: 'Veneers', slug: 'veneers', icon: Smile, line: 'How composite or ceramic veneers are used to refine tooth appearance.' },
  { title: 'Kids Dentistry', slug: 'kids-dentistry', icon: Baby, line: 'Preventive checkups and age-appropriate dental care for children.' },
  { title: 'Gum Treatment', slug: 'gum-treatment', icon: HeartPulse, line: 'Supportive care for gum health and periodontal maintenance.' },
  { title: 'Fillings', slug: 'fillings', icon: BadgeCheck, line: 'Tooth-coloured restorations for cavities and minor tooth wear.' },
  { title: 'Checkups & Cleaning', slug: 'checkups-cleaning', icon: CheckCircle2, line: 'Routine examinations and professional cleaning to support oral health.' },
  { title: 'Cosmetic Dentistry', slug: 'cosmetic-dentistry', icon: Sparkles, line: 'An overview of aesthetic dental options and suitability checks.' },
]

export const defaultFAQs: FAQItem[] = [
  {
    question: 'Does a first visit usually include treatment?',
    answer: 'A first visit typically starts with a conversation and an examination. Your dentist explains any findings and discusses suitable options before treatment begins.',
  },
  {
    question: 'How are treatment fees decided?',
    answer: 'Treatment costs depend on individual oral health needs and the agreed plan. A clinic typically provides a written estimate after an examination.',
  },
  {
    question: 'Can I request a consultation first?',
    answer: 'Yes. A consultation lets you discuss your concerns, ask questions and review suitable options before deciding on any treatment.',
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
    intro: 'Dental implants are one way to replace one or more missing teeth. Treatment is planned around oral health, bone support and individual clinical suitability.',
    benefits: ['Assessment of bone and gum health', 'Options for one tooth or multiple teeth', 'Written treatment plan before proceeding'],
    options: [
      { option: 'Single tooth', suitable: 'One missing tooth', detail: 'An implant paired with a custom crown positioned beside natural teeth.' },
      { option: 'Implant bridge', suitable: 'Several nearby gaps', detail: 'Implant posts can support a connected bridge of replacement teeth.' },
      { option: 'Full-arch options', suitable: 'A full arch', detail: 'Full-arch restorations supported by multiple implants, subject to clinical assessment.' },
      { option: 'Staged restoration', suitable: 'Selected cases', detail: 'Timing of temporary and final teeth depends on healing and clinical findings.' },
    ],
    steps: [
      { title: 'Discuss & examine', text: 'A consultation reviews your goals, medical history and diagnostic imaging.' },
      { title: 'Plan options', text: 'Your dentist explains suitable options, timing, risks and a written estimate.' },
      { title: 'Implant placement', text: 'The implant post is placed in the jawbone under appropriate clinical care.' },
      { title: 'Restore & review', text: 'After healing, the replacement crown or bridge is fitted and reviewed periodically.' },
    ],
    faqs: [
      { question: 'What are the parts of a dental implant?', answer: 'A dental implant generally has three parts: a small post placed in the jaw, an abutment connector, and a visible crown.' },
      { question: 'Who is suitable for dental implants?', answer: 'Suitability depends on overall health, gum condition and available jawbone. A clinical exam and imaging help determine appropriate options.' },
      { question: 'How long does implant treatment take?', answer: 'Timeframes vary by individual case. Healing between implant placement and the final restoration can take several months.' },
      ...defaultFAQs.slice(1),
    ],
    image: IMAGES.clinicRoom,
  },
  'clear-aligners': {
    title: 'Clear Aligners',
    intro: 'Clear aligners are removable trays designed to gradually guide teeth into an improved alignment, based on an individual orthodontic assessment.',
    benefits: ['Removable for meals and oral hygiene', 'Planned progression with periodic reviews', 'Written explanation of alternatives'],
    options: [
      { option: 'Clear aligners', suitable: 'Mild to moderate alignment concerns', detail: 'Removable clear trays worn in sequence with scheduled progress checks.' },
      { option: 'Fixed braces', suitable: 'More complex tooth movements', detail: 'Fixed brackets and wires may offer greater control for certain orthodontic movements.' },
      { option: 'Retainers', suitable: 'After active alignment', detail: 'Retainers help maintain tooth position once active movement is completed.' },
    ],
    steps: [
      { title: 'Initial consultation', text: 'Discuss alignment goals and check tooth and gum health first.' },
      { title: 'Records & planning', text: 'Clinical records help map a sequence and outline expected timeframes.' },
      { title: 'Wear & review', text: 'Trays are worn as prescribed with periodic check-ins to monitor progress.' },
      { title: 'Retention phase', text: 'Retainers and follow-up visits help support long-term stability.' },
    ],
    faqs: [
      { question: 'How are clear aligners different from braces?', answer: 'Aligners are removable clear trays, whereas braces are fixed to the teeth. A dentist can explain which approach fits your orthodontic needs.' },
      { question: 'How many hours a day are aligners worn?', answer: 'Wear schedules depend on the prescribed plan. Your dentist will provide specific daily wear and care instructions.' },
      { question: 'Can clear aligners treat every case?', answer: 'Not every alignment or bite issue is suited to aligners. An assessment determines whether aligners or another option is appropriate.' },
      ...defaultFAQs.slice(1),
    ],
    image: IMAGES.aligners,
  },
  'root-canal': {
    title: 'Root Canal Treatment',
    intro: 'When the inner pulp of a tooth becomes inflamed or infected, root canal treatment may help preserve the tooth and relieve symptoms.',
    benefits: ['Assessment with clinical exam and X-rays', 'Single or multi-visit care as indicated', 'Guidance on protecting the treated tooth'],
    options: [
      { option: 'Single-visit care', suitable: 'Selected uncomplicated cases', detail: 'Some root canal treatments may be completed in one appointment after assessment.' },
      { option: 'Multi-visit care', suitable: 'Complex or infected teeth', detail: 'Multiple visits may be recommended to clean, medicate and monitor the tooth.' },
      { option: 'Post-treatment restoration', suitable: 'Following root canal therapy', detail: 'A filling or crown may be advised to protect the remaining tooth structure.' },
    ],
    steps: [
      { title: 'Examine the tooth', text: 'Symptoms are reviewed alongside a clinical examination and X-ray.' },
      { title: 'Explain options', text: 'Your dentist outlines the diagnosis, alternatives, timing and estimated cost.' },
      { title: 'Clean & seal', text: 'Inflamed tissue is removed and the inner canals are cleaned and sealed.' },
      { title: 'Protect the tooth', text: 'A suitable filling or crown is placed and follow-up care is explained.' },
    ],
    faqs: [
      { question: 'What are common signs that need checking?', answer: 'Persistent toothache, sensitivity to hot or cold, pain when biting, gum swelling or tooth discolouration are reasons to seek an examination.' },
      { question: 'Can a root canal be done in one visit?', answer: 'Some straightforward cases may be completed in one visit, while others require multiple appointments depending on the tooth condition.' },
      { question: 'Will a crown be needed afterwards?', answer: 'A crown is often recommended to reinforce a tooth after root canal care, especially for back teeth or teeth with significant wear.' },
      ...defaultFAQs.slice(1),
    ],
    image: IMAGES.clinicalCare,
  },
  'crowns-bridges': {
    title: 'Crowns & Bridges',
    intro: 'Custom-made dental restorations designed to reinforce weakened teeth or bridge a gap, shaped to suit your bite and natural shade.',
    benefits: ['Custom shade and shape matching', 'Tooth-coloured ceramic or metal-free options', 'Checked for bite comfort'],
    options: [
      { option: 'Zirconia crown', suitable: 'Back or higher-load teeth', detail: 'Strong, metal-free ceramic commonly used for molars and chewing surfaces.' },
      { option: 'Ceramic crown', suitable: 'Visible front teeth', detail: 'Tooth-coloured ceramic chosen to blend with neighbouring teeth.' },
      { option: 'Dental bridge', suitable: 'One or more missing teeth', detail: 'Supported by neighbouring teeth or implants to span a gap.' },
    ],
    steps: [
      { title: 'Assess tooth structure', text: 'Teeth, gums and X-rays are checked to confirm whether a crown or bridge is suitable.' },
      { title: 'Prepare & record', text: 'The tooth is prepared and recorded for fabrication, with a temporary cover if needed.' },
      { title: 'Fabrication', text: 'The restoration is shaped and shade-matched to neighbouring teeth.' },
      { title: 'Fit & adjust', text: 'Fit, contact and bite are checked before final placement.' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.reception,
  },
  'wisdom-teeth': {
    title: 'Wisdom Teeth',
    intro: 'Guidance on monitoring, managing or removing erupting or impacted wisdom teeth based on clinical findings and dental imaging.',
    benefits: ['Clinical and X-ray evaluation', 'Monitoring or removal options explained', 'Written aftercare guidance'],
    options: [
      { option: 'Monitoring', suitable: 'Symptom-free, healthy teeth', detail: 'Periodic reviews and imaging when immediate removal is not required.' },
      { option: 'Simple extraction', suitable: 'Fully erupted wisdom teeth', detail: 'Removal when the tooth has emerged cleanly and is accessible.' },
      { option: 'Surgical removal', suitable: 'Impacted or angled teeth', detail: 'Planned removal when a tooth sits beneath gum or bone.' },
    ],
    steps: [
      { title: 'Evaluate position', text: 'Gum health, tooth position and root proximity are assessed with X-rays.' },
      { title: 'Discuss timing', text: 'Your dentist explains whether active treatment or monitoring is advised.' },
      { title: 'Procedure', text: 'Performed under local anaesthesia with comfort and safety checks.' },
      { title: 'Recovery guidance', text: 'Written post-care instructions outline eating, hygiene and follow-up.' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.clinicRoom,
  },
  'oral-surgery': {
    title: 'Oral Surgery',
    intro: 'General overview of minor oral surgical procedures—including extractions and site preparation—with clear pre- and post-operative guidance.',
    benefits: ['Medical history and imaging review', 'Written consent and step-by-step explanation', 'Clear recovery instructions'],
    options: [
      { option: 'Tooth extraction', suitable: 'Non-restorable or problematic teeth', detail: 'Careful removal planned to protect surrounding tissues.' },
      { option: 'Bone grafting', suitable: 'Site preparation for implants', detail: 'Supports jawbone volume where clinically indicated prior to implants.' },
      { option: 'Minor soft-tissue care', suitable: 'Selected gum or tissue needs', detail: 'Targeted minor procedures carried out under local anaesthesia.' },
    ],
    steps: [
      { title: 'Medical review', text: 'Health history, medications and diagnostic images are reviewed carefully.' },
      { title: 'Plan & consent', text: 'Steps, alternatives and expected recovery are explained in advance.' },
      { title: 'Surgical care', text: 'The procedure is performed under appropriate clinical hygiene standards.' },
      { title: 'Healing check', text: 'Follow-up reviews monitor healing and address any questions.' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.clinicalCare,
  },
  'smile-makeover': {
    title: 'Smile Makeover',
    intro: 'A coordinated treatment plan combining restorative or cosmetic dental procedures tailored to oral health and individual preferences.',
    benefits: ['Oral health check before cosmetic steps', 'Combined treatment options compared clearly', 'Phased plan and written estimate'],
    options: [
      { option: 'Conservative refresh', suitable: 'Minor shade or edge concerns', detail: 'Whitening paired with minor tooth-coloured bonding where appropriate.' },
      { option: 'Align & brighten', suitable: 'Crowding or spacing concerns', detail: 'Alignment treatment followed by shade refinement if desired.' },
      { option: 'Restorative plan', suitable: 'Multiple worn or chipped teeth', detail: 'Veneers or crowns planned together for balanced function and appearance.' },
    ],
    steps: [
      { title: 'Goal discussion', text: 'Outline what you would like to address and check underlying tooth and gum health.' },
      { title: 'Assessment records', text: 'Photos and dental records help evaluate proportional, realistic options.' },
      { title: 'Review plan', text: 'Compare treatment steps, limitations and expected maintenance.' },
      { title: 'Phased care', text: 'Complete agreed treatments in a structured sequence with follow-up.' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.aligners,
  },
  'teeth-whitening': {
    title: 'Teeth Whitening',
    intro: 'Dentist-supervised whitening options to address everyday staining while checking enamel health and managing tooth sensitivity.',
    benefits: ['Enamel and gum health check first', 'In-clinic or take-home options', 'Guidance on managing sensitivity'],
    options: [
      { option: 'In-clinic whitening', suitable: 'Supervised single-session care', detail: 'Controlled application with protective barriers for surrounding gums.' },
      { option: 'Custom home trays', suitable: 'Gradual brightening at home', detail: 'Fitted trays used with dentist-guided whitening gel.' },
      { option: 'Combined approach', suitable: 'Selected staining concerns', detail: 'An in-clinic session paired with maintenance trays where appropriate.' },
    ],
    steps: [
      { title: 'Suitability check', text: 'Check for cavities, gum issues or existing fillings that will not change shade.' },
      { title: 'Pre-treatment clean', text: 'Surface plaque is cleared and baseline tooth shade is noted.' },
      { title: 'Controlled application', text: 'Gums are protected before applying clinical whitening gel.' },
      { title: 'Aftercare guidance', text: 'Advice on minimising temporary sensitivity and maintaining shade.' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.reception,
  },
  veneers: {
    title: 'Veneers',
    intro: 'Custom-made thin shells bonded to the front surface of teeth to address chips, gaps or discolouration while considering natural tooth structure.',
    benefits: ['Conservative planning options', 'Custom shade and shape selection', 'Discussion of benefits and limitations'],
    options: [
      { option: 'Composite veneers', suitable: 'Minor chips or small gaps', detail: 'Sculpted directly on the tooth with minimal enamel alteration.' },
      { option: 'Porcelain veneers', suitable: 'Broader shape or shade changes', detail: 'Lab-crafted ceramic shells bonded to prepared teeth.' },
      { option: 'Minimal-prep veneers', suitable: 'Selected tooth positions', detail: 'Thin ceramics used when alignment permits minimal shaping.' },
    ],
    steps: [
      { title: 'Smile evaluation', text: 'Bite forces, enamel thickness and aesthetic goals are assessed first.' },
      { title: 'Design planning', text: 'Discuss tooth shape, shade and a preview where appropriate.' },
      { title: 'Preparation & crafting', text: 'Teeth are prepared as needed and restorations are fabricated.' },
      { title: 'Bonding & check', text: 'Each veneer is checked for fit, bite and polish before bonding.' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.aligners,
  },
  'kids-dentistry': {
    title: 'Kids Dentistry',
    intro: 'Supportive dental visits designed to help children become familiar with dental checkups and build healthy everyday oral care habits.',
    benefits: ['Age-appropriate introductions', 'Guidance for growing teeth', 'Preventive care options for families'],
    options: [
      { option: 'First visits', suitable: 'Babies & toddlers', detail: 'Gentle checkups and practical brushing advice for parents.' },
      { option: 'Preventive care', suitable: 'Growing children', detail: 'Routine reviews, cleaning advice and preventive measures when indicated.' },
      { option: 'Monitoring growth', suitable: 'School-age children', detail: 'Tracking emerging adult teeth and jaw development over time.' },
    ],
    steps: [
      { title: 'Familiarisation', text: 'A calm first visit lets children see the room and meet the dental team.' },
      { title: 'Gentle checkup', text: 'Teeth and gums are examined carefully using child-friendly explanations.' },
      { title: 'Home care guidance', text: 'Parents receive practical advice tailored to their child’s stage.' },
      { title: 'Routine follow-up', text: 'Regular checkups support healthy habits as new teeth develop.' },
    ],
    faqs: [
      { question: 'When should a child first visit a dentist?', answer: 'A first visit around the eruption of the first tooth, or by age one, is commonly recommended to establish familiarity and preventive guidance.' },
      { question: 'How often should children have checkups?', answer: 'Recommended intervals depend on a child’s oral health and risk factors, which the dentist will advise after examination.' },
      { question: 'What if a child feels nervous?', answer: 'Initial visits can focus on simple introductions and clear explanations so the child can settle in at a comfortable pace.' },
      ...defaultFAQs.slice(1),
    ],
    image: IMAGES.clinicRoom,
  },
  'gum-treatment': {
    title: 'Gum Treatment',
    intro: 'Periodontal care focused on addressing gum inflammation, bleeding or plaque buildup beneath the gumline to help support natural teeth.',
    benefits: ['Periodontal charting and assessment', 'Professional scaling and root cleaning', 'Tailored daily hygiene advice'],
    options: [
      { option: 'Deep cleaning', suitable: 'Early gum inflammation', detail: 'Scaling and root surface cleaning beneath the gumline as needed.' },
      { option: 'Targeted gum care', suitable: 'Persistent gum pockets', detail: 'Additional supportive periodontal therapy where clinically appropriate.' },
      { option: 'Maintenance visits', suitable: 'Ongoing gum stability', detail: 'Periodic reviews to monitor gum health and plaque control.' },
    ],
    steps: [
      { title: 'Gum assessment', text: 'Gum pockets are measured gently and tartar buildup is checked.' },
      { title: 'Thorough cleaning', text: 'Plaque and calculus are removed around the tooth surfaces and roots.' },
      { title: 'Hygiene coaching', text: 'Brushing and interdental cleaning techniques are tailored to your routine.' },
      { title: 'Ongoing review', text: 'Follow-up checks assess healing and long-term gum maintenance.' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.clinicalCare,
  },
  fillings: {
    title: 'Fillings',
    intro: 'Tooth-coloured composite fillings used to repair tooth decay or small chips while conserving healthy natural tooth structure.',
    benefits: ['Shade-matched composite resin', 'Conservative cavity preparation', 'Bite-checked for comfort'],
    options: [
      { option: 'Composite filling', suitable: 'Small to medium cavities', detail: 'Bonded tooth-coloured resin shaped to match natural tooth contours.' },
      { option: 'Edge bonding', suitable: 'Minor front-tooth chips', detail: 'Conservative repair for small chips or worn edges.' },
      { option: 'Inlay / onlay', suitable: 'Larger cavities', detail: 'An indirect restoration option when a standard filling may not suffice.' },
    ],
    steps: [
      { title: 'Detect decay', text: 'Clinical exam and X-rays identify cavities and check nerve health.' },
      { title: 'Prepare comfortably', text: 'Local anaesthetic is used where needed while decay is removed.' },
      { title: 'Place & bond', text: 'Composite resin is layered, shaped and cured into place.' },
      { title: 'Polish & adjust', text: 'The filling is smoothed and checked against your bite.' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.clinicRoom,
  },
  'checkups-cleaning': {
    title: 'Checkups & Cleaning',
    intro: 'Routine preventive visits aimed at spotting small dental concerns early, removing plaque and tartar, and supporting daily oral care.',
    benefits: ['Tooth, gum and bite check', 'Professional scaling and polishing', 'Practical home-care recommendations'],
    options: [
      { option: 'Routine dental exam', suitable: 'Periodic checkups', detail: 'Examination of teeth, gums, existing restorations and soft tissues.' },
      { option: 'Scale & polish', suitable: 'Plaque and tartar removal', detail: 'Removes hardened deposits and surface stains.' },
      { option: 'Preventive sealants', suitable: 'Deep molar grooves', detail: 'Protective coatings considered for cavity-prone teeth.' },
    ],
    steps: [
      { title: 'Review history', text: 'Share any sensitivities, changes or questions before the checkup begins.' },
      { title: 'Oral examination', text: 'Teeth, gums and existing dental work are examined methodically.' },
      { title: 'Clean & polish', text: 'Scaling and polishing remove tartar and surface staining.' },
      { title: 'Discuss next steps', text: 'Receive clear feedback on daily care and any recommended follow-up.' },
    ],
    faqs: defaultFAQs,
    image: IMAGES.reception,
  },
  'cosmetic-dentistry': {
    title: 'Cosmetic Dentistry',
    intro: 'Cosmetic dentistry covers options from whitening to veneers. Care starts with checking oral health and comparing suitable approaches without pressure.',
    benefits: ['Options tailored to oral health', 'Clear discussion of limitations', 'Written plan before deciding'],
    options: [
      { option: 'Veneers', suitable: 'Shape, shade or spacing concerns', detail: 'Thin custom shells placed over the front surface of selected teeth.' },
      { option: 'Bonding', suitable: 'Small chips or gaps', detail: 'Tooth-coloured composite shaped to refine selected areas.' },
      { option: 'Whitening', suitable: 'Suitable natural teeth', detail: 'Dentist-supervised options to lighten natural tooth shade after assessment.' },
      { option: 'Gum contouring', suitable: 'Selected gumline concerns', detail: 'Assessment of whether minor gumline reshaping is clinically appropriate.' },
    ],
    steps: [
      { title: 'Share goals', text: 'Discuss what you would like to change and what you prefer to keep natural.' },
      { title: 'Oral health check', text: 'Teeth and gums are checked before considering cosmetic procedures.' },
      { title: 'Compare options', text: 'Review suitable treatments, expected maintenance and realistic limitations.' },
      { title: 'Decide at your pace', text: 'Review a written plan before choosing whether to proceed.' },
    ],
    faqs: [
      { question: 'How are cosmetic options planned?', answer: 'A dentist evaluates tooth health, gum support and bite before explaining which cosmetic options are clinically suitable.' },
      { question: 'Which cosmetic option is right for me?', answer: 'That depends on your goals, tooth condition, bite and preferences. Comparing benefits and limitations helps guide the choice.' },
      { question: 'Are results guaranteed?', answer: 'No. Outcomes vary between individuals and depend on clinical factors. Your dentist will explain realistic expectations and limitations.' },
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
  intro: `General overview of ${title.toLowerCase()} care, outlining typical assessment steps and treatment considerations.`,
  benefits: ['Individual assessment first', 'Clear explanation of options', 'Written treatment plan before proceeding'],
  options: [
    { option: 'Assessment', suitable: 'New or routine concerns', detail: 'A clinical examination to understand oral health and treatment needs.' },
    { option: 'Conservative care', suitable: 'Early or mild concerns', detail: 'Options aimed at preserving natural tooth and gum structure.' },
    { option: 'Restorative or surgical care', suitable: 'When clinically indicated', detail: 'Further treatment options explained after examination and imaging.' },
  ],
  steps: [
    { title: 'Discuss concerns', text: 'Review dental history, symptoms and questions at the start of the visit.' },
    { title: 'Examine & assess', text: 'A clinical exam identifies findings and any imaging required.' },
    { title: 'Review options', text: 'Suitable alternatives, timeframes and estimated fees are explained clearly.' },
    { title: 'Care & follow-up', text: 'Treatment and recommended aftercare are supported by follow-up reviews.' },
  ],
  faqs: defaultFAQs,
  image: IMAGES.clinicRoom,
})

export const getTreatmentDetail = (slug: string): TreatmentDetail =>
  detailBySlug[slug] ?? genericTreatment(titleFromSlug(slug))
