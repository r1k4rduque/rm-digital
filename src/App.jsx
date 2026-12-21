import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import CoursesSection from './components/CoursesSection'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'
import WhatsAppFloatButton from './components/WhatsAppFloatButton'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <CoursesSection />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloatButton />
    </>
  )
}

export default App
