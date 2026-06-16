import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-900 text-surface-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-white text-lg">
                  Auditorium FMIPA USK
                </h3>
                <p className="text-xs text-surface-400">
                  Multipurpose Auditorium
                </p>
              </div>
            </div>
            <p className="text-sm text-surface-400 leading-relaxed max-w-md">
              Auditorium serbaguna Fakultas Matematika dan Ilmu Pengetahuan Alam 
              Universitas Syiah Kuala. Tersedia untuk kegiatan akademik, seminar, 
              workshop, dan acara lainnya.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Menu
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: 'Beranda', path: '/' },
                { name: 'Jadwal', path: '/jadwal' },
                { name: 'Tarif Sewa', path: '/tarif' },
                { name: 'Booking', path: '/booking' },
                { name: 'Tracking', path: '/tracking' },
                { name: 'Riwayat', path: '/riwayat' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-surface-400 hover:text-primary-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Kontak
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-surface-400">
                  Jl. Syech Abdurrauf No. 3, Darussalam, Banda Aceh
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-primary-400 flex-shrink-0" />
                <a href="mailto:fmipa@usk.ac.id" className="text-sm text-surface-400 hover:text-primary-400 transition-colors">
                  fmipa@usk.ac.id
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-primary-400 flex-shrink-0" />
                <span className="text-sm text-surface-400">
                  (0651) 7551381
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-surface-800 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-surface-500">
            &copy; {currentYear} FMIPA Universitas Syiah Kuala. All rights reserved.
          </p>
          <p className="text-xs text-surface-600">
            Sistem Informasi Peminjaman Auditorium
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
