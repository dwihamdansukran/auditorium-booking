import React, { useState, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Upload, CheckCircle, Image as ImageIcon, X } from 'lucide-react';
import api from '../services/api';

const UploadPayment = () => {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get('bookingId');
  const [amount, setAmount] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
        setError('Ukuran file maksimal 5MB');
        return;
      }
      setFile(selectedFile);
      setError('');
      
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!bookingId) {
      setError('Booking ID tidak ditemukan. Silakan akses halaman ini melalui link dari email atau halaman pelacakan.');
      return;
    }
    if (!file) {
      setError('Bukti pembayaran wajib diunggah.');
      return;
    }

    const formData = new FormData();
    formData.append('bookingId', bookingId);
    formData.append('amount', amount);
    formData.append('proofImage', file);

    setLoading(true);
    try {
      await api.post('/payments', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mengupload bukti pembayaran. Silakan coba lagi.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-surface-50 py-12 px-4 sm:px-6">
        <div className="max-w-md w-full glass-card p-8 text-center animate-scale-in">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-display font-bold text-surface-900 mb-2">Upload Berhasil!</h2>
          <p className="text-surface-600 mb-8">
            Bukti pembayaran Anda telah kami terima dan sedang diverifikasi oleh admin. Kami akan mengirimkan email konfirmasi setelah pembayaran divalidasi.
          </p>
          <div className="space-y-3">
            <Link to="/tracking" className="btn-secondary w-full justify-center">Kembali ke Pelacakan</Link>
            <Link to="/" className="btn-primary w-full justify-center">Ke Halaman Utama</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-surface-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-surface-900 mb-3">Upload Bukti Pembayaran</h1>
          <p className="text-surface-600 max-w-xl mx-auto">
            Silakan unggah bukti transfer pembayaran sesuai dengan tarif yang telah disetujui.
          </p>
        </div>
        
        <div className="glass-card p-6 sm:p-8">
          {error && (
            <div className="mb-6 bg-red-50 text-red-600 p-4 rounded-xl border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1.5">Booking ID</label>
              <input 
                type="text" 
                value={bookingId || ''} 
                disabled 
                className="input bg-surface-100 text-surface-500 border-surface-200"
                placeholder={!bookingId ? "ID tidak ditemukan" : ""}
              />
              {!bookingId && <p className="text-red-500 text-xs mt-1">Harap akses halaman ini melalui halaman pelacakan.</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1.5">Jumlah Transfer (Rp)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-surface-500 font-medium">Rp</span>
                </div>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="input pl-12"
                  placeholder="Contoh: 1500000"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1.5">Upload File Bukti (JPG/PNG/PDF)</label>
              
              {!preview ? (
                <div 
                  className="border-2 border-dashed border-surface-300 rounded-xl p-8 text-center hover:bg-surface-50 hover:border-primary-400 transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input 
                    type="file" 
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    ref={fileInputRef}
                  />
                  <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-4 text-primary-600">
                    <Upload className="w-6 h-6" />
                  </div>
                  <p className="font-medium text-surface-900 mb-1">Klik untuk upload atau drag & drop</p>
                  <p className="text-sm text-surface-500">PNG, JPG atau PDF (Maks. 5MB)</p>
                </div>
              ) : (
                <div className="relative rounded-xl overflow-hidden border border-surface-200 bg-surface-50 p-2">
                  <button 
                    type="button"
                    onClick={removeFile}
                    className="absolute top-4 right-4 p-1.5 bg-white rounded-full text-surface-500 hover:text-red-500 shadow-sm transition-colors z-10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {file?.type.includes('image') ? (
                    <img src={preview} alt="Preview" className="w-full max-h-64 object-contain rounded-lg" />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-48 bg-surface-100 rounded-lg">
                      <ImageIcon className="w-12 h-12 text-surface-400 mb-2" />
                      <span className="text-surface-600 font-medium">{file?.name}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-surface-100">
              <button 
                type="submit" 
                disabled={loading || !bookingId || !file || !amount}
                className="btn-primary w-full py-3.5 text-base shadow-lg shadow-primary-600/20 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Upload size={20} /> 
                    Kirim Bukti Pembayaran
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadPayment;
