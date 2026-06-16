import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Users,
  Maximize2,
  MapPin,
  Monitor,
  Wifi,
  Wind,
  Speaker,
  Mic2,
  Presentation,
  Armchair,
  ParkingCircle,
  Check,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Star,
  Calendar,
  Clock,
  Shield,
} from 'lucide-react';

/* ────────────────────────────── FAQ DATA ────────────────────────────── */
const faqData = [
  {
    question: 'Bagaimana cara melakukan peminjaman auditorium?',
    answer:
      'Anda dapat melakukan peminjaman melalui website ini dengan mengisi formulir booking online. Setelah diajukan, admin akan memverifikasi dan memberikan konfirmasi melalui email.',
  },
  {
    question: 'Berapa lama proses persetujuan peminjaman?',
    answer:
      'Proses persetujuan biasanya memakan waktu 1–3 hari kerja setelah formulir diterima. Anda akan menerima notifikasi melalui email terkait status peminjaman.',
  },
  {
    question: 'Apa saja dokumen yang diperlukan untuk peminjaman?',
    answer:
      'Untuk peminjaman dari dalam FMIPA USK, cukup mengisi formulir online. Untuk peminjaman dari luar USK, diperlukan surat permohonan resmi yang ditujukan kepada Dekan FMIPA USK.',
  },
  {
    question: 'Apakah bisa membatalkan peminjaman yang sudah disetujui?',
    answer:
      'Ya, pembatalan dapat dilakukan maksimal 3 hari sebelum tanggal acara. Hubungi admin melalui email atau telepon untuk proses pembatalan.',
  },
  {
    question: 'Apakah tersedia fasilitas teknis tambahan?',
    answer:
      'Ya, auditorium sudah dilengkapi dengan sound system, proyektor, dan mikrofon. Untuk kebutuhan teknis tambahan, silakan koordinasikan dengan pihak pengelola.',
  },
];

/* ────────────────────────────── FASILITAS DATA ────────────────────── */
const fasilitasData = [
  { icon: Monitor, label: 'Proyektor & Layar', desc: 'Proyektor HD & layar lebar' },
  { icon: Speaker, label: 'Sound System', desc: 'Audio profesional terintegrasi' },
  { icon: Mic2, label: 'Mikrofon', desc: 'Wireless & podium mic' },
  { icon: Wind, label: 'AC Sentral', desc: 'Pendingin ruangan full' },
  { icon: Wifi, label: 'WiFi', desc: 'Internet high-speed' },
  { icon: Presentation, label: 'Podium', desc: 'Podium pidato modern' },
  { icon: Armchair, label: 'Kursi Lipat', desc: 'Kursi empuk & ergonomis' },
  { icon: ParkingCircle, label: 'Area Parkir', desc: 'Parkir luas & aman' },
];

/* ────────────────────────────── PAKET HARGA DATA ────────────────── */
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

