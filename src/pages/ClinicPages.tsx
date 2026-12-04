import { ArrowRight, ChevronRight, HeartPulse } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { BookButton, IllustrativeBadge, PageIntro } from '../components/UI'
import { articles, galleryImages } from '../data/clinicContent'
import { siteConfig } from '../siteConfig'
import { handleImageError, markImageLoaded } from '../utils/media'

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About This Sample"
        description={`Overview of the ${siteConfig.clinicName} website sample created by SKYON IT Solutions.`}
      />
      <main id="main-content">
        <PageIntro
          eyebrow="About this sample"
          title={
            <>
              A dental website template <em>for clinics.</em>
            </>
          }
          lead="This sample demonstrates how a dental practice can introduce its philosophy, treatment guides and contact details in a clean, readable layout."
          image="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=85"
        />
        <section className="section story-section">
          <div className="container story-grid">
            <div className="story-large-copy reveal">
              <span className="eyebrow">Sample overview</span>
              <h2>
                Designed to inform patients <em>without clutter.</em>
              </h2>
              <p>
                {siteConfig.clinicName} in {siteConfig.city} is a generic demonstration site built by SKYON IT Solutions. Every section can be tailored with a clinic’s own approved copy, clinical details, team profiles and photography.
              </p>
              <p>
                In live clinic deployments, placeholder address, hours and educational content are replaced with verified practice information prior to launch.
              </p>
              <blockquote>
                “Clear structure, accessible typography and straightforward navigation help patients find what they need quickly.”
                <cite>— {siteConfig.clinicName} Sample</cite>
              </blockquote>
            </div>
            <div className="story-aside reveal">
              <div className="story-stat">
                <strong>Responsive</strong>
                <span>formatted for desktop, tablet and mobile screens</span>
              </div>
              <div className="story-stat">
                <strong>Customisable</strong>
                <span>adaptable colours, copy and treatment pages</span>
              </div>
              <div className="story-stat">
                <strong>Clear layout</strong>
                <span>structured around treatments and contact details</span>
              </div>
            </div>
          </div>
        </section>
        <section className="outreach-section">
          <div className="container outreach-grid">
            <div>
              <span className="eyebrow eyebrow-light">SKYON IT Solutions</span>
              <h2>
                Ready to tailor this <em>for your clinic?</em>
              </h2>
              <p>
                Contact SKYON IT Solutions to adapt this sample layout with your practice branding, verified clinic information and preferred contact channels.
              </p>
              <BookButton>Contact SKYON</BookButton>
            </div>
            <div className="outreach-visual">
              <IllustrativeBadge />
              <span>
                <HeartPulse size={27} aria-hidden="true" />
              </span>
              <strong>Sample dental design.</strong>
              <small>Built by SKYON IT Solutions.</small>
            </div>
          </div>
        </section>
        <div className="centered-spacer">
          <Link className="underlined-link" to="/treatments">
            Explore sample treatment pages <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </main>
    </>
  )
}

export function GalleryPage() {
  return (
    <>
      <PageMeta title="Sample Gallery" description={`Illustrative photography gallery for ${siteConfig.clinicName}.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="Sample gallery"
          title={
            <>
              Illustrative clinic <em>photography.</em>
            </>
          }
          lead="An example gallery layout showing how clinic interior and consultation room photography can be presented."
        />
        <section className="section">
          <div className="container gallery-grid">
            {galleryImages.map(([image, alt], index) => (
              <figure className={`gallery-item gallery-item-${index + 1} image-skeleton`} key={alt}>
                <img src={image} alt={alt} loading="lazy" onLoad={markImageLoaded} onError={handleImageError} />
                <IllustrativeBadge />
                <figcaption>{alt}</figcaption>
              </figure>
            ))}
          </div>
          <p className="container results-note">
            All images shown on this page are illustrative stock photographs for website demonstration purposes only.
          </p>
        </section>
      </main>
    </>
  )
}

export function BlogPage() {
  const navigate = useNavigate()
  return (
    <>
      <PageMeta title="Dental Journal" description={`General patient education articles in the ${siteConfig.clinicName} sample.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="Patient education sample"
          title={
            <>
              Notes for a <em>dental visit.</em>
            </>
          }
          lead="General educational articles demonstrating how a clinic journal can explain everyday oral health topics."
        />
        <section className="section">
          <div className="container blog-grid blog-page-grid">
            {articles.map((article) => (
              <article className="blog-card" key={article.slug}>
                <button
                  className="blog-image blog-image-button image-skeleton"
                  type="button"
                  aria-label={`Read ${article.title}`}
                  onClick={() => navigate(`/blog/${article.slug}`)}
                >
                  <img src={article.image} alt="" loading="lazy" onLoad={markImageLoaded} onError={handleImageError} />
                  <IllustrativeBadge />
                  <span>{article.read}</span>
                </button>
                <div className="blog-content">
                  <span className="eyebrow">{article.category}</span>
                  <h3>
                    <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p>{article.deck}</p>
                  <Link className="read-link" to={`/blog/${article.slug}`}>
                    Read article <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}

export function BlogArticlePage() {
  const { slug = '' } = useParams()
  const article = articles.find((item) => item.slug === slug) ?? articles[0]

  return (
    <>
      <PageMeta title={article.title} description={article.deck} />
      <main id="main-content">
        <article className="article-page">
          <div className="container article-container">
            <div className="breadcrumbs">
              <Link to="/">Home</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <Link to="/blog">Journal</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span>{article.category}</span>
            </div>
            <span className="eyebrow">
              {article.category} · {article.read}
            </span>
            <h1>{article.title}</h1>
            <p className="article-deck">{article.deck}</p>
            <div className="article-hero-image-wrap image-skeleton">
              <img className="article-hero-image" src={article.image} alt="" fetchPriority="high" onLoad={markImageLoaded} onError={handleImageError} />
              <IllustrativeBadge />
            </div>
            <div className="article-body">
              {article.sections.map((section) => (
                <div key={section.heading}>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                </div>
              ))}
              <p>
                This article is for general educational demonstration only. Visit the <Link to="/contact">contact page</Link> to learn more about this sample website.
              </p>
              <BookButton>Book appointment</BookButton>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
