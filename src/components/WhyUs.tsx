import React from 'react';
import { WHY_US, WHATSAPP_URL } from '../data';

export const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-bold text-orange-600 uppercase tracking-wider mb-3">
            <i className="fa-solid fa-shield-halved"></i>
            <span>Kenapa Memilih Kami</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            4 Alasan Kenapa Klien Percaya Konveksi Bandung Kami
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Komitmen kami adalah memberikan hasil jahitan yang presisi, bahan berkualitas, dan pelayanan transparan tanpa kompromi.
          </p>
        </div>

        {/* 4 Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {WHY_US.map((point, index) => (
            <div
              key={point.id}
              className="bg-slate-50 hover:bg-white rounded-2xl p-7 border border-slate-200 hover:border-orange-500/40 hover:shadow-xl transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                {/* Number Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-slate-900 text-orange-500 flex items-center justify-center text-2xl group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                    <i className={point.faIcon}></i>
                  </div>
                  <span className="text-3xl font-black text-slate-200 group-hover:text-orange-200 transition-colors">
                    0{index + 1}
                  </span>
                </div>

                {/* Title & Highlight */}
                <h3 className="text-xl font-extrabold text-slate-900 mb-1 group-hover:text-orange-600 transition-colors">
                  {point.title}
                </h3>
                <div className="text-xs font-bold text-orange-600 mb-3">
                  {point.highlight}
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed">
                  {point.description}
                </p>
              </div>

              {/* Sub guarantee tag */}
              <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center gap-2 text-xs font-semibold text-slate-700">
                <i className="fa-solid fa-circle-check text-emerald-500"></i>
                <span>Garansi Resmi Konveksi</span>
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance Banner */}
        <div className="bg-slate-900 rounded-2xl p-8 sm:p-10 text-white relative overflow-hidden border border-slate-800">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div>
              <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                Langsung Dari Tangan Pertama
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Punya Konsep Desain Sendiri Atau Butuh Konsultasi Bahan?
              </h3>
              <p className="text-sm text-slate-300 mt-2 max-w-2xl">
                Kirimkan file logo, sketsa kasar, atau referensi model yang Anda inginkan. Tim kami akan bantu hitung kebutuhan bahan dan buatkan mockup 3D gratis.
              </p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap px-8 py-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm shadow-lg shadow-orange-500/25 transition-all duration-200 flex items-center gap-2.5"
            >
              <i className="fa-brands fa-whatsapp text-xl"></i>
              <span>Konsultasikan Desain Gratis</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
