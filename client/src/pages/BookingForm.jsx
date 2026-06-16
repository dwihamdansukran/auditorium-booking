import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, Users, Building2, FileText, CheckCircle, ArrowRight, Mail, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const BookingForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get('/categories');
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const onSubmit = async (data) => {
    setLoading(true);
    setSubmitError('');
    try {
      const payload = {
        name: data.penanggung_jawab,
        institution: data.instansi,
        email: data.email,
        phone: data.telepon,
        category: data.kategori,
        eventDate: data.tanggal,
        eventTime: `${data.waktu_mulai} - ${data.waktu_selesai}`,
        description: `${data.nama_acara}\n\nPeserta: ${data.peserta}\n\nCatatan: ${data.catatan || '-'}`,
      };
      
      await api.post('/bookings', payload);
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submit Error:", error);
      setSubmitError(error.response?.data?.message || 'Terjadi kesalahan saat mengirim form. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-surface-50 py-12 px-4 sm:px-6">
        <div className="max-w-md w-full glass-card p-8 text-center animate-scale-in">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-display font-bold text-surface-900 mb-2">Booking Berhasil Diajukan!</h2>
          <p className="text-surface-600 mb-8">
            Terima kasih. Permohonan peminjaman auditorium Anda telah kami terima. Admin akan memverifikasi permohonan Anda maksimal dalam 1-3 hari kerja.
          </p>
          <div className="space-y-3">
            <Link to="/jadwal" className="btn-primary w-full justify-center">Lihat Jadwal</Link>
            <Link to="/" className="btn-secondary w-full justify-center">Kembali ke Beranda</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-surface-900">Formulir Booking</h1>
          <p className="text-surface-600 mt-3 max-w-xl mx-auto">
            Isi detail acara Anda di bawah ini. Pastikan Anda telah memeriksa ketersediaan tanggal pada halaman jadwal.
          </p>
        </div>

        <div className="glass-card overflow-hidden">
          {submitError && (
            <div className="bg-red-50 text-red-600 p-4 m-6 mb-0 rounded-lg border border-red-200">
              {submitError}
            </div>
          )}
          
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-8 space-y-8">
            
            {/* Informasi Instansi */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="h-5 w-5 text-primary-600" />
                <h3 className="text-lg font-semibold text-surface-900">Informasi Pemohon</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Kategori Peminjam *</label>
                  <select 
                    className={`input ${errors.kategori ? 'input-error' : ''}`}
                    {...register("kategori", { required: true })}
                  >
                    <option value="">Pilih Kategori</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>{cat.name} (Rp {cat.price.toLocaleString('id-ID')})</option>
                    ))}
                  </select>
                  {errors.kategori && <p className="text-red-500 text-xs mt-1">Kategori wajib dipilih</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Nama Instansi/Organisasi *</label>
                  <input 
                    type="text" 
                    className={`input ${errors.instansi ? 'input-error' : ''}`}
                    placeholder="Contoh: BEM FMIPA USK"
                    {...register("instansi", { required: true })}
                  />
                  {errors.instansi && <p className="text-red-500 text-xs mt-1">Nama instansi wajib diisi</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Nama Penanggung Jawab *</label>
                  <input 
                    type="text" 
                    className={`input ${errors.penanggung_jawab ? 'input-error' : ''}`}
                    placeholder="Nama lengkap"
                    {...register("penanggung_jawab", { required: true })}
                  />
                  {errors.penanggung_jawab && <p className="text-red-500 text-xs mt-1">Nama wajib diisi</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Email *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Mail className="h-4 w-4 text-surface-400" />
                    </div>
                    <input 
                      type="email" 
                      className={`input pl-10 ${errors.email ? 'input-error' : ''}`}
                      placeholder="email@contoh.com"
                      {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1">Email tidak valid</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">No. WhatsApp/HP *</label>
                  <input 
                    type="tel" 
                    className={`input ${errors.telepon ? 'input-error' : ''}`}
                    placeholder="08123456789"
                    {...register("telepon", { required: true })}
                  />
                  {errors.telepon && <p className="text-red-500 text-xs mt-1">Nomor telepon wajib diisi</p>}
                </div>
              </div>
            </section>

            <div className="h-px bg-surface-200"></div>

            {/* Informasi Acara */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <FileText className="h-5 w-5 text-primary-600" />
                <h3 className="text-lg font-semibold text-surface-900">Detail Acara</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Nama Acara *</label>
                  <input 
                    type="text" 
                    className={`input ${errors.nama_acara ? 'input-error' : ''}`}
                    placeholder="Contoh: Seminar Nasional Teknologi"
                    {...register("nama_acara", { required: true })}
                  />
                  {errors.nama_acara && <p className="text-red-500 text-xs mt-1">Nama acara wajib diisi</p>}
                </div>
                
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Tanggal Acara *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Calendar className="h-4 w-4 text-surface-400" />
                    </div>
                    <input 
                      type="date" 
                      className={`input pl-10 ${errors.tanggal ? 'input-error' : ''}`}
                      {...register("tanggal", { required: true })}
                    />
                  </div>
                  {errors.tanggal && <p className="text-red-500 text-xs mt-1">Tanggal wajib diisi</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Waktu Mulai *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Clock className="h-4 w-4 text-surface-400" />
                    </div>
                    <input 
                      type="time" 
                      className={`input pl-10 ${errors.waktu_mulai ? 'input-error' : ''}`}
                      {...register("waktu_mulai", { required: true })}
                    />
                  </div>
                  {errors.waktu_mulai && <p className="text-red-500 text-xs mt-1">Waktu mulai wajib diisi</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Waktu Selesai *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Clock className="h-4 w-4 text-surface-400" />
                    </div>
                    <input 
                      type="time" 
                      className={`input pl-10 ${errors.waktu_selesai ? 'input-error' : ''}`}
                      {...register("waktu_selesai", { required: true })}
                    />
                  </div>
                  {errors.waktu_selesai && <p className="text-red-500 text-xs mt-1">Waktu selesai wajib diisi</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Jumlah Peserta *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Users className="h-4 w-4 text-surface-400" />
                    </div>
                    <input 
                      type="number" 
                      className={`input pl-10 ${errors.peserta ? 'input-error' : ''}`}
                      placeholder="Contoh: 300"
                      {...register("peserta", { required: true, min: 10, max: 1000 })}
                    />
                  </div>
                  {errors.peserta && <p className="text-red-500 text-xs mt-1">Jumlah peserta tidak valid</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Catatan/Kebutuhan Khusus</label>
                  <textarea 
                    className="input min-h-[100px] resize-y py-3"
                    placeholder="Contoh: Butuh meja registrasi tambahan, setting kursi bentuk U, dll."
                    {...register("catatan")}
                  ></textarea>
                </div>
              </div>
            </section>

            <div className="pt-4">
              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary w-full py-3.5 text-base shadow-lg shadow-primary-600/20 flex items-center justify-center gap-2"
              >
                {loading ? 'Mengirim...' : (
                  <>
                    Ajukan Booking
                    <ArrowRight className="h-5 w-5" />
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

export default BookingForm;
