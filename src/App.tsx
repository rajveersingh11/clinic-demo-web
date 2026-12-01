import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import { BookingModal } from './components/BookingModal'
import { Footer, Header, MobileBar, WhatsAppFloat } from './components/Layout'
import { BookingProvider } from './context/BookingContext'
import {
  AboutPage,
  BlogArticlePage,
  BlogPage,
  DoctorProfilePage,
  DoctorsPage,
  GalleryPage,
  ReviewsPage,
} from './pages/ClinicPages'
import { HomePage } from './pages/HomePage'
import { TreatmentDetailPage, TreatmentsPage } from './pages/TreatmentPages'
import {
  ContactPage,
  EmergencyPage,
  LegalPage,
  NotFoundPage,
  PricingPage,
  ThankYouPage,
  VirtualTourPage,
} from './pages/UtilityPages'

function AppContent() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }

    const targets = document.querySelectorAll<HTMLElement>('.reveal')
    if (!('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }),
      { threshold: 0.12 },
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [location.pathname, location.hash])

  return (
    <BookingProvider>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/doctors/:slug" element={<DoctorProfilePage />} />
        <Route path="/treatments" element={<TreatmentsPage />} />
        <Route path="/treatments/:slug" element={<TreatmentDetailPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogArticlePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/emergency-dentist" element={<EmergencyPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/virtual-tour" element={<VirtualTourPage />} />
        <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
        <Route path="/terms" element={<LegalPage type="terms" />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <MobileBar />
      <WhatsAppFloat />
      <BookingModal />
    </BookingProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppContent />
    </BrowserRouter>
  )
}
