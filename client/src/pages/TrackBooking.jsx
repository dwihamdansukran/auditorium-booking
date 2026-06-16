import React, { useState } from 'react';
import { Search, Building2, Calendar, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const TrackBooking = () => {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSearched(true);
    try {
      const { data } = await api.get(`/bookings/track?email=${email}`);
      setBookings(data);
      if (data.length === 0) {
        setError('Tidak ada permohonan peminjaman ditemukan dengan email tersebut.');
      }
    } catch (err) {
      setError('Terjadi kesalahan saat melacak status booking. Pastikan sistem terhubung ke server.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyle = (status) => {
    const styles = {
      'Pending': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Approved': 'bg-blue-100 text-blue-800 border-blue-200', // Changed because Waiting Payment is next
      'Waiting Payment': 'bg-orange-100 text-orange-800 border-orange-200',
      'Waiting Verification': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'Completed': 'bg-green-100 text-green-800 border-green-200',
      'Rejected': 'bg-red-100 text-red-800 border-red-200',
    };
    return styles[status] || 'bg-surface-100 text-surface-800 border-surface-200';
  };

  return (
    <div className="py-16 bg-surface-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-surface-900 mb-3">Lacak Status Booking</h1>
          <p className="text-surface-600 max-w-xl mx-auto">
            Masukkan alamat email yang Anda gunakan saat mengisi formulir booking untuk melihat status permohonan Anda.
          </p>
        </div>
        
        <div className="glass-card p-6 sm:p-8 max-w-2xl mx-auto mb-10">
          <form onSubmit={handleTrack}>
            <label className="block text-sm font-medium text-surface-700 mb-2">Alamat Email Peminjam</label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input flex-1"
                placeholder="email@contoh.com"
                required
              />
              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary sm:w-auto w-full flex items-center justify-center gap-2 px-6"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Lacak
                  </>
                )}
              </button>
            </div>
            {error && <p className="text-red-500 text-sm mt-3 flex items-center gap-1.5 px-1">{error}</p>}
          </form>
        </div>

        {searched && !loading && bookings.length > 0 && (
          <div className="space-y-4 max-w-3xl mx-auto animate-fade-in">
            <h3 className="font-semibold text-surface-900 mb-4 px-1">Hasil Pencarian: {bookings.length} Booking</h3>
            
            {bookings.map((booking) => (
              <div key={booking._id} className="glass-card p-6 hover:border-primary-200 transition-colors">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  
                  <div className="space-y-3 flex-1">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-display font-bold text-lg text-surface-900 leading-tight">
                          {booking.eventName || booking.description?.split('\n')[0] || booking.name}
                        </h3>
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase border ${getStatusStyle(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>
                      <p className="text-surface-500 text-sm flex items-center gap-1.5">
                        <Building2 className="w-4 h-4" />
                        {booking.institution}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-surface-600 bg-surface-50/50 p-3 rounded-lg border border-surface-100">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-primary-600" />
                        <span>{new Date(booking.eventDate).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-primary-600" />
                        <span>{booking.eventTime || '-'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full md:w-auto flex flex-col items-stretch md:items-end gap-3 pt-4 md:pt-0 border-t border-surface-100 md:border-0">
                    {(booking.status === 'Waiting Payment' || booking.status === 'Approved') && (
                      <Link 
                        to={`/upload-payment?bookingId=${booking._id}`} 
                        className="btn-primary py-2.5 px-5 flex items-center justify-center gap-2 whitespace-nowrap shadow-md shadow-primary-500/20"
                      >
                        Upload Pembayaran
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                  
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackBooking;
