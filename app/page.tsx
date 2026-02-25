import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import ServicesSection from '@/components/services-section';
import CleaningFactsTicker from '@/components/cleaning-facts-ticker';
import HowItWorks from '@/components/how-it-works';
import Pricing from '@/components/pricing';
import Testimonials from '@/components/testimonials';
import AsFeaturedIn from '@/components/as-featured-in';
import FAQ from '@/components/faq';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ServicesSection />
      <CleaningFactsTicker />
      <HowItWorks />
      <AsFeaturedIn />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
