import React from 'react';
import { TESTIMONIALS } from '../data';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 border border-orange-200 text-xs font-bold text-orange-700 uppercase tracking-wider mb-3">
            <i className="fa-solid fa-quote-left"></i>
            <span>Testimoni Klien</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Dipercaya Perusahaan & Institusi Nasional
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Berikut ulasan langsung dari procurement officer, pimpinan divisi, dan founder brand yang telah mempercayakan produksi garment kepada kami.
          </p>
        </div>

        {/* 3 Dummy Company Logos Strip */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs mb-12">
          <div className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
            3 Mitra Perusahaan & Pelanggan Korporat
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
            {TESTIMONIALS.map((item) => (
              <div key={`logo-${item.id}`} className="flex items-center justify-center gap-3.5 p-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 text-orange-500 flex items-center justify-center text-xl shadow-xs">
                  <i className={item.logoIcon}></i>
                </div>
                <div className="text-left">
                  <div className="font-black tracking-wider text-slate-900 text-sm">
                    {item.logoText}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                    {item.logoSubtext}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Detailed Testimonial Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* 5 Stars Rating */}
                <div className="flex items-center gap-1 text-amber-400 mb-4 text-sm">
                  {[...Array(item.rating)].map((_, i) => (
                    <i key={i} className="fa-solid fa-star"></i>
                  ))}
                  <span className="text-xs font-bold text-slate-700 ml-1.5">5.0 / 5.0</span>
                </div>

                {/* Quote */}
                <p className="text-sm text-slate-600 italic leading-relaxed mb-6">
                  "{item.quote}"
                </p>
              </div>

              <div>
                {/* Order Tag */}
                <div className="p-2.5 rounded-lg bg-orange-50 text-orange-800 text-xs font-medium border border-orange-200/60 mb-5">
                  <i className="fa-solid fa-cart-flatbed text-orange-500 mr-1.5"></i>
                  <span>{item.orderInfo}</span>
                </div>

                {/* Client Bio */}
                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs uppercase">
                    {item.clientName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm">
                      {item.clientName}
                    </div>
                    <div className="text-xs text-slate-500">
                      {item.role} &bull; <span className="font-semibold text-slate-700">{item.companyName}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
