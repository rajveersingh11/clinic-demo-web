import { ArrowRight, BadgeCheck, ChevronRight, HeartPulse } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { BookButton, DoctorCard, PageIntro, ReviewCard } from '../components/UI'
import { useBooking } from '../context/BookingContext'
import { articles, doctors, galleryImages, reviews } from '../data/clinicContent'
import { siteConfig } from '../siteConfig'
import { handleImageError, markImageLoaded } from '../utils/media'

export function AboutPage() {
  return (
    <>
      <PageMeta title="About Our Clinic" description={`Learn about the people, values and community behind ${siteConfig.clinicName}.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="A little about us"
          title={
            <>
              Dentistry with room <em>for you.</em>
            </>
          }
          lead="We believe a good dental visit starts with listening. Our team brings modern clinical care and a more considered, human approach to every appointment."
          image="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=85"
        />
        <section className="section story-section">
          <div className="container story-grid">
            <div className="story-large-copy reveal">
              <span className="eyebrow">Our story</span>
              <h2>
                More than a clinic. <em>A place to feel at ease.</em>
              </h2>
              <p>
                For more than {siteConfig.yearsExperience}, we have been creating a different kind of dental experience in {siteConfig.city}. Not a rushed visit, not a list of procedures—just thoughtful people, clear conversations and care that respects your pace.
              </p>
              <p>
                Today, our multidisciplinary team combines specialist expertise with digital tools that support careful decisions. We explain what we see, share your choices and make sure you have time to think.
              </p>
              <blockquote>
                “You should always know what we’re doing, why we’re doing it, and what your choices are.”
                <cite>— The team at {siteConfig.clinicName}</cite>
              </blockquote>
            </div>
            <div className="story-aside reveal">
              <div className="story-stat">
                <strong>{siteConfig.specialists}</strong>
                <span>specialists, sharing one standard of care</span>
              </div>
              <div className="story-stat">
                <strong>7 days</strong>
                <span>to fit dental care into real life</span>
              </div>
              <div className="story-stat">
                <strong>One plan</strong>
                <span>built around your needs, not a template</span>
              </div>
            </div>
          </div>
        </section>
        <section className="outreach-section">
          <div className="container outreach-grid">
            <div>
              <span className="eyebrow eyebrow-light">Beyond our walls</span>
              <h2>
                Showing up for our <em>community.</em>
              </h2>
              <p>
                Healthy smiles start with access to clear information. Our team takes part in local oral-health education and community outreach—sharing practical guidance with families, schools and neighbours.
              </p>
              <BookButton>Meet our team</BookButton>
            </div>
            <div className="outreach-visual">
              <span>
                <HeartPulse size={27} aria-hidden="true" />
              </span>
              <strong>Care is a conversation.</strong>
              <small>In the clinic and out in our community.</small>
            </div>
          </div>
        </section>
        <div className="centered-spacer">
          <Link className="underlined-link" to="/doctors">
            Meet the people behind your care <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </main>
    </>
  )
}

export function DoctorsPage() {
  return (
    <>
      <PageMeta title="Our Doctors" description={`Meet the dental specialists at ${siteConfig.clinicName} in ${siteConfig.city}.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="People who care for people"
          title={
            <>
              Meet your <em>dental team.</em>
            </>
          }
          lead="Our specialists bring different experience to one shared promise: to listen, explain and help you feel comfortable."
        />
        <section className="section">
          <div className="container doctor-grid">
            {doctors.map((doctor) => (
              <DoctorCard doctor={doctor} key={doctor.slug} />
            ))}
          </div>
        </section>
      </main>
    </>
  )
}

export function DoctorProfilePage() {
  const { slug = '' } = useParams()
  const doctor = doctors.find((item) => item.slug === slug) ?? doctors[0]
  const { openBooking } = useBooking()

  return (
    <>
      <PageMeta
        title={doctor.name}
        description={`${doctor.name}, ${doctor.degree} at ${siteConfig.clinicName}. Learn about their specialties and approach to care.`}
      />
      <main id="main-content">
        <section className="doctor-profile-hero">
          <div className="container doctor-profile-grid">
            <div className="doctor-profile-image image-skeleton">
              <img src={doctor.image} alt={`Portrait of ${doctor.name}`} fetchPriority="high" onLoad={markImageLoaded} onError={handleImageError} />
            </div>
            <div className="doctor-profile-copy">
              <div className="breadcrumbs">
                <Link to="/">Home</Link>
                <ChevronRight size={13} aria-hidden="true" />
                <Link to="/doctors">Doctors</Link>
                <ChevronRight size={13} aria-hidden="true" />
                <span>{doctor.name}</span>
              </div>
              <span className="eyebrow">{doctor.degree}</span>
              <h1>{doctor.name}</h1>
              <p className="doctor-role">{doctor.specialty}</p>
              <p>
                Dr. {doctor.name.split(' ').slice(1).join(' ')} brings specialist training and a thoughtful approach to patient care. Each consultation begins with understanding what matters to you and making sure every option is clear.
              </p>
              <div className="doctor-credential">
                <BadgeCheck size={19} aria-hidden="true" />
                <span>
                  DCI Registration No. <strong>{doctor.reg}</strong>
                </span>
              </div>
              <button type="button" className="button button-primary" onClick={openBooking}>
                Book with {doctor.name.split(' ')[1]} <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
        <section className="section doctor-details">
          <div className="container doctor-details-grid">
            <div>
              <span className="eyebrow">A personal philosophy</span>
              <blockquote className="doctor-quote">“{doctor.quote}”</blockquote>
              <p className="doctor-quote-by">— {doctor.name}</p>
            </div>
            <div className="doctor-facts">
              <div>
                <span className="eyebrow">Special interests</span>
                <strong>{doctor.specialty}</strong>
              </div>
              <div>
                <span className="eyebrow">Professional memberships</span>
                <strong>{doctor.memberships}</strong>
              </div>
              <div>
                <span className="eyebrow">Consultation hours</span>
                <strong>By appointment · {siteConfig.hours}</strong>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export function ReviewsPage() {
  return (
    <>
      <PageMeta title="Patient Reviews" description={`Read patient experiences and Google reviews for ${siteConfig.clinicName}.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="Kind words from our community"
          title={
            <>
              Care that feels <em>different.</em>
            </>
          }
          lead="Every patient’s experience is their own. Here are a few notes shared by people who have visited our clinic."
        />
        <section className="section">
          <div className="container rating-large">
            <strong>{siteConfig.googleRating}</strong>
            <span className="review-stars" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            <small>Google rating from {siteConfig.reviewCount} verified reviews</small>
          </div>
          <div className="container reviews-grid reviews-page-grid">
            {reviews.map((review) => (
              <ReviewCard review={review} key={review.name} />
            ))}
          </div>
          <div className="container centered-spacer">
            <p className="results-note">Patient experiences are personal and individual. Your experience may be different.</p>
            <BookButton>Plan your first visit</BookButton>
          </div>
        </section>
      </main>
    </>
  )
}

export function GalleryPage() {
  return (
    <>
      <PageMeta title="Clinic Gallery" description={`Explore the people and spaces at ${siteConfig.clinicName}.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="A look around"
          title={
            <>
              A little look at <em>our place.</em>
            </>
          }
          lead="A welcoming space, a thoughtful team and the details that make a visit feel easier."
        />
        <section className="section">
          <div className="container gallery-grid">
            {galleryImages.map(([image, alt], index) => (
              <figure className={`gallery-item gallery-item-${index + 1} image-skeleton`} key={alt}>
                <img src={image} alt={alt} loading="lazy" onLoad={markImageLoaded} onError={handleImageError} />
                <figcaption>{alt}</figcaption>
              </figure>
            ))}
          </div>
          <p className="container results-note">
            Before-and-after images are shown only with patient consent. Results vary from person to person and depend on individual clinical factors.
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
      <PageMeta title="Dental Journal" description={`Clear, helpful dental advice from the team at ${siteConfig.clinicName}.`} />
      <main id="main-content">
        <PageIntro
          eyebrow="A little more clarity"
          title={
            <>
              Notes for your <em>next visit.</em>
            </>
          }
          lead="Helpful, honest answers from our dental team. No jargon, just what you need to know."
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
            <img className="article-hero-image" src={article.image} alt="" fetchPriority="high" onError={handleImageError} />
            <div className="article-body">
              {article.sections.map((section) => (
                <div key={section.heading}>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                </div>
              ))}
              <p>
                If you would like advice about your own dental health, <Link to="/contact">get in touch with our team</Link> or book a consultation.
              </p>
              <BookButton>Book a consultation</BookButton>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
