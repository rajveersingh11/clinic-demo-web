import {
  ArrowRight,
  Bone,
  Check,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Smile,
  Sparkles,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { AssessmentLink, BookButton, FAQ, PageIntro } from '../components/UI'
import { useBooking } from '../context/BookingContext'
import { getTreatmentDetail, treatments } from '../data/treatments'
import { siteConfig } from '../siteConfig'
import { handleImageError, markImageLoaded } from '../utils/media'

export function TreatmentsPage() {
  return (
    <>
      <PageMeta
        title="Dental Treatments"
        description={`Explore dental treatments and specialist care at ${siteConfig.clinicName} in ${siteConfig.city}.`}
      />
      <main id="main-content">
        <PageIntro
          eyebrow="Care for every kind of smile"
          title={
            <>
              Thoughtful care, for <em>every smile.</em>
            </>
          }
          lead="Explore our treatments, meet the specialists who provide them and find the next step that feels right for you."
        />
        <section className="section all-treatments-section">
          <div className="container all-treatments-grid">
            {treatments.map((item) => {
              const Icon = item.icon
              return (
                <Link className="service-card" to={`/treatments/${item.slug}`} key={item.slug}>
                  <span className="service-icon">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.line}</p>
                  <span className="card-arrow">
                    <ArrowRight size={17} aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
          </div>
        </section>
      </main>
    </>
  )
}

export function TreatmentDetailPage() {
  const { slug = '' } = useParams()
  const { openBooking } = useBooking()
  const treatment = getTreatmentDetail(slug)
  const faqs = treatment.faqs

  return (
    <>
      <PageMeta
        title={`${treatment.title} in ${siteConfig.city}`}
        description={`${treatment.title.toLowerCase()} at ${siteConfig.clinicName}. Explore your options, treatment steps and estimated cost range. Book a consultation in ${siteConfig.city}.`}
        faqs={faqs}
      />
      <main id="main-content">
        <section className="treatment-hero">
          <div className="container treatment-hero-grid">
            <div className="treatment-hero-copy">
              <div className="breadcrumbs">
                <Link to="/">Home</Link>
                <ChevronRight size={13} aria-hidden="true" />
                <Link to="/treatments">Treatments</Link>
                <ChevronRight size={13} aria-hidden="true" />
                <span>{treatment.title}</span>
              </div>
              <span className="eyebrow">Thoughtful specialist care</span>
              <h1>
                {treatment.title} in {siteConfig.city}
              </h1>
              <p>{treatment.intro}</p>
              <div className="treatment-benefits">
                {treatment.benefits.map((benefit) => (
                  <span key={benefit}>
                    <Check size={15} aria-hidden="true" />
                    {benefit}
                  </span>
                ))}
              </div>
              <div className="hero-actions">
                <BookButton>Book a consultation</BookButton>
                <AssessmentLink>Free smile assessment</AssessmentLink>
              </div>
            </div>
            <div className="treatment-hero-photo image-skeleton">
              <img
                src={treatment.image}
                alt={`${treatment.title} care at a modern dental clinic`}
                fetchPriority="high"
                onLoad={markImageLoaded}
                onError={handleImageError}
              />
              <div className="treatment-photo-tag">
                <ShieldCheck size={17} aria-hidden="true" />
                <span>Clear options, no pressure</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section options-section">
          <div className="container">
            <div className="section-heading reveal">
              <span className="eyebrow">Your options</span>
              <h2>
                There’s more than <em>one way forward.</em>
              </h2>
              <p>We’ll talk through what is suitable for you and explain the details before you decide.</p>
            </div>
            {slug === 'dental-implants' && (
              <div className="implant-anatomy reveal">
                <div className="anatomy-part">
                  <span className="anatomy-crown">
                    <Smile size={25} aria-hidden="true" />
                  </span>
                  <strong>Custom crown</strong>
                  <small>The visible replacement tooth</small>
                </div>
                <div className="anatomy-connector" />
                <div className="anatomy-part">
                  <span className="anatomy-abutment">
                    <Bone size={23} aria-hidden="true" />
                  </span>
                  <strong>Abutment</strong>
                  <small>Connects crown to implant</small>
                </div>
                <div className="anatomy-connector" />
                <div className="anatomy-part">
                  <span className="anatomy-implant">
                    <Bone size={24} aria-hidden="true" />
                  </span>
                  <strong>Implant</strong>
                  <small>Small support in the jaw</small>
                </div>
              </div>
            )}
            {slug === 'root-canal' && (
              <div className="signs-box reveal">
                <h3>When should I get a tooth checked?</h3>
                <p>These signs can have different causes. If something feels unusual, an examination can help you understand what is happening.</p>
                <div>
                  {['Persistent toothache', 'Sensitivity to heat or cold', 'Pain while chewing', 'Swelling or tenderness near a tooth'].map((sign) => (
                    <span key={sign}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      {sign}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {slug === 'kids-dentistry' && (
              <div className="age-roadmap reveal">
                <h3>A little roadmap for growing smiles</h3>
                <div>
                  {[
                    ['6–12 months', 'First visit & gentle introductions'],
                    ['2–5 years', 'Brushing habits & baby teeth'],
                    ['6–9 years', 'New adult teeth & prevention'],
                    ['10–14 years', 'Bite changes & growing confidence'],
                  ].map(([age, text], index) => (
                    <div className={`age-step age-step-${index + 1}`} key={age}>
                      <span>{age}</span>
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {slug === 'cosmetic-dentistry' && (
              <div className="trial-smile reveal">
                <span className="trial-icon">
                  <Sparkles size={24} aria-hidden="true" />
                </span>
                <div>
                  <span className="eyebrow">Digital Smile Design</span>
                  <h3>Meet your Trial Smile.</h3>
                  <p>
                    A digital preview can help you picture a proposed design before treatment. Your dentist will explain the plan and its limitations so you can make an informed choice.
                  </p>
                </div>
              </div>
            )}
            <div className="comparison-table-wrap reveal">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Option</th>
                    <th>May suit</th>
                    <th>What to know</th>
                  </tr>
                </thead>
                <tbody>
                  {treatment.options.map((option) => (
                    <tr key={option.option}>
                      <th scope="row">{option.option}</th>
                      <td>{option.suitable}</td>
                      <td>{option.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="process-section">
          <div className="container">
            <div className="section-heading reveal">
              <span className="eyebrow eyebrow-light">One step at a time</span>
              <h2>
                A clear path, <em>from first visit.</em>
              </h2>
            </div>
            <div className="process-grid">
              {treatment.steps.map((step, index) => (
                <article className="process-card reveal" key={step.title}>
                  <span className="process-number">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pricing-section">
          <div className="container">
            <div className="section-heading section-heading-row reveal">
              <div>
                <span className="eyebrow">Planning with clarity</span>
                <h2>
                  Understand your <em>options and costs.</em>
                </h2>
              </div>
              <p>Final fees depend on your examination and treatment plan. We’ll always explain the estimated cost range before care begins.</p>
            </div>
            <div className="pricing-grid">
              {treatment.prices.map((price) => (
                <article className="price-card reveal" key={price.name}>
                  <span className="eyebrow">{price.name}</span>
                  <strong>{price.from}</strong>
                  <p>{price.note}</p>
                  <span className="emi-badge">
                    <CheckCircle2 size={14} aria-hidden="true" /> 0% EMI options available
                  </span>
                  <button type="button" className="price-link" onClick={openBooking}>
                    Discuss your options <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
            <p className="pricing-disclaimer">
              All fees shown are placeholders and represent an estimated cost range only. A written estimate is provided after examination.
            </p>
          </div>
        </section>

        <section className="faq-section">
          <div className="container faq-grid">
            <div className="faq-intro reveal">
              <span className="eyebrow">Good questions</span>
              <h2>
                Answers before <em>you ask.</em>
              </h2>
              <p>Still wondering about something? Our team is happy to help you find a clear answer.</p>
              <BookButton>Talk to our team</BookButton>
            </div>
            <FAQ items={faqs} />
          </div>
        </section>

        <section className="related-section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">You may also want to explore</span>
              <h2>
                Related <em>treatments.</em>
              </h2>
            </div>
            <div className="related-grid">
              {treatments
                .filter((item) => item.slug !== slug)
                .slice(0, 4)
                .map((item) => (
                  <Link className="related-card" to={`/treatments/${item.slug}`} key={item.slug}>
                    <span>{item.title}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
