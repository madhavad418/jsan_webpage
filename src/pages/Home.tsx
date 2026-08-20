import Header from '../components/Header'
import Hero from '../components/Hero'
import OurServices from '../components/OurServices'
import Methodology from '../components/Methodology'
import WorldwideNetwork from '../components/WorldwideNetwork'
import WhyChooseJSAN from '../components/WhyChooseJSAN'
import IndustriesStrip from '../components/IndustriesStrip'
import InsightsTeaser from '../components/InsightsTeaser'
// import Contact from '../components/Contact' // re-enable with the <Contact /> block below
import Footer from '../components/Footer'
import MobileNav from '../components/MobileNav'
import Chatbot from '../components/Chatbot'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <OurServices />
        <Methodology />
        <WorldwideNetwork />
        <WhyChooseJSAN />
        <IndustriesStrip />
        <InsightsTeaser />
        {/* <Contact /> */}
      </main>
      <Footer />
      <MobileNav />
      <Chatbot />
    </div>
  )
}
