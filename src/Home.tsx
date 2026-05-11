import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import FeaturedCompanies from "./components/FeaturedCompanies"
import Testimonials from "./components/Testimonials"
import CallToAction from "./components/CallToAction"
import ContactForm from "./components/ContactForm"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturedCompanies />
        <Testimonials />
        <CallToAction />
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <h2 className="section-title">Contacto</h2>
            <p className="section-subtitle">
              Tem alguma dúvida ou sugestão? Entre em contacto connosco.
            </p>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
