import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import BeforeAfter from '@/components/BeforeAfter';
import Process from '@/components/Process';
import Reviews from '@/components/Reviews';
import About from '@/components/About';
import QuoteForm from '@/components/QuoteForm';
import Contact from '@/components/Contact';
import ServiceArea from '@/components/ServiceArea';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <WhyChooseUs />
      <BeforeAfter />
      <Process />
      <Reviews />
      <About />
      <QuoteForm />
      <Contact />
      <ServiceArea />
      <Footer />
      <FloatingCTA />
    </main>
  );
}
