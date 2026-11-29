import Preloader from './components/Preloader.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Courses from './components/Courses.jsx'
import WhyUs from './components/WhyUs.jsx'
import Workflow from './components/Workflow.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import ScrollFX from './components/ScrollFX.jsx'

export default function App() {
  return (
    <>
      <Preloader />
      <div className="ambient" aria-hidden="true"><i /><i /><i /></div>
      <Header />
      <main id="top" className="page">
        <Hero />
        <Courses />
        <WhyUs />
        <Workflow />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ScrollFX />
    </>
  )
}
