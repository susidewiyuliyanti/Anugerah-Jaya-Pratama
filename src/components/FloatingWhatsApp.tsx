import React, { useState } from 'react';
import { WHATSAPP_INTL } from '../data';

interface FloatingWhatsAppProps {
  brandName: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ brandName }) => {
  const [isOpen, setIsOpen] = useState(false);

  const quickMessages = [
    {
      title: 'Tanya Pricelist & Katalog',
      text: 'Halo CS, saya ingin minta pricelist lengkap dan katalog produk terbaru (Min 50 pcs).',
    },
    {
      title: 'Konsultasi Makloon & Bahan',
      text: 'Halo CS, saya punya rencana produksi seragam/kaos. Ingin tanya pilihan bahan dan estimasi pengerjaan.',
    },
    {
      title: 'Kirim Desain Mockup Gratis',
      text: 'Halo CS, saya sudah punya sketsa/logo. Mau minta bantuan buatkan mockup 3D gratis untuk konveksi.',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Quick Chat Popup Modal */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-slate-900 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xl">
                  <i className="fa-brands fa-whatsapp"></i>
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-slate-900 rounded-full"></span>
              </div>
              <div>
                <div className="font-bold text-sm leading-tight">{brandName} CS</div>
                <div className="text-[11px] text-emerald-400 font-medium">Online &bull; Respon Cepat (08.00 - 17.00)</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1"
              aria-label="Tutup chat WhatsApp"
            >
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-slate-50 space-y-3">
            <div className="bg-white p-3 rounded-xl rounded-tl-xs shadow-xs border border-slate-200 text-xs text-slate-700 leading-relaxed">
              Halo! Selamat datang di <strong>{brandName}</strong> Konveksi Bandung. Ada yang bisa kami bantu seputar pesanan seragam, kaos, topi, atau jaket (min. 50 pcs)?
            </div>

            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Pilih Topik Chat Cepat:
            </div>

            <div className="space-y-2">
              {quickMessages.map((msg, index) => (
                <a
                  key={index}
                  href={`https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(msg.text)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-2.5 rounded-xl bg-white hover:bg-emerald-50 text-slate-800 hover:text-emerald-700 text-xs font-semibold border border-slate-200 hover:border-emerald-300 shadow-2xs transition-all flex items-center justify-between group"
                >
                  <span>{msg.title}</span>
                  <i className="fa-solid fa-chevron-right text-[10px] text-slate-400 group-hover:text-emerald-600"></i>
                </a>
              ))}
            </div>

            <div className="pt-2 text-center">
              <a
                href={`https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent('Halo Konveksi Bandung, saya ingin konsultasi pemesanan konveksi.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                <i className="fa-brands fa-whatsapp text-base"></i>
                <span>Chat Whatsapp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <div className="flex items-center gap-3">
        {/* Tooltip hint on desktop */}
        {!isOpen && (
          <div className="hidden sm:flex items-center bg-slate-900 text-white text-xs font-bold px-3.5 py-2 rounded-full shadow-lg border border-slate-700 pointer-events-none">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-2"></span>
            <span>Chat CS Konveksi Sekarang</span>
          </div>
        )}

        <button
          id="floating-whatsapp-btn"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="relative group w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl hover:shadow-emerald-500/50 hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-hidden"
          aria-label="Kontak WhatsApp Konveksi Bandung"
        >
          {/* Pulsing ring */}
          <span className="absolute -inset-1 rounded-full bg-emerald-500 opacity-40 animate-ping -z-10"></span>
          
          <i className={`fa-brands fa-whatsapp text-3xl sm:text-4xl text-white ${isOpen ? 'scale-90' : ''}`}></i>

          {/* Unread badge count */}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-orange-500 text-white font-black text-[10px] flex items-center justify-center shadow-md border-2 border-white">
              1
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
