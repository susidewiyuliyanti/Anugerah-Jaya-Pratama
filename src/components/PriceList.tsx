import React, { useState } from 'react';
import { PRICE_LIST, WHATSAPP_INTL } from '../data';

export const PriceList: React.FC = () => {
  // Interactive Simulator State
  const [selectedProduct, setSelectedProduct] = useState(PRICE_LIST[0].id);
  const [quantity, setQuantity] = useState(50);

  const activeProductData = PRICE_LIST.find((p) => p.id === selectedProduct) || PRICE_LIST[0];

  // Volume discount calculation
  const getDiscountPercent = (qty: number) => {
    if (qty >= 500) return 0.12; // 12% off
    if (qty >= 200) return 0.08; // 8% off
    if (qty >= 100) return 0.05; // 5% off
    return 0; // standard min 50 pcs
  };

  const discountRate = getDiscountPercent(quantity);
  const unitPriceAfterDiscount = Math.round(activeProductData.startingPrice * (1 - discountRate));
  const estimatedTotal = unitPriceAfterDiscount * quantity;

  const orderSimulatorWaUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
    `Halo Konveksi Bandung, saya ingin konsultasi order:\n- Produk: ${activeProductData.category}\n- Kuantiti: ${quantity} pcs\n- Estimasi Harga Mulai: Rp ${unitPriceAfterDiscount.toLocaleString('id-ID')}/pcs (Total: Rp ${estimatedTotal.toLocaleString('id-ID')})\nMohon info ketersediaan bahan dan pengiriman sample.`
  )}`;

  return (
    <section id="pricing" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 border border-orange-200 text-xs font-bold text-orange-700 uppercase tracking-wider mb-3">
            <i className="fa-solid fa-tags"></i>
            <span>Daftar Harga Transparan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Price List Konveksi Makloon Bandung
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Harga mulai langsung produsen tangan pertama. Tanpa perantara calo, transparan dengan minimal pemesanan mulai 50 pcs.
          </p>
        </div>

        {/* Main Price Table (Desktop & Tablet) */}
        <div className="hidden md:block bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden mb-12">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-4 px-6">Kategori Produk</th>
                <th className="py-4 px-6">Standar Bahan</th>
                <th className="py-4 px-6">Finishing & Aplikasi</th>
                <th className="py-4 px-4 text-center">Min. Order</th>
                <th className="py-4 px-4 text-center">Lead Time</th>
                <th className="py-4 px-6 text-right">Harga Mulai</th>
                <th className="py-4 px-6 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {PRICE_LIST.map((item) => (
                <tr
                  key={item.id}
                  className={`hover:bg-orange-50/40 transition-colors ${
                    item.isPopular ? 'bg-orange-50/20 font-medium' : ''
                  }`}
                >
                  <td className="py-4 px-6 font-bold text-slate-900 flex items-center gap-2">
                    {item.isPopular && (
                      <span className="w-2 h-2 rounded-full bg-orange-500" title="Paling Sering Dipesan"></span>
                    )}
                    <span>{item.category}</span>
                  </td>
                  <td className="py-4 px-6 text-slate-600 text-xs sm:text-sm">{item.material}</td>
                  <td className="py-4 px-6 text-slate-600 text-xs sm:text-sm">{item.finishing}</td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 text-xs font-bold">
                      {item.minOrder}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center text-xs text-slate-500 font-medium">
                    {item.leadTime}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="text-base font-extrabold text-orange-600">
                      {item.priceFormatted}
                    </div>
                    <div className="text-[11px] text-slate-400">/ pcs (mulai)</div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <a
                      href={`https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
                        `Halo Konveksi Bandung, saya ingin pesan ${item.category} dengan harga mulai ${item.priceFormatted}. Mohon info bahan dan cara order.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-orange-500 text-white text-xs font-bold transition-colors"
                    >
                      <i className="fa-brands fa-whatsapp text-sm text-emerald-400"></i>
                      <span>Order</span>
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Price Cards */}
        <div className="md:hidden space-y-4 mb-12">
          {PRICE_LIST.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-xl p-5 border ${
                item.isPopular ? 'border-orange-400 shadow-md' : 'border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-extrabold text-slate-900 text-base">
                  {item.category}
                </h3>
                {item.isPopular && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-orange-500 text-white">
                    Populer
                  </span>
                )}
              </div>

              <div className="text-xl font-extrabold text-orange-600 mb-3">
                {item.priceFormatted} <span className="text-xs text-slate-400 font-normal">/ pcs (mulai)</span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3 mb-4">
                <div><strong>Bahan:</strong> {item.material}</div>
                <div><strong>Finishing:</strong> {item.finishing}</div>
                <div className="flex gap-4 pt-1">
                  <span><strong>Min Order:</strong> {item.minOrder}</span>
                  <span><strong>Waktu:</strong> {item.leadTime}</span>
                </div>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
                  `Halo Konveksi Bandung, saya ingin pesan ${item.category} harga mulai ${item.priceFormatted} min 50 pcs.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-lg bg-orange-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs"
              >
                <i className="fa-brands fa-whatsapp text-sm"></i>
                <span>Tanya Order via WhatsApp</span>
              </a>
            </div>
          ))}
        </div>

        {/* Interactive Estimator / Simulator */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                  Kalkulator Simulasi Biaya
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  Hitung Estimasi Kebutuhan Anda
                </h3>
                <p className="text-sm text-slate-300 mt-2">
                  Pilih produk dan tentukan jumlah pcs (minimal 50 pcs). Nikmati diskon volume otomatis untuk pemesanan di atas 100 pcs.
                </p>
              </div>

              {/* Product Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Pilih Jenis Produk
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PRICE_LIST.map((prod) => (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => setSelectedProduct(prod.id)}
                      className={`p-2.5 rounded-xl text-left border text-xs font-bold transition-all ${
                        selectedProduct === prod.id
                          ? 'bg-orange-500 text-white border-orange-500 shadow-sm'
                          : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800'
                      }`}
                    >
                      <div className="truncate">{prod.category}</div>
                      <div className={`text-[11px] font-normal ${selectedProduct === prod.id ? 'text-orange-100' : 'text-slate-400'}`}>
                        Mulai {prod.priceFormatted}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector Slider & Quick Buttons */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Jumlah Pesanan (Minimal 50 Pcs)
                  </label>
                  <span className="text-sm font-black text-orange-400 bg-orange-500/20 px-2.5 py-0.5 rounded-md border border-orange-500/30">
                    {quantity} Pcs
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="10"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
                <div className="flex gap-2 mt-3">
                  {[50, 100, 200, 350, 500, 1000].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setQuantity(num)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                        quantity === num
                          ? 'bg-orange-500 text-white'
                          : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Estimation Summary Box */}
            <div className="lg:col-span-5 bg-slate-800/90 rounded-2xl p-6 border border-slate-700 shadow-lg">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider pb-3 border-b border-slate-700">
                Ringkasan Estimasi Pesanan
              </div>
              <div className="py-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Produk Dipilih:</span>
                  <span className="font-bold text-white text-right">{activeProductData.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Standar Bahan:</span>
                  <span className="text-slate-300 text-xs text-right max-w-[200px] truncate">{activeProductData.material}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Jumlah:</span>
                  <span className="font-bold text-white">{quantity} Pcs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Harga Satuan Mulai:</span>
                  <span className="font-bold text-white">
                    Rp {unitPriceAfterDiscount.toLocaleString('id-ID')} / pcs
                  </span>
                </div>
                {discountRate > 0 && (
                  <div className="flex justify-between text-emerald-400 text-xs font-semibold">
                    <span>Diskon Volume Kuota:</span>
                    <span>-{(discountRate * 100).toFixed(0)}% Diskon</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-700 mb-5">
                <div className="text-xs text-slate-400">Estimasi Total Investasi:</div>
                <div className="text-3xl font-black text-orange-400 mt-1">
                  Rp {estimatedTotal.toLocaleString('id-ID')}*
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  *Harga mulai, finalisasi harga bergantung pada kerumitan desain, jenis sablon/bordir, & ukuran.
                </div>
              </div>

              <a
                href={orderSimulatorWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-black flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30 transition-all"
              >
                <i className="fa-brands fa-whatsapp text-lg"></i>
                <span>Klaim Penawaran Simulasi ke WA</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
