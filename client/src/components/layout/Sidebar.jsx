import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, LayoutDashboard, Calendar, FileText, Settings, LogOut, Users, DollarSign, CreditCard, History } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Peminjaman', path: '/admin/bookings', icon: Calendar },
  { name: 'Verifikasi Bayar', path: '/admin/payments', icon: CreditCard },
  { name: 'Jadwal', path: '/admin/schedules', icon: Calendar },
  { name: 'Tarif Sewa', path: '/admin/categories', icon: DollarSign },
  { name: 'Data Fasilitas', path: '/admin/facilities', icon: Building2 },
  { name: 'Riwayat Acara', path: '/admin/histories', icon: History },
];

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-surface-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-surface-950 border-r border-surface-800 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo Area */}
        <div className="flex items-center gap-3 px-6 h-16 border-b border-surface-800">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-600/20">
            <Building2 className="h-4 w-4 text-white" />
          </div>
          <div>
            <span className="font-display font-bold text-white text-sm block leading-tight">Admin Portal</span>
            <span className="text-[10px] text-surface-400 block leading-tight">FMIPA USK</span>
          </div>
        </div>

        {/* Navigation */}
        <div className="p-4 space-y-1">
          <p className="px-3 text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2 mt-4">Menu Utama</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.path);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary-600/10 text-primary-400' 
                    : 'text-surface-400 hover:text-surface-200 hover:bg-surface-800/50'
                }`}
              >
                <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-primary-400' : 'text-surface-500'}`} />
                {item.name}
              </Link>
            );
          })}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
