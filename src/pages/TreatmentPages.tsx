import {
  ArrowRight,
  Bone,
  Check,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Smile,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { AssessmentLink, BookButton, FAQ, IllustrativeBadge, PageIntro } from '../components/UI'
import { getTreatmentDetail, treatments } from '../data/treatments'
import { siteConfig } from '../siteConfig'
import { handleImageError, markImageLoaded } from '../utils/media'

export function TreatmentsPage() {
  return (
    <>
      <PageMeta
        title="Dental Treatments"
        description={`Explore general dental treatment information in this ${siteConfig.clinicName} sample for ${siteConfig.city}.`}
      />
      <main id="main-content">
        <PageIntro
          eyebrow="Sample treatment directory"
          title={
            <>
              General dental <em>treatments.</em>
            </>
          }
          lead="Explore general treatment pages included in this sample website to see how procedures, options and FAQs are structured."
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
  const treatment = getTreatmentDetail(slug)
  const faqs = treatment.faqs

  return (
    <>
      <PageMeta
        title={`${treatment.title} in ${siteConfig.city}`}
        description={`General information about ${treatment.title.toLowerCase()} in this ${siteConfig.clinicName} sample website.`}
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
              <span className="eyebrow">General treatment guide</span>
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
                <BookButton>Book appointment</BookButton>
                <AssessmentLink>Contact SKYON</AssessmentLink>
              </div>
            </div>
            <div className="treatment-hero-photo image-skeleton">
              <img
                src={treatment.image}
                alt={`Illustrative photograph for ${treatment.title}`}
                fetchPriority="high"
                onLoad={markImageLoaded}
                onError={handleImageError}
              />
              <IllustrativeBadge />
              <div className="treatment-photo-tag">
                <ShieldCheck size={17} aria-hidden="true" />
                <span>General treatment overview</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section options-section">
          <div className="container">
            <div className="section-heading reveal">
              <span className="eyebrow">Treatment options</span>
              <h2>
                Comparing common <em>approaches.</em>
              </h2>
              <p>A dentist evaluates clinical suitability and explains available options before care begins.</p>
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
                <h3>When should a tooth be checked?</h3>
                <p>These signs can have different causes. Only a clinical examination can identify the underlying issue.</p>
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
                <h3>General milestones for growing smiles</h3>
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
              <span className="eyebrow eyebrow-light">Typical care pathway</span>
              <h2>
                General steps, <em>one stage at a time.</em>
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

        <section className="faq-section">
          <div className="container faq-grid">
            <div className="faq-intro reveal">
              <span className="eyebrow">Common questions</span>
              <h2>
                Frequently asked <em>questions.</em>
              </h2>
              <p>General educational answers shown as part of this sample dental website layout.</p>
              <BookButton>Book appointment</BookButton>
            </div>
            <FAQ items={faqs} />
          </div>
        </section>

        <section className="related-section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Explore more</span>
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
