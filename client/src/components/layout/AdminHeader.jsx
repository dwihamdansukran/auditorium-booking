import React from 'react';
import { Menu, LogOut, Bell } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

const AdminHeader = ({ toggleSidebar }) => {
  const { admin, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-surface-200 h-16">
      <div className="flex items-center justify-between h-full px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg text-surface-500 hover:bg-surface-100 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          
          <h2 className="text-lg font-display font-semibold text-surface-800 hidden sm:block">
            Dashboard
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full text-surface-500 hover:bg-surface-100 hover:text-surface-700 transition-colors relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border-2 border-white"></span>
          </button>
          
          <div className="h-8 w-px bg-surface-200 mx-1"></div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-surface-800 leading-none">{admin?.name || 'Administrator'}</p>
              <p className="text-xs text-surface-500 mt-1">{admin?.role || 'Super Admin'}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold border border-primary-200">
              {admin?.name ? admin.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <button 
              onClick={logout}
              className="p-2 rounded-lg text-surface-400 hover:text-red-600 hover:bg-red-50 transition-colors ml-1"
              title="Logout"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
