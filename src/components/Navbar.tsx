import React, { useState } from 'react';
import { WHATSAPP_URL } from '../data';
import logoImg from '../assets/images/ajp_logo_anugerah_1796447247024.jpg';

interface NavbarProps {
  brandName: string;
  activePage: 'home' | 'ready-stock';
  onNavigatePage: (page: 'home' | 'ready-stock', hash?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ brandName, activePage, onNavigatePage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks: Array<{ label: string; href: string; page: 'home' | 'ready-stock' }> = [
    { label: 'Beranda', href: '#hero', page: 'home' },
    { label: 'Produk Ready Stock', href: '#ready-stock-page', page: 'ready-stock' },
    { label: 'Layanan', href: '#services', page: 'home' },
    { label: 'Portofolio', href: '#portfolio', page: 'home' },
    { label: 'Daftar Harga', href: '#pricing', page: 'home' },
    { label: 'Lokasi & Workshop', href: '#contact', page: 'home' },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: { label: string; href: string; page: 'home' | 'ready-stock' }
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (link.page === 'ready-stock') {
      onNavigatePage('ready-stock');
    } else {
      onNavigatePage('home', link.href);
    }
  };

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
            <span>Konveksi Bandung Garment &amp; Makloon Tangan Pertama &bull; Min. Order 50 Pcs</span>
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
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                setIsMobileMenuOpen(false);
                onNavigatePage('home', '#hero');
              }}
              className="flex items-center gap-3 group"
            >
              <img
                src={logoImg}
                alt={`Logo ${brandName}`}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-xl object-cover shadow-md border border-slate-700 shrink-0 group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-black tracking-tight text-slate-900 group-hover:text-orange-600 transition-colors">
                  {brandName}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 tracking-wider uppercase">
                  Konveksi &amp; Makloon Bandung
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isReadyStockActive = link.page === 'ready-stock' && activePage === 'ready-stock';
              const isReadyStockLink = link.page === 'ready-stock';

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`text-sm font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                    isReadyStockActive
                      ? 'text-orange-600 font-bold'
                      : isReadyStockLink
                        ? 'text-emerald-700 hover:text-orange-600 font-bold'
                        : 'text-slate-700 hover:text-orange-600'
                  }`}
                >
                  {isReadyStockLink && (
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                  )}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap"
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
          {navLinks.map((link) => {
            const isReadyStockActive = link.page === 'ready-stock' && activePage === 'ready-stock';
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={`block px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                  isReadyStockActive
                    ? 'bg-orange-50 text-orange-600 font-bold'
                    : link.page === 'ready-stock'
                      ? 'text-emerald-700 font-bold hover:bg-emerald-50'
                      : 'text-slate-700 hover:text-orange-600 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </a>
            );
          })}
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
