import { ScrollProgressBar } from "@/components/motion-primitives"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Location } from "@/components/location"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsAppFab } from "@/components/whatsapp-fab"

export default function Home() {
  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Services />
        <Location />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
