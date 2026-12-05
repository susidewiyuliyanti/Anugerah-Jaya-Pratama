import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { PriceList } from './components/PriceList';
import { WhyUs } from './components/WhyUs';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BRAND_NAME } from './data';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar brandName={BRAND_NAME} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero brandName={BRAND_NAME} />

        {/* 6 Services Section */}
        <Services />

        {/* 12 Image Portfolio Section */}
        <Portfolio />

        {/* Price List Table & Simulator */}
        <PriceList />

        {/* Why Us (4 Key Points) */}
        <WhyUs />

        {/* Testimonials (3 Dummy Corporate Logos & Quotes) */}
        <Testimonials />
      </main>

      {/* Footer with Workshop Address & Google Maps Embed */}
      <Footer brandName={BRAND_NAME} />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp brandName={BRAND_NAME} />
    </div>
  );
}
