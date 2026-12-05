import React from 'react';

interface PaymentQRISProps {
  amount: number;
  productName: string;
  sku: string;
  quantity: number;
}

export const PaymentQRIS: React.FC<PaymentQRISProps> = ({ amount, productName, sku, quantity }) => {
  const formattedAmount = amount.toLocaleString('id-ID');
  const message = encodeURIComponent(
    `Halo Anugerah Jaya Pratama, saya sudah melakukan pembayaran QRIS untuk pesanan Ready Stock.\\nProduk: ${productName} (${sku})\\nJumlah: ${quantity.toLocaleString('id-ID')} pcs\\nNominal: Rp ${formattedAmount}\\nSaya akan mengirimkan bukti pembayaran ini.`
  );

  return (
    <section className="rounded-2xl border border-orange-200 bg-white p-5 sm:p-6 space-y-4">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-orange-700">
          <i className="fa-solid fa-qrcode"></i> Pembayaran Pesanan
        </div>
        <h4 className="mt-3 text-lg font-black text-slate-900">Bayar dengan QRIS</h4>
        <p className="mt-1 text-sm text-slate-600">Scan QRIS di bawah menggunakan aplikasi mobile banking atau dompet digital yang mendukung QRIS.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-5 items-center">
        <div className="mx-auto w-full max-w-[280px] rounded-xl border border-slate-200 bg-white p-3">
          <img src="/qris-ajp.svg" alt="Kode QRIS pembayaran pesanan" className="block w-full h-auto" />
          <div className="mt-2 text-center text-xs font-bold text-slate-800">QRIS - Standar Pembayaran Nasional</div>
        </div>
        <div className="space-y-3">
          <div className="rounded-xl bg-orange-50 border border-orange-100 p-4">
            <div className="text-xs font-semibold text-slate-600">Nominal yang harus dibayar</div>
            <div className="mt-1 text-2xl font-black text-orange-700">Rp {formattedAmount}</div>
            <div className="mt-1 text-[11px] text-slate-500">Masukkan nominal ini jika aplikasi meminta jumlah pembayaran.</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
            <div className="font-extrabold text-slate-900 mb-1">Perhatian nama merchant</div>
            Nama merchant yang tampil saat scan adalah <strong>INTEGRITAS360</strong>. Pastikan nama tersebut sesuai sebelum Anda menyelesaikan pembayaran.
          </div>
          <ol className="list-decimal pl-5 text-xs text-slate-600 space-y-1">
            <li>Scan QRIS dan periksa nama merchant.</li>
            <li>Bayar sesuai nominal pesanan.</li>
            <li>Simpan bukti transaksi.</li>
            <li>Kirim bukti pembayaran melalui WhatsApp untuk konfirmasi pesanan.</li>
          </ol>
          <a href={`https://wa.me/6285697227884?text=${message}`} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors">
            <i className="fa-brands fa-whatsapp text-lg"></i> Konfirmasi Pembayaran via WhatsApp
          </a>
          <p className="text-[11px] text-slate-500">Status pembayaran akan dikonfirmasi oleh admin setelah bukti transaksi diperiksa.</p>
        </div>
      </div>
    </section>
  );
};