/* ────────────────────────────── FAQ ITEM COMPONENT ───────────────── */
const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-surface-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left group"
      >
        <span className="font-semibold text-surface-800 pr-4 group-hover:text-primary-700 transition-colors">
          {question}
        </span>
        <ChevronDown
          className={`h-5 w-5 text-surface-400 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-primary-500' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="px-5 pb-5 text-sm text-surface-600 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
};

/* ════════════════════════════════════════════════════════════════════ */
/*                         LANDING PAGE                               */
/* ════════════════════════════════════════════════════════════════════ */

const LandingPage = () => {
  return (
    <div className="overflow-hidden">
      {/* ───────────── HERO SECTION ───────────── */}
      <section id="hero" className="relative bg-mesh min-h-[90vh] flex items-center">
        {/* Decorative Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-primary-400/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-accent-400/15 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-primary-200/15 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 border border-primary-200 text-primary-700 text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              Sistem Booking Online
            </div>

            {/* Title */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Multipurpose Auditorium{' '}
              <span className="text-gradient">FMIPA USK</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-surface-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Ruang serbaguna modern untuk seminar, workshop, wisuda, dan berbagai
              acara akademik maupun non-akademik di Universitas Syiah Kuala.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/booking"
                className="btn-primary px-8 py-3.5 text-base shadow-lg shadow-primary-600/25 hover:shadow-xl hover:shadow-primary-600/30"
              >
                <Calendar className="h-5 w-5" />
                Booking Sekarang
              </Link>
              <a
                href="#info"
                className="btn-secondary px-8 py-3.5 text-base"
              >
                Pelajari Selengkapnya
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-surface-500">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary-500" />
                <span>Booking Aman & Terpercaya</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary-500" />
                <span>Konfirmasi 1–3 Hari Kerja</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-primary-500" />
                <span>Fasilitas Lengkap</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── INFO SECTION ───────────── */}
      <section id="info" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image Side */}
            <div className="relative animate-slide-up">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-elevated bg-gradient-to-br from-primary-100 to-primary-50">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <Building2 className="h-20 w-20 text-primary-400 mx-auto mb-4" />
                    <p className="text-primary-600 font-display font-semibold text-lg">Auditorium FMIPA USK</p>
                    <p className="text-primary-400 text-sm mt-1">Gedung Serbaguna Modern</p>
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-card p-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <Check className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-surface-500">Status</p>
                    <p className="text-sm font-semibold text-surface-800">Tersedia untuk Booking</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Side */}
            <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
                Tentang Auditorium
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-surface-900 mt-2 mb-6">
                Fasilitas Modern untuk Berbagai Acara
              </h2>
              <p className="text-surface-600 leading-relaxed mb-8">
                Auditorium FMIPA USK merupakan gedung serbaguna berkapasitas besar yang
                dilengkapi dengan fasilitas modern. Cocok untuk seminar nasional,
                workshop, wisuda, pertemuan ilmiah, dan berbagai acara akademik lainnya.
              </p>

              {/* Icon Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
                  <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <Users className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-surface-800">500+</p>
                    <p className="text-xs text-surface-500">Kapasitas</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
                  <div className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center flex-shrink-0">
                    <Maximize2 className="h-5 w-5 text-accent-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-surface-800">800 m²</p>
                    <p className="text-xs text-surface-500">Luas Area</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-surface-800">Strategis</p>
                    <p className="text-xs text-surface-500">Lokasi</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── KAPASITAS SECTION ───────────── */}
      <section id="kapasitas" className="py-16 lg:py-24 bg-surface-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Kapasitas & Spesifikasi
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-surface-900 mt-2">
              Ruang yang Luas & Nyaman
            </h2>
            <p className="text-surface-600 mt-4 max-w-2xl mx-auto">
              Auditorium kami dirancang untuk menampung berbagai skala acara dengan
              kenyamanan optimal bagi seluruh peserta.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Stat Card 1 */}
            <div className="stat-card items-center text-center group hover:border-primary-200 transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-primary-100 flex items-center justify-center mb-2 group-hover:bg-primary-200 transition-colors">
                <Users className="h-7 w-7 text-primary-600" />
              </div>
              <p className="text-4xl font-display font-extrabold text-surface-900">500+</p>
              <p className="text-sm text-surface-500">Kapasitas Duduk</p>
              <p className="text-xs text-surface-400 mt-1">Kursi lipat ergonomis</p>
            </div>

            {/* Stat Card 2 */}
            <div className="stat-card items-center text-center group hover:border-accent-200 transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-accent-100 flex items-center justify-center mb-2 group-hover:bg-accent-200 transition-colors">
                <Maximize2 className="h-7 w-7 text-accent-600" />
              </div>
              <p className="text-4xl font-display font-extrabold text-surface-900">800 m²</p>
              <p className="text-sm text-surface-500">Luas Lantai</p>
              <p className="text-xs text-surface-400 mt-1">Ruangan serbaguna</p>
            </div>

            {/* Stat Card 3 */}
            <div className="stat-card items-center text-center group hover:border-green-200 transition-colors sm:col-span-2 lg:col-span-1">
              <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-2 group-hover:bg-green-200 transition-colors">
                <Monitor className="h-7 w-7 text-green-600" />
              </div>
              <p className="text-4xl font-display font-extrabold text-surface-900">8+</p>
              <p className="text-sm text-surface-500">Fasilitas Utama</p>
              <p className="text-xs text-surface-400 mt-1">Peralatan lengkap</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── FASILITAS SECTION ───────────── */}
      <section id="fasilitas" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Fasilitas
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-surface-900 mt-2">
              Dilengkapi Peralatan Modern
            </h2>
            <p className="text-surface-600 mt-4 max-w-2xl mx-auto">
              Semua yang Anda butuhkan untuk menyelenggarakan acara yang sukses
              sudah tersedia di auditorium kami.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {fasilitasData.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="card p-5 text-center group cursor-default hover:border-primary-200 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary-100 group-hover:scale-110 transition-all duration-300">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="font-semibold text-sm text-surface-800 mb-1">
                    {item.label}
                  </h3>
                  <p className="text-xs text-surface-500">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── PAKET HARGA SECTION ───────────── */}
      <section id="harga" className="py-16 lg:py-24 bg-surface-50 relative">
        {/* Decorative mesh */}
        <div className="absolute inset-0 bg-mesh pointer-events-none" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              Tarif Penggunaan
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-surface-900 mt-2">
              Paket Harga Sewa
            </h2>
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
                {/* Featured Badge */}
                {paket.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent-500 text-white text-xs font-semibold rounded-full shadow-lg">
                      <Star className="h-3 w-3" />
                      Populer
                    </span>
                  </div>
                )}

                {/* Package Name */}
                <h3
                  className={`font-display text-lg font-bold mb-1 ${
                    paket.featured ? 'text-white' : 'text-surface-900'
                  }`}
                >
                  {paket.name}
                </h3>
                <p
                  className={`text-sm mb-6 ${
                    paket.featured ? 'text-primary-200' : 'text-surface-500'
                  }`}
                >
                  {paket.priceNote}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span
                    className={`text-3xl font-display font-extrabold ${
                      paket.featured ? 'text-white' : 'text-surface-900'
                    }`}
                  >
                    {paket.price}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {paket.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                          paket.featured ? 'text-primary-200' : 'text-primary-500'
                        }`}
                      />
                      <span className={paket.featured ? 'text-primary-100' : 'text-surface-600'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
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
      </section>

      {/* ───────────── FAQ SECTION ───────────── */}
      <section id="faq" className="py-16 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-surface-900 mt-2">
              Pertanyaan Umum
            </h2>
            <p className="text-surface-600 mt-4">
              Temukan jawaban dari pertanyaan yang sering diajukan tentang
              peminjaman auditorium.
            </p>
          </div>

          <div className="space-y-3">
            {faqData.map((faq, index) => (
              <FaqItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>

          {/* CTA bottom */}
          <div className="text-center mt-10">
            <p className="text-surface-500 text-sm mb-4">
              Masih punya pertanyaan?
            </p>
            <a
              href="mailto:fmipa@usk.ac.id"
              className="btn-secondary px-6 py-2.5 text-sm"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </section>

      {/* ───────────── CTA BANNER ───────────── */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-primary-600 to-primary-800 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent-400/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Siap Mengadakan Acara?
          </h2>
          <p className="text-primary-200 text-lg mb-8 max-w-2xl mx-auto">
            Booking auditorium sekarang dan wujudkan acara terbaik Anda bersama kami.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition-all shadow-lg active:scale-[0.97]"
            >
              <Calendar className="h-5 w-5" />
              Mulai Booking
            </Link>
            <Link
              to="/jadwal"
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all active:scale-[0.97]"
            >
              Lihat Jadwal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
