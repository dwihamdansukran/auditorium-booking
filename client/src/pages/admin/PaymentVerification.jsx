import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, ExternalLink, Image as ImageIcon } from 'lucide-react';
import api from '../../services/api';

const PaymentVerification = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/payments');
      setPayments(data);
    } catch (error) {
      console.error('Error fetching payments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (id, status) => {
    if (window.confirm(`Tandai pembayaran ini sebagai ${status}?`)) {
      try {
        await api.put(`/payments/${id}/verify`, { status });
        fetchPayments();
      } catch (error) {
        console.error('Error verifying payment:', error);
        alert('Gagal memverifikasi pembayaran');
      }
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Verifikasi Pembayaran</h1>
          <p className="text-surface-500 mt-1 text-sm">Validasi bukti transfer dari peminjam</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {loading ? (
          <div className="col-span-full flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-200 border-t-primary-600"></div>
          </div>
        ) : payments.length === 0 ? (
          <div className="col-span-full bg-white p-12 text-center rounded-2xl shadow-sm border border-surface-200">
            <ImageIcon className="w-16 h-16 text-surface-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-surface-900 mb-1">Belum Ada Pembayaran</h3>
            <p className="text-surface-500">Belum ada data bukti pembayaran yang diunggah oleh peminjam.</p>
          </div>
        ) : (
          payments.map(payment => (
            <div key={payment._id} className="bg-white rounded-2xl shadow-sm border border-surface-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
              <div className="h-48 bg-surface-100 relative group overflow-hidden">
                <img 
                  src={payment.proofImage.startsWith('http') ? payment.proofImage : `http://localhost:5000${payment.proofImage}`} 
                  alt="Bukti Pembayaran" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => { e.target.src = 'https://placehold.co/400x300/e2e8f0/64748b?text=Image+Not+Found' }}
                />
                <a 
                  href={payment.proofImage.startsWith('http') ? payment.proofImage : `http://localhost:5000${payment.proofImage}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="absolute inset-0 bg-surface-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]"
                >
                  <span className="bg-white text-surface-900 px-4 py-2 rounded-lg font-medium flex items-center gap-2 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <ExternalLink size={16} /> Lihat Penuh
                  </span>
                </a>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4 gap-2">
                  <div>
                    <p className="text-[10px] text-surface-500 uppercase font-bold tracking-wider mb-0.5">Nominal Transfer</p>
                    <p className="text-lg font-bold font-mono text-surface-900">Rp {payment.amount.toLocaleString('id-ID')}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase border whitespace-nowrap ${
                    payment.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
                    payment.status === 'Verified' ? 'bg-green-100 text-green-800 border-green-200' :
                    'bg-red-100 text-red-800 border-red-200'
                  }`}>
                    {payment.status}
                  </span>
                </div>
                <div className="text-sm text-surface-600 mb-6 flex-1 space-y-1.5">
                  <div className="flex flex-col">
                    <span className="text-[11px] text-surface-400 uppercase font-medium">Peminjam</span>
                    <span className="text-surface-900 font-medium line-clamp-1">{payment.bookingId?.name || '-'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-surface-400 uppercase font-medium">Tanggal Acara</span>
                    <span className="text-surface-900">{payment.bookingId?.eventDate ? new Date(payment.bookingId.eventDate).toLocaleDateString('id-ID') : '-'}</span>
                  </div>
                  <div className="flex flex-col pt-2 mt-2 border-t border-surface-100">
                    <span className="text-[11px] text-surface-400 uppercase font-medium">Waktu Upload</span>
                    <span className="text-xs text-surface-600">{new Date(payment.createdAt).toLocaleString('id-ID')}</span>
                  </div>
                </div>
                
                {payment.status === 'Pending' && (
                  <div className="flex gap-2 pt-4 border-t border-surface-100">
                    <button 
                      onClick={() => handleVerify(payment._id, 'Verified')}
                      className="flex-1 bg-green-50 text-green-600 hover:bg-green-600 hover:text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle size={16} /> Verifikasi
                    </button>
                    <button 
                      onClick={() => handleVerify(payment._id, 'Rejected')}
                      className="flex-1 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1.5"
                    >
                      <XCircle size={16} /> Tolak
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PaymentVerification;
