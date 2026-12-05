import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ReadyStockPreview } from './components/ReadyStockPreview';
import { ReadyStockPage } from './components/ReadyStockPage';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { PriceList } from './components/PriceList';
import { WhyUs } from './components/WhyUs';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BRAND_NAME } from './data';

export default function App() {
  const [activePage, setActivePage] = useState<'home' | 'ready-stock'>('home');

  const handleNavigatePage = (page: 'home' | 'ready-stock', hash?: string) => {
    setActivePage(page);
    if (page === 'ready-stock') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (hash) {
      setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        brandName={BRAND_NAME}
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
      />

      {/* Main Content */}
      <main className="flex-1">
        {activePage === 'ready-stock' ? (
          <ReadyStockPage onBackHome={() => handleNavigatePage('home', '#hero')} />
        ) : (
          <>
            {/* Hero Section */}
            <Hero brandName={BRAND_NAME} />

            {/* Ready Stock Highlight Section (NIKE 5.000 Pcs & ADIDAS 5.000 Pcs) */}
            <ReadyStockPreview onOpenReadyStockPage={() => handleNavigatePage('ready-stock')} />

            {/* 6 Services Section */}
            <Services />

            {/* 12 Image Portfolio Section */}
            <Portfolio />

            {/* Price List Table & Simulator */}
            <PriceList />

            {/* Why Us (4 Key Points) */}
            <WhyUs />

            {/* Testimonials */}
            <Testimonials />
          </>
        )}
      </main>

      {/* Footer with Workshop Address & Google Maps Embed */}
      <Footer brandName={BRAND_NAME} />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp brandName={BRAND_NAME} />
    </div>
  );
}
