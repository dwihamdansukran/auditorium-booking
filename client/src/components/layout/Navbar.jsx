import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, Menu, X, Calendar, DollarSign, Clock, LogIn, History } from 'lucide-react';

const navLinks = [
  { name: 'Beranda', path: '/', icon: Building2 },
  { name: 'Jadwal Acara', path: '/jadwal', icon: Calendar },
  { name: 'Tarif Sewa', path: '/tarif', icon: DollarSign },
  { name: 'Lacak Booking', path: '/tracking', icon: Clock },
  { name: 'Riwayat Acara', path: '/riwayat', icon: History },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-surface-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-md shadow-primary-600/20 group-hover:shadow-lg group-hover:shadow-primary-600/30 transition-shadow">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-surface-900 text-sm leading-tight block">
                Auditorium FMIPA
              </span>
              <span className="text-[11px] text-surface-400 leading-tight block">
                Universitas Syiah Kuala
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-primary-600 ${
                  location.pathname === link.path ? 'text-primary-600' : 'text-surface-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center gap-3">
              <Link to="/login" className="flex items-center gap-2 text-sm font-medium text-surface-500 hover:text-primary-600 transition-colors">
                <LogIn className="h-4 w-4" />
                Admin
              </Link>
              <Link to="/booking" className="btn-primary px-5 py-2.5">
                Booking Sekarang
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-surface-600 hover:bg-surface-50 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-surface-100 bg-white animate-slide-down">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive(link.path)
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-surface-600 hover:bg-surface-50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-surface-100 mt-2 space-y-2">
                <Link
                  to="/booking"
                  className="btn-primary w-full px-5 py-2.5 text-center mt-4"
                  onClick={() => setIsOpen(false)}
                >
                  Booking Sekarang
                </Link>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 text-sm text-surface-500 hover:text-primary-600"
              >
                <LogIn className="h-4 w-4" />
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
