import React, { useState, useEffect } from 'react';
import { Calendar, Building2, History } from 'lucide-react';
import api from '../services/api';

const HistoryPublic = () => {
  const [histories, setHistories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistories();
  }, []);

  const fetchHistories = async () => {
    try {
      const { data } = await api.get('/histories');
      setHistories(data);
    } catch (error) {
      console.error('Error fetching histories:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16 bg-surface-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center mx-auto mb-6">
            <History className="h-8 w-8 text-primary-600" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-surface-900 mb-4">
            Riwayat Penggunaan
          </h1>
          <p className="text-surface-600 max-w-2xl mx-auto">
            Daftar kegiatan dan acara yang telah sukses diselenggarakan di Auditorium FMIPA Universitas Syiah Kuala.
          </p>
        </div>
        
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-200 border-t-primary-600"></div>
          </div>
        ) : histories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {histories.map((hist) => (
              <div key={hist._id} className="glass-card p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center mb-5 border border-primary-100">
                  <Calendar className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-display font-bold text-surface-900 mb-3 leading-tight line-clamp-2">
                  {hist.eventName}
                </h3>
                <div className="space-y-2 text-sm text-surface-600">
                  <div className="flex items-start gap-2.5">
                    <Building2 className="h-4.5 w-4.5 text-surface-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{hist.organizer}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4.5 w-4.5 text-surface-400 shrink-0" />
                    <span>{new Date(hist.eventDate).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 glass-card">
            <History className="w-16 h-16 text-surface-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-surface-900 mb-2">Belum Ada Riwayat</h3>
            <p className="text-surface-500">Belum ada data riwayat penggunaan auditorium yang tercatat.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPublic;
