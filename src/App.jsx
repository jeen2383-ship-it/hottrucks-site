import Header from './components/Header.jsx'
import HeroBuilder from './components/HeroBuilder.jsx'
import GameSection from './components/GameSection.jsx'
import ServiceSection from './components/ServiceSection.jsx'
import AudienceSection from './components/AudienceSection.jsx'
import WhySection from './components/WhySection.jsx'
import ProblemSection from './components/ProblemSection.jsx'
import ReviewSection from './components/ReviewSection.jsx'
import MenuSection from './components/MenuSection.jsx'
import ProcessSection from './components/ProcessSection.jsx'
import TrustSection from './components/TrustSection.jsx'
import QuoteForm from './components/QuoteForm.jsx'
import Footer from './components/Footer.jsx'

function Card({ children }) {
  return <div className="rounded-[28px] overflow-hidden shadow-soft">{children}</div>
}

export default function App() {
  return (
    <div
      className="min-h-screen bg-sky"
      style={{
        backgroundImage: 'conic-gradient(#3DA9E0 25%, #2C99D6 0 50%, #3DA9E0 0 75%, #2C99D6 0)',
        backgroundSize: '72px 72px',
      }}
    >
      <Header />
      <HeroBuilder />
      <main className="mx-auto w-full max-w-[960px] px-3 sm:px-4 pb-6 space-y-4">
        <Card><GameSection /></Card>
        <Card><ServiceSection /></Card>
        <Card><AudienceSection /></Card>
        <Card><WhySection /></Card>
        <Card><ProblemSection /></Card>
        <Card><ReviewSection /></Card>
        <Card><MenuSection /></Card>
        <Card><ProcessSection /></Card>
        <Card><TrustSection /></Card>
        <Card><QuoteForm /></Card>
      </main>
      <div className="mx-auto w-full max-w-[960px] px-3 sm:px-4 pb-8">
        <div className="rounded-[28px] overflow-hidden">
          <Footer />
        </div>
      </div>
    </div>
  )
}
