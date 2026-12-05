import React from 'react';
import { WHATSAPP_URL } from '../data';

interface HeroProps {
  brandName: string;
}

export const Hero: React.FC<HeroProps> = ({ brandName }) => {
  return (
    <section id="hero" className="relative bg-slate-900 text-white overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-800">
      {/* Subtle Background Pattern & Glow */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & 2 CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-semibold text-orange-400 shadow-xs">
              <i className="fa-solid fa-medal text-orange-400"></i>
              <span>Pusat Makloon & Garment Terpercaya di Kota Bandung</span>
            </div>

            {/* Main Headline requested by User */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[44px] font-black tracking-tight text-white leading-tight">
              <span className="text-orange-500 block mb-1">
                {brandName}
              </span>
              Konveksi Bandung | Terima Makloon Mulai 50 Pcs - Seragam, Kaos, Topi, Jaket - Jahitan Rapi & Tepat Waktu
            </h1>

            {/* Subtext description */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Solusi produsen garment tangan pertama untuk kebutuhan seragam kantor, instansi, clothing distro, dan komunitas. Dikerjakan penjahit berpengalaman dengan sistem QC ketat dan garansi pengerjaan tepat waktu.
            </p>

            {/* 2 CTAs strictly requested */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              {/* CTA 1: Chat Whatsapp */}
              <a
                id="hero-cta-whatsapp"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-base shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <i className="fa-brands fa-whatsapp text-2xl text-white"></i>
                <span>Chat Whatsapp</span>
              </a>

              {/* CTA 2: Lihat Katalog */}
              <a
                id="hero-cta-katalog"
                href="#portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-base border border-slate-700 hover:border-slate-600 hover:-translate-y-0.5 transition-all duration-200"
              >
                <i className="fa-solid fa-images text-orange-400"></i>
                <span>Lihat Katalog</span>
              </a>
            </div>

            {/* Quick Guarantees Strip */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div className="flex items-center gap-2.5">
                <i className="fa-solid fa-check-circle text-orange-400 text-lg"></i>
                <div>
                  <div className="text-xs font-bold text-white">Min. 50 Pcs</div>
                  <div className="text-[11px] text-slate-400">Order Fleksibel</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <i className="fa-solid fa-bolt text-orange-400 text-lg"></i>
                <div>
                  <div className="text-xs font-bold text-white">7 Hari Jadi</div>
                  <div className="text-[11px] text-slate-400">Proses Cepat</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <i className="fa-solid fa-palette text-orange-400 text-lg"></i>
                <div>
                  <div className="text-xs font-bold text-white">Gratis Desain</div>
                  <div className="text-[11px] text-slate-400">Mockup 3D Realistis</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <i className="fa-solid fa-box text-orange-400 text-lg"></i>
                <div>
                  <div className="text-xs font-bold text-white">Kirim Sample</div>
                  <div className="text-[11px] text-slate-400">Sebelum Produksi</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Feature Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Card */}
              <div className="bg-slate-800/90 rounded-2xl p-5 sm:p-6 border border-slate-700 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between pb-4 border-b border-slate-700/80 mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Workshop Bandung Aktif
                    </span>
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30">
                    Kapasitas 10.000 Pcs/Bln
                  </span>
                </div>

                {/* Hero Showcase Image */}
                <div className="relative rounded-xl overflow-hidden aspect-4/3 mb-5 group border border-slate-700">
                  <img
                    src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80"
                    alt="Workshop Konveksi Bandung"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-4">
                    <div className="inline-flex items-center gap-1.5 text-xs text-orange-400 font-bold mb-1">
                      <i className="fa-solid fa-location-dot"></i>
                      <span>Sentra Garment & Tekstil Bandung</span>
                    </div>
                    <p className="text-white font-bold text-sm sm:text-base leading-snug">
                      Spesialis Makloon Seragam, Kaos Distro, Topi Bordir, & Jaket Custom
                    </p>
                  </div>
                </div>

                {/* Micro Product Matrix */}
                <div className="grid grid-cols-4 gap-2 pt-1 text-center">
                  <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/60">
                    <i className="fa-solid fa-shirt text-orange-400 text-sm mb-1 block"></i>
                    <span className="text-[11px] font-medium text-slate-300 block">Kaos</span>
                    <span className="text-[10px] text-slate-500">Mulai 35rb</span>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/60">
                    <i className="fa-solid fa-user-tie text-orange-400 text-sm mb-1 block"></i>
                    <span className="text-[11px] font-medium text-slate-300 block">Seragam</span>
                    <span className="text-[10px] text-slate-500">Mulai 85rb</span>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/60">
                    <i className="fa-solid fa-hat-cowboy text-orange-400 text-sm mb-1 block"></i>
                    <span className="text-[11px] font-medium text-slate-300 block">Topi</span>
                    <span className="text-[10px] text-slate-500">Mulai 18rb</span>
                  </div>

                  <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/60">
                    <i className="fa-solid fa-vest text-orange-400 text-sm mb-1 block"></i>
                    <span className="text-[11px] font-medium text-slate-300 block">Jaket</span>
                    <span className="text-[10px] text-slate-500">Mulai 120rb</span>
                  </div>
                </div>

                {/* Live Order Consultation Strip */}
                <div className="mt-4 p-3 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <i className="fa-brands fa-whatsapp text-base"></i>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Butuh Estimasi Biaya Cepat?</div>
                      <div className="text-[11px] text-slate-400">Konsultasi bahan & kuantiti via WhatsApp</div>
                    </div>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-orange-400 hover:text-orange-300 flex items-center gap-1"
                  >
                    Tanya CS <i className="fa-solid fa-arrow-right text-[10px]"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
