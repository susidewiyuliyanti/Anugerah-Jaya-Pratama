import React, { useMemo, useState } from 'react';
import { READY_STOCK_PRODUCTS, WHATSAPP_INTL } from '../data';
import { ReadyStockProduct } from '../types';
import { PaymentQRIS } from './PaymentQRIS';

interface ReadyStockPageProps {
  onBackHome: () => void;
}

export const ReadyStockPage: React.FC<ReadyStockPageProps> = ({ onBackHome }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<ReadyStockProduct | null>(null);
  const [orderQty, setOrderQty] = useState<number>(100);

  const brands = ['ALL', 'NIKE', 'ADIDAS', 'EXPORT STOCKLOT', 'AJP CORPORATE'];
  const categories = [
    { id: 'all', label: 'Semua Kategori' },
    { id: 'kaos', label: 'Kaos Sport' },
    { id: 'jersey', label: 'Jersey Training' },
    { id: 'hoodie', label: 'Hoodie Fleece' },
    { id: 'polo', label: 'Kaos Polo' },
  ];

  const totalWarehouseStock = useMemo(
    () => READY_STOCK_PRODUCTS.reduce((acc, item) => acc + item.stockQty, 0),
    []
  );

  const filteredProducts = useMemo(() => {
    return READY_STOCK_PRODUCTS.filter((item) => {
      const matchesBrand = selectedBrand === 'ALL' || item.brand === selectedBrand;
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q);
      return matchesBrand && matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedBrand, selectedCategory]);

  const handleOpenDetail = (product: ReadyStockProduct) => {
    setSelectedProduct(product);
    setOrderQty(100);
  };

  const getTierDiscount = (qty: number) => {
    if (qty >= 500) return 0.1;
    if (qty >= 200) return 0.05;
    return 0;
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Dark Page Hero Banner */}
      <section className="bg-slate-900 text-white py-14 sm:py-18 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb / Back Button */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-orange-400 transition-colors cursor-pointer"
            >
              <i className="fa-solid fa-arrow-left"></i>
              <span>Kembali ke Beranda</span>
            </button>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-bold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Total Gudang Siap Kirim: {totalWarehouseStock.toLocaleString('id-ID')} Pcs</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-orange-500/20 border border-orange-500/30 text-xs font-bold text-orange-400 uppercase tracking-wider">
                <i className="fa-solid fa-boxes-stacked"></i>
                <span>Katalog Gudang Anugerah Jaya Pratama</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
                Produk Ready Stock Siap Kirim Hari Ini
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                Tidak perlu menunggu proses jahit dari awal. Tersedia stok dalam jumlah besar di workshop Baleendah — termasuk koleksi sportwear <strong className="text-white">NIKE (5.000 Pcs)</strong> dan <strong className="text-white">ADIDAS (5.000 Pcs)</strong> siap kirim grosir maupun tambah sablon/bordir custom.
              </p>
            </div>

            {/* Highlight Stock Summary Cards */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700">
                <div className="text-xs font-bold text-orange-400 uppercase tracking-wider">NIKE Series</div>
                <div className="text-2xl font-black text-white mt-1">5.000 Pcs</div>
                <div className="text-[11px] text-emerald-400 font-semibold mt-1">
                  <i className="fa-solid fa-check-circle mr-1"></i>Ready Stock
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700">
                <div className="text-xs font-bold text-orange-400 uppercase tracking-wider">ADIDAS Series</div>
                <div className="text-2xl font-black text-white mt-1">5.000 Pcs</div>
                <div className="text-[11px] text-emerald-400 font-semibold mt-1">
                  <i className="fa-solid fa-check-circle mr-1"></i>Ready Stock
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari brand (NIKE, ADIDAS), nama produk, atau SKU..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>

            {/* Category Selector */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Brand Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-500 mr-1">Filter Brand:</span>
            {brands.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => setSelectedBrand(brand)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedBrand === brand
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-orange-400'
                }`}
              >
                {brand === 'ALL' ? 'Semua Brand' : brand}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
            <i className="fa-solid fa-box-open text-4xl text-slate-300 mb-3 block"></i>
            <h3 className="text-lg font-bold text-slate-800">Produk tidak ditemukan</h3>
            <p className="text-sm text-slate-500 mt-1 mb-4">
              Coba ubah kata kunci pencarian atau reset filter brand/kategori.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedBrand('ALL');
                setSelectedCategory('all');
              }}
              className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold cursor-pointer"
            >
              Tampilkan Semua Produk
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProducts.map((product) => {
              const waOrderUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
                `Halo Anugerah Jaya Pratama, saya ingin memesan produk Ready Stock:\n- Brand/Produk: ${product.name} (${product.sku})\n- Stok Tersedia: ${product.stockFormatted}\n- Harga Mulai: ${product.priceFormatted}/pcs\nMohon info ketersediaan size dan pengiriman.`
              )}`;

              return (
                <article
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-orange-500/40 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  {/* Image & Stock Overlay */}
                  <div
                    className="relative aspect-16/10 bg-slate-100 overflow-hidden cursor-pointer group"
                    onClick={() => handleOpenDetail(product)}
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-lg bg-slate-900/90 text-white text-xs font-black tracking-wider">
                        {product.brand}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-white/95 text-slate-700 text-xs font-bold shadow-xs">
                        {product.categoryLabel}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-black shadow-md">
                        <i className="fa-solid fa-boxes-stacked"></i>
                        Ready: {product.stockFormatted}
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
                        <span className="font-mono font-semibold">SKU: {product.sku}</span>
                        <span className="font-semibold text-orange-600">Min. Order {product.minOrder}</span>
                      </div>
                      <h2 className="text-xl font-extrabold text-slate-900">
                        {product.name}
                      </h2>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        {product.description}
                      </p>

                      {/* Material & Colors */}
                      <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
                        <div className="flex items-start gap-2">
                          <i className="fa-solid fa-shirt text-orange-500 mt-0.5"></i>
                          <div>
                            <span className="font-bold text-slate-800">Bahan: </span>
                            <span className="text-slate-600">{product.material}</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <i className="fa-solid fa-palette text-orange-500 mt-0.5"></i>
                          <div>
                            <span className="font-bold text-slate-800">Varian Warna: </span>
                            <span className="text-slate-600">{product.colors.join(', ')}</span>
                          </div>
                        </div>
                      </div>

                      {/* Size Stock Matrix */}
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-2">
                          <span>Rincian Stok Tersedia per Ukuran:</span>
                          <span className="text-emerald-600">Total {product.stockFormatted}</span>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          {product.sizes.map((s) => (
                            <div
                              key={s.size}
                              className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-center"
                            >
                              <div className="text-xs font-black text-slate-900">Size {s.size}</div>
                              <div className="text-[11px] font-semibold text-emerald-700">
                                {s.qty.toLocaleString('id-ID')} pcs
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Price & Actions Footer */}
                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-xs text-slate-500">Harga Mulai (Ready Stock)</div>
                        <div className="text-2xl font-black text-orange-600">
                          {product.priceFormatted}
                          <span className="text-xs font-semibold text-slate-500"> / pcs</span>
                        </div>
                        <div className="text-[11px] font-semibold text-emerald-700">
                          {product.wholesaleNote}
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleOpenDetail(product)}
                          className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
                        >
                          Order Sekarang
                        </button>
                        <a
                          href={waOrderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md transition-colors"
                        >
                          <i className="fa-brands fa-whatsapp text-base"></i>
                          <span>Chat Whatsapp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Product Detail & Quantity Simulator Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 sm:h-64 bg-slate-100 shrink-0">
              <img
                src={selectedProduct.imageUrl}
                alt={selectedProduct.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Tutup detail produk"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-orange-500 transition-colors cursor-pointer"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
              <div className="absolute bottom-3 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-slate-900/90 text-white text-xs font-black">
                  {selectedProduct.brand}
                </span>
                <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black">
                  Ready Stock: {selectedProduct.stockFormatted}
                </span>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div>
                <div className="text-xs font-mono text-slate-500">SKU: {selectedProduct.sku}</div>
                <h3 className="text-xl font-black text-slate-900 mt-0.5">{selectedProduct.name}</h3>
                <p className="text-sm text-slate-600 mt-2">{selectedProduct.description}</p>
              </div>

              {/* Quantity Simulator */}
              {(() => {
                const safeQty = Math.max(50, Math.min(selectedProduct.stockQty, orderQty || 50));
                const discount = getTierDiscount(safeQty);
                const unitPrice = Math.round(selectedProduct.pricePerPcs * (1 - discount));
                const total = unitPrice * safeQty;
                const modalWaUrl = `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(
                  `Halo Anugerah Jaya Pratama, saya ingin order produk Ready Stock:\n- Produk: ${selectedProduct.name} (${selectedProduct.sku})\n- Jumlah Pesanan: ${safeQty.toLocaleString('id-ID')} pcs (dari stok ${selectedProduct.stockFormatted})\n- Estimasi Harga: Rp ${unitPrice.toLocaleString('id-ID')}/pcs (Total: Rp ${total.toLocaleString('id-ID')})\nMohon info pengiriman hari ini.`
                )}`;

                return (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <label htmlFor="ready-stock-qty" className="text-xs font-bold text-slate-800">
                        Pilih Jumlah Order (Min. 50 - Maks. {selectedProduct.stockFormatted}):
                      </label>
                      <input
                        id="ready-stock-qty"
                        type="number"
                        min={50}
                        max={selectedProduct.stockQty}
                        step={50}
                        value={orderQty}
                        onChange={(e) => setOrderQty(Number(e.target.value))}
                        className="w-32 px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-orange-500"
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {[50, 100, 250, 500, 1000, selectedProduct.stockQty].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setOrderQty(preset)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                            orderQty === preset
                              ? 'bg-orange-500 text-white border-orange-500'
                              : 'bg-white text-slate-700 border-slate-300 hover:border-orange-400'
                          }`}
                        >
                          {preset.toLocaleString('id-ID')} pcs
                        </button>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-xs text-slate-500">
                          Estimasi Total ({safeQty.toLocaleString('id-ID')} pcs @ Rp {unitPrice.toLocaleString('id-ID')})
                        </div>
                        <div className="text-2xl font-black text-orange-600">
                          Rp {total.toLocaleString('id-ID')}
                        </div>
                      </div>
                      <a
                        href={modalWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md transition-colors"
                      >
                        <i className="fa-brands fa-whatsapp text-lg"></i>
                        <span>Chat Whatsapp</span>
                      </a>
                    </div>
                    <PaymentQRIS
                      amount={total}
                      productName={selectedProduct.name}
                      sku={selectedProduct.sku}
                      quantity={safeQty}
                    />
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
