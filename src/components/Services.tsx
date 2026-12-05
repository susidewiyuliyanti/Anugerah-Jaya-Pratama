import React from 'react';
import { SERVICES, WHATSAPP_INTL } from '../data';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold text-orange-600 uppercase tracking-wider mb-3">
            <i className="fa-solid fa-layer-group"></i>
            <span>Layanan Unggulan Konveksi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            6 Layanan Produksi Garment & Makloon
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Kami siap memproduksi aneka busana seragam, pakaian santai, hingga aksesoris kepala dengan standar mutu distro dan ekspor.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const waServiceUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
              `Halo Konveksi Bandung, saya ingin konsultasi pemesanan layanan "${service.title}" (Minimal 50 Pcs). Mohon kirimkan estimasi harga dan pilihan bahan.`
            )}`;

            return (
              <div
                key={service.id}
                className="group relative bg-slate-50 hover:bg-white rounded-2xl p-7 border border-slate-200 hover:border-orange-500/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Icon and Min Order */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-xl bg-slate-900 text-orange-500 flex items-center justify-center text-2xl group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                      <i className={service.faIcon}></i>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-slate-200/80 text-slate-700">
                      <i className="fa-solid fa-box text-orange-500 mr-1.5 text-[10px]"></i>
                      Min. {service.minOrder}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <div className="mb-3">
                    <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
                      {service.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-1 group-hover:text-orange-600 transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Specifications List */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-slate-200/80">
                    <div className="text-xs font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                      <i className="fa-solid fa-circle-info text-orange-500 text-[10px]"></i>
                      <span>Keunggulan Produksi:</span>
                    </div>
                    {service.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2 text-xs text-slate-600">
                        <i className="fa-solid fa-check text-emerald-500 mt-0.5 text-[11px]"></i>
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <div className="text-xs text-slate-500">
                    <i className="fa-solid fa-clock mr-1 text-slate-400"></i>
                    <span>{service.leadTime}</span>
                  </div>
                  <a
                    href={waServiceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 group/btn"
                  >
                    <span>Konsultasi Produk</span>
                    <i className="fa-solid fa-arrow-right text-[11px] group-hover/btn:translate-x-1 transition-transform"></i>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
