import React, { useState } from 'react';
import { PORTFOLIO_ITEMS, WHATSAPP_INTL } from '../data';
import { PortfolioItem } from '../types';

export const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'kaos' | 'seragam' | 'topi' | 'jaket'>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filterTabs = [
    { id: 'all', label: 'Semua Produk (12)', icon: 'fa-solid fa-border-all' },
    { id: 'kaos', label: 'Kaos & Polo (4)', icon: 'fa-solid fa-shirt' },
    { id: 'seragam', label: 'Seragam & Kemeja (3)', icon: 'fa-solid fa-user-tie' },
    { id: 'topi', label: 'Topi Bordir (3)', icon: 'fa-solid fa-hat-cowboy' },
    { id: 'jaket', label: 'Jaket & Hoodie (3)', icon: 'fa-solid fa-vest' },
  ];

  const filteredItems = activeTab === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="portfolio" className="py-20 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-bold text-orange-400 uppercase tracking-wider mb-3">
            <i className="fa-solid fa-images"></i>
            <span>Portofolio Hasil Produksi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Katalog 12 Portofolio Garment Bandung
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Bukti kualitas pengerjaan nyata pesanan klien korporasi, komunitas, institusi pendidikan, dan brand clothing distro.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              <i className={tab.icon}></i>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* 12 Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-slate-800/90 rounded-2xl overflow-hidden border border-slate-700 hover:border-orange-500/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container with Zoom & Badge */}
              <div
                className="relative aspect-4/3 overflow-hidden cursor-pointer bg-slate-950"
                onClick={() => setSelectedItem(item)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                
                {/* Category Pill */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-extrabold bg-slate-900/90 text-orange-400 border border-slate-700 backdrop-blur-xs">
                    {item.categoryLabel}
                  </span>
                </div>

                {/* Qty Pill */}
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-orange-500 text-white shadow-xs">
                    {item.qty}
                  </span>
                </div>

                {/* Hover overlay hint */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/40 backdrop-blur-2xs">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 text-slate-900 text-xs font-bold shadow-md">
                    <i className="fa-solid fa-magnifying-glass-plus text-orange-500"></i>
                    Lihat Detail
                  </span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                    <i className="fa-solid fa-building text-slate-500 text-[10px]"></i>
                    <span className="line-clamp-1">{item.client}</span>
                  </div>
                  <div className="mt-2.5 p-2 rounded-lg bg-slate-900/80 border border-slate-700/60 text-[11px] text-slate-300">
                    <span className="text-orange-400 font-semibold">Bahan: </span>
                    {item.material}
                  </div>
                </div>

                {/* Quick Order WA Link */}
                <div className="mt-4 pt-3 border-t border-slate-700/80 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Detail Spek
                  </button>
                  <a
                    href={`https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
                      `Halo Konveksi Bandung, saya tertarik memesan model seperti "${item.title}" (${item.material}). Bisa minta estimasi harga untuk 50+ pcs?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-600 text-white text-xs font-bold transition-colors"
                  >
                    <i className="fa-brands fa-whatsapp text-sm"></i>
                    <span>Pesan Model Ini</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal / Lightbox */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="bg-slate-900 rounded-2xl max-w-2xl w-full border border-slate-700 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-16/9 bg-slate-950">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-orange-500 transition-colors"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30">
                    {selectedItem.categoryLabel}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    Volume Produksi: <strong className="text-white">{selectedItem.qty}</strong>
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  {selectedItem.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedItem.description}
                </p>
                <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-xs space-y-1">
                  <div><strong className="text-orange-400">Klien / Pemesan:</strong> {selectedItem.client}</div>
                  <div><strong className="text-orange-400">Spesifikasi Material:</strong> {selectedItem.material}</div>
                  <div><strong className="text-orange-400">Minimal Order Ulang:</strong> Mulai 50 pcs</div>
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    Tutup
                  </button>
                  <a
                    href={`https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
                      `Halo Konveksi Bandung, saya ingin memesan produk seperti "${selectedItem.title}" (${selectedItem.material}) dengan kuantiti minimal 50 pcs. Mohon infonya.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-md shadow-orange-500/20"
                  >
                    <i className="fa-brands fa-whatsapp text-base"></i>
                    <span>Tanya Harga Model Ini via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
