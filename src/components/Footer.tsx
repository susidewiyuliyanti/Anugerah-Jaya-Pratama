import React from 'react';
import { WHATSAPP_URL } from '../data';
import logoImg from '../assets/images/ajp_logo_anugerah_1796447247024.jpg';

interface FooterProps {
  brandName: string;
}

export const Footer: React.FC<FooterProps> = ({ brandName }) => {
  return (
    <footer id="contact" className="bg-slate-950 text-white border-t border-slate-800">
      {/* Pre-Footer Action Banner */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 py-12 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Siap Mulai Produksi Seragam & Makloon Anda?
            </h2>
            <p className="text-orange-100 text-sm sm:text-base max-w-2xl">
              Dapatkan konsultasi bahan, perhitungan estimasi biaya langsung, serta mockup desain 3D gratis hari ini.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              id="footer-cta-wa"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-sm shadow-xl transition-all"
            >
              <i className="fa-brands fa-whatsapp text-emerald-400 text-xl"></i>
              <span>Chat Whatsapp</span>
            </a>
            <a
              href="#maps-section"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-sm backdrop-blur-xs transition-all border border-white/30"
            >
              <i className="fa-solid fa-map-location-dot"></i>
              <span>Lihat Lokasi Workshop</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Body with Workshop Details & Google Maps Embed */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Workshop Address & Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <img
                src={logoImg}
                alt={`Logo ${brandName}`}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-xl object-cover shadow-md border border-slate-700 shrink-0"
              />
              <div>
                <span className="text-2xl font-black tracking-tight text-white block">
                  {brandName}
                </span>
                <span className="text-xs text-orange-400 font-bold uppercase tracking-wider">
                  Pusat Konveksi Makloon Bandung
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed">
              Pabrik konveksi dan jasa makloon pakaian terpercaya di Kota Bandung. Melayani pembuatan seragam kemeja PDH/PDL, kaos sablon, topi bordir, dan jaket custom dengan kualitas jahitan rapi, presisi, dan tepat waktu.
            </p>

            {/* Address & Operational Hours */}
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-orange-400 flex items-center justify-center shrink-0 border border-slate-800">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <div className="font-bold text-white text-xs uppercase tracking-wider text-orange-400">
                    Alamat Workshop & Kantor:
                  </div>
                  <div className="text-slate-300 mt-0.5">
                    Jl. Raya Baleendah No. 88, Kec. Baleendah, Bandung, Jawa Barat 40375 (Akses mobil & truk ekspedisi lancar)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-orange-400 flex items-center justify-center shrink-0 border border-slate-800">
                  <i className="fa-solid fa-clock"></i>
                </div>
                <div>
                  <div className="font-bold text-white text-xs uppercase tracking-wider text-orange-400">
                    Jam Operasional Produksi:
                  </div>
                  <div className="text-slate-300 mt-0.5">
                    Senin - Sabtu: 08.00 - 17.00 WIB <br />
                    <span className="text-slate-400 text-xs">Minggu: Libur (Konsultasi via WhatsApp tetap dilayani)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-emerald-400 flex items-center justify-center shrink-0 border border-slate-800">
                  <i className="fa-brands fa-whatsapp text-lg"></i>
                </div>
                <div>
                  <div className="font-bold text-white text-xs uppercase tracking-wider text-orange-400">
                    Kontak WhatsApp Resmi:
                  </div>
                  <div className="text-slate-300 mt-0.5">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 hover:text-emerald-300 font-bold"
                    >
                      Chat Whatsapp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-800"
              >
                <i className="fa-brands fa-whatsapp text-lg"></i>
              </a>
              <a
                href="#hero"
                title="Instagram"
                className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-800"
              >
                <i className="fa-brands fa-instagram text-lg"></i>
              </a>
              <a
                href="#hero"
                title="TikTok"
                className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-800"
              >
                <i className="fa-brands fa-tiktok text-lg"></i>
              </a>
              <a
                href="#hero"
                title="Facebook"
                className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-800"
              >
                <i className="fa-brands fa-facebook text-lg"></i>
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Embed strictly requested */}
          <div id="maps-section" className="lg:col-span-7 flex flex-col">
            <div className="bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-800 shadow-xl h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-map-location-dot text-orange-400 text-lg"></i>
                  <h3 className="text-base font-bold text-white">
                    Peta Lokasi Workshop & Kantor Baleendah, Bandung
                  </h3>
                </div>
                <span className="text-xs font-semibold text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md">
                  Baleendah, Bandung
                </span>
              </div>

              {/* Google Maps Iframe */}
              <div className="relative w-full h-[320px] sm:h-[380px] rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                <iframe
                  title="Peta Lokasi Workshop Konveksi Baleendah Bandung"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31677.348639735414!2d107.60424564478144!3d-7.009848523321527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68ea15a97bc355%3A0x401e8f1fc28c700!2sBaleendah%2C%20Bandung%20Regency%2C%20West%20Java!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 pt-2 border-t border-slate-800">
                <div className="flex items-center gap-1.5">
                  <i className="fa-solid fa-car text-orange-400"></i>
                  <span>Parkir luas & dapat diakses truk kargo ekspedisi JNE/J&T/Indah Cargo/Baraka</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Baleendah,+Bandung"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-400 hover:text-orange-300 font-bold flex items-center gap-1"
                >
                  Buka di Google Maps <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright notice */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-center sm:flex sm:justify-between text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {brandName} Konveksi Bandung. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="mt-4 sm:mt-0 flex justify-center gap-6">
            <span>Standar Makloon CMT & FOB</span>
            <span>Minimal Order 50 Pcs</span>
            <span>Garansi Tepat Waktu</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
