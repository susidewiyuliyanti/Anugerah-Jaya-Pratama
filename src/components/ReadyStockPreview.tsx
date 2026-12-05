import React from 'react';
import { READY_STOCK_PRODUCTS, WHATSAPP_INTL } from '../data';

interface ReadyStockPreviewProps {
  onOpenReadyStockPage: () => void;
}

export const ReadyStockPreview: React.FC<ReadyStockPreviewProps> = ({ onOpenReadyStockPage }) => {
  const featuredItems = READY_STOCK_PRODUCTS.filter((item) => item.isFeatured);

  return (
    <section id="ready-stock" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-200 text-xs font-bold text-emerald-700 uppercase tracking-wider">
              <i className="fa-solid fa-boxes-stacked"></i>
              <span>Stok Gudang Siap Kirim</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Produk Ready Stock (NIKE &amp; ADIDAS)
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Butuh stok cepat tanpa menunggu PO jahit? Tersedia stok ribuan pcs siap kirim langsung dari gudang Baleendah, Bandung.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenReadyStockPage}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-orange-600 text-white text-sm font-bold shadow-md transition-colors cursor-pointer shrink-0"
          >
            <span>Lihat Halaman Produk Ready Stock</span>
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        {/* Highlighted NIKE & ADIDAS 5.000 Pcs Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredItems.map((item) => {
            const waUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
              `Halo Anugerah Jaya Pratama, saya tertarik memesan Ready Stock ${item.name} (${item.stockFormatted}). Mohon info harga grosirnya.`
            )}`;

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="sm:w-52 h-52 sm:h-auto shrink-0 relative bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/90 text-white text-[11px] font-black">
                    {item.brand}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold mb-2">
                      <i className="fa-solid fa-check-circle"></i>
                      <span>Ready Stock: {item.stockFormatted}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">
                      {item.material}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-lg font-black text-orange-600">
                        {item.priceFormatted}
                        <span className="text-xs font-medium text-slate-500"> /pcs</span>
                      </div>
                      <div className="text-[11px] text-slate-500">Min. {item.minOrder}</div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={onOpenReadyStockPage}
                        className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
                      >
                        Detail
                      </button>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                      >
                        <i className="fa-brands fa-whatsapp"></i>
                        <span>Chat Whatsapp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
