import React, { useState } from 'react';
import { WHATSAPP_URL } from '../data';
import logoImg from '../assets/images/ajp_logo_anugerah_1796447247024.jpg';

interface NavbarProps {
  brandName: string;
}

export const Navbar: React.FC<NavbarProps> = ({ brandName }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Beranda', href: '#hero' },
    { label: 'Layanan', href: '#services' },
    { label: 'Portofolio', href: '#portfolio' },
    { label: 'Daftar Harga', href: '#pricing' },
    { label: 'Keunggulan', href: '#why-us' },
    { label: 'Testimoni', href: '#testimonials' },
    { label: 'Lokasi & Workshop', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-orange-500 text-white">
              Vendor Langsung
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span>Konveksi Bandung Garment & Makloon Tangan Pertama &bull; Min. Order 50 Pcs</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:inline text-slate-300">
              <i className="fa-solid fa-clock text-orange-400 mr-1.5"></i>
              Senin - Sabtu: 08.00 - 17.00 WIB
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 font-medium flex items-center gap-1.5 transition-colors"
            >
              <i className="fa-brands fa-whatsapp text-emerald-400"></i>
              <span>Chat Whatsapp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <a href="#hero" className="flex items-center gap-3 group">
              <img
                src={logoImg}
                alt={`Logo ${brandName}`}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-xl object-cover shadow-md border border-slate-700 shrink-0 group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 group-hover:text-orange-600 transition-colors">
                  {brandName}
                </span>
                <span className="text-xs font-semibold text-slate-500 tracking-wider uppercase">
                  Konveksi & Makloon Bandung
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-orange-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200"
            >
              <i className="fa-brands fa-whatsapp text-lg"></i>
              <span>Chat Whatsapp</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center">
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-lg text-slate-700 hover:text-orange-600 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-medium text-slate-700 hover:text-orange-600 hover:bg-slate-50 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center gap-2 shadow-sm text-center"
            >
              <i className="fa-brands fa-whatsapp text-xl"></i>
              <span>Chat Whatsapp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
