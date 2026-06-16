import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Star, ArrowRight } from 'lucide-react';

const paketHarga = [
  {
    name: 'Lingkup FMIPA',
    price: 'Rp 500.000',
    priceNote: 'Per hari penggunaan',
    featured: false,
    features: [
      'Penggunaan auditorium',
      'Sound system & mikrofon',
      'Proyektor & layar',
      'AC sentral',
      'Kebersihan ruangan',
    ],
  },
  {
    name: 'Dalam USK',
    price: 'Rp 1.500.000',
    priceNote: 'Per hari penggunaan',
    featured: true,
    features: [
      'Semua fasilitas FMIPA',
      'WiFi dedicated',
      'Teknis operator',
      'Kursi tambahan',
      'Parkir prioritas',
      'Koordinasi keamanan',
    ],
  },
  {
    name: 'Luar USK',
    price: 'Rp 3.000.000',
    priceNote: 'Per hari penggunaan',
    featured: false,
    features: [
      'Semua fasilitas Dalam USK',
      'Dekorasi panggung dasar',
      'Extra sound system',
      'Dokumentasi area',
      'Surat izin resmi',
      'Petugas keamanan',
    ],
  },
];

const Tarif = () => {
  return (
    <div className="py-16 lg:py-24 bg-surface-50 min-h-[calc(100vh-64px)] relative">
      <div className="absolute inset-0 bg-mesh pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
            Tarif Penggunaan
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-surface-900 mt-2">
            Paket Harga Sewa
          </h1>
          <p className="text-surface-600 mt-4 max-w-2xl mx-auto">
            Tarif yang transparan dan terjangkau untuk berbagai kategori peminjam.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {paketHarga.map((paket, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-7 transition-all duration-300 ${
                paket.featured
                  ? 'bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-elevated scale-[1.03] border-2 border-primary-400'
                  : 'bg-white border border-surface-200 shadow-card hover:shadow-card-hover'
              }`}
            >
              {paket.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent-500 text-white text-xs font-semibold rounded-full shadow-lg">
                    <Star className="h-3 w-3" />
                    Populer
                  </span>
                </div>
              )}

              <h3 className={`font-display text-lg font-bold mb-1 ${paket.featured ? 'text-white' : 'text-surface-900'}`}>
                {paket.name}
              </h3>
              <p className={`text-sm mb-6 ${paket.featured ? 'text-primary-200' : 'text-surface-500'}`}>
                {paket.priceNote}
              </p>

              <div className="mb-6">
                <span className={`text-3xl font-display font-extrabold ${paket.featured ? 'text-white' : 'text-surface-900'}`}>
                  {paket.price}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {paket.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-2.5 text-sm">
                    <Check className={`h-4 w-4 mt-0.5 flex-shrink-0 ${paket.featured ? 'text-primary-200' : 'text-primary-500'}`} />
                    <span className={paket.featured ? 'text-primary-100' : 'text-surface-600'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                to="/booking"
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-[0.97] ${
                  paket.featured
                    ? 'bg-white text-primary-700 hover:bg-primary-50 shadow-lg'
                    : 'btn-primary'
                }`}
              >
                Booking Sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tarif;
