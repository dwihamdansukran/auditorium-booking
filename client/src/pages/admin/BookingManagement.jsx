import React, { useState, useEffect, useRef } from 'react';
import { Download, FileText, CheckCircle, XCircle, Trash2, Edit, Search, X } from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import api from '../../services/api';

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  
  const tableRef = useRef(null);

  useEffect(() => {
    fetchBookings();
    fetchCategories();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/bookings');
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data } = await api.get('/categories');
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    if (window.confirm(`Ubah status menjadi ${status}?`)) {
      try {
        await api.put(`/bookings/${id}/status`, { status });
        fetchBookings();
      } catch (error) {
        console.error('Error updating status:', error);
        alert('Gagal mengubah status');
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus data booking ini?')) {
      try {
        await api.delete(`/bookings/${id}`);
        fetchBookings();
      } catch (error) {
        console.error('Error deleting booking:', error);
      }
    }
  };

  const openEditModal = (booking) => {
    setEditData({
      ...booking,
      category: booking.category?._id || '',
      eventDate: booking.eventDate.split('T')[0] // Format for input type="date"
    });
    setIsEditModalOpen(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/bookings/${editData._id}`, editData);
      setIsEditModalOpen(false);
      fetchBookings();
    } catch (error) {
      console.error('Error updating booking:', error);
      alert('Gagal mengupdate booking');
    }
  };

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredBookings.map(b => ({
      'Nama Peminjam': b.name,
      'Instansi': b.institution,
      'Email': b.email,
      'No. HP': b.phone,
      'Kategori': b.category?.name || '-',
      'Tanggal Acara': new Date(b.eventDate).toLocaleDateString('id-ID'),
      'Waktu': b.eventTime,
      'Deskripsi': b.description,
      'Status': b.status
    })));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Bookings');
    XLSX.writeFile(workbook, 'Data_Booking_Auditorium.xlsx');
  };

  const exportPDF = async () => {
    const element = tableRef.current;
    if (!element) return;
    
    // Hide action column before printing
    const actionCells = element.querySelectorAll('.action-col');
    actionCells.forEach(cell => cell.style.display = 'none');

    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('l', 'pt', 'a4');
    
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.text("Laporan Booking Auditorium FMIPA USK", 40, 40);
    pdf.addImage(imgData, 'PNG', 40, 60, pdfWidth - 80, pdfHeight - 80);
    pdf.save('Laporan_Booking.pdf');

    // Restore action column
    actionCells.forEach(cell => cell.style.display = '');
  };

  const getStatusBadge = (status) => {
    const statusStyles = {
      'Pending': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'Approved': 'bg-blue-100 text-blue-800 border-blue-300',
      'Waiting Payment': 'bg-orange-100 text-orange-800 border-orange-300',
      'Waiting Verification': 'bg-indigo-100 text-indigo-800 border-indigo-300',
      'Completed': 'bg-green-100 text-green-800 border-green-300',
      'Rejected': 'bg-red-100 text-red-800 border-red-300',
    };
    return `px-3 py-1 rounded-full text-xs font-medium border ${statusStyles[status] || 'bg-gray-100 text-gray-800'}`;
  };

  const filteredBookings = bookings.filter(b => 
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (b.eventName && b.eventName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-6 max-w-full overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Manajemen Peminjaman</h1>
          <p className="text-surface-500 text-sm mt-1">Kelola permohonan penyewaan auditorium</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-400" />
            <input 
              type="text"
              placeholder="Cari nama/instansi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 border border-surface-200 rounded-lg text-sm focus:ring-primary-500 focus:border-primary-500 w-full sm:w-64"
            />
          </div>
          <button onClick={exportExcel} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2 shadow-sm text-sm font-medium">
            <Download size={16} /> Excel
          </button>
          <button onClick={exportPDF} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition flex items-center justify-center gap-2 shadow-sm text-sm font-medium">
            <FileText size={16} /> PDF
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-surface-200 overflow-x-auto" ref={tableRef}>
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-surface-50 border-b border-surface-200">
              <th className="p-4 font-semibold text-surface-600 text-sm">Peminjam</th>
              <th className="p-4 font-semibold text-surface-600 text-sm">Instansi</th>
              <th className="p-4 font-semibold text-surface-600 text-sm">Tanggal & Waktu</th>
              <th className="p-4 font-semibold text-surface-600 text-sm">Kategori</th>
              <th className="p-4 font-semibold text-surface-600 text-sm">Status</th>
              <th className="p-4 font-semibold text-surface-600 text-sm action-col text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-surface-500">Memuat data...</td>
              </tr>
            ) : filteredBookings.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-surface-500">
                  {searchTerm ? 'Tidak ada data yang cocok dengan pencarian.' : 'Belum ada data peminjaman.'}
                </td>
              </tr>
            ) : (
              filteredBookings.map((b) => (
                <tr key={b._id} className="border-b border-surface-100 hover:bg-surface-50">
                  <td className="p-4">
                    <div className="font-medium text-surface-900">{b.name}</div>
                    <div className="text-xs text-surface-500">{b.email} <br/> {b.phone}</div>
                  </td>
                  <td className="p-4 text-surface-700 text-sm">{b.institution}</td>
                  <td className="p-4 text-surface-700 text-sm">
                    {new Date(b.eventDate).toLocaleDateString('id-ID')} <br/>
                    <span className="text-surface-500">{b.eventTime}</span>
                  </td>
                  <td className="p-4 text-surface-700 text-sm">{b.category?.name || '-'}</td>
                  <td className="p-4">
                    <span className={getStatusBadge(b.status)}>{b.status}</span>
                  </td>
                  <td className="p-4 flex flex-wrap gap-1 justify-center action-col">
                    {b.status === 'Pending' && (
                      <>
                        <button onClick={() => handleUpdateStatus(b._id, 'Waiting Payment')} className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg" title="Setujui (Tunggu Pembayaran)">
                          <CheckCircle size={18} />
                        </button>
                        <button onClick={() => handleUpdateStatus(b._id, 'Rejected')} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Tolak">
                          <XCircle size={18} />
                        </button>
                      </>
                    )}
                    <button onClick={() => openEditModal(b)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg" title="Edit">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDelete(b._id)} className="p-1.5 text-surface-400 hover:text-red-600 hover:bg-red-50 rounded-lg" title="Hapus">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && editData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-100 bg-surface-50 shrink-0">
              <h3 className="font-display font-bold text-lg text-surface-900">Edit Data Booking</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-surface-400 hover:text-surface-600 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <form id="editForm" onSubmit={handleEditSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">Nama Peminjam</label>
                    <input type="text" value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})} className="input" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">Instansi</label>
                    <input type="text" value={editData.institution} onChange={e => setEditData({...editData, institution: e.target.value})} className="input" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">Email</label>
                    <input type="email" value={editData.email} onChange={e => setEditData({...editData, email: e.target.value})} className="input" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">No. HP</label>
                    <input type="tel" value={editData.phone} onChange={e => setEditData({...editData, phone: e.target.value})} className="input" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">Kategori</label>
                    <select value={editData.category} onChange={e => setEditData({...editData, category: e.target.value})} className="input">
                      <option value="">Pilih Kategori</option>
                      {categories.map(c => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">Status</label>
                    <select value={editData.status} onChange={e => setEditData({...editData, status: e.target.value})} className="input">
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Waiting Payment">Waiting Payment</option>
                      <option value="Waiting Verification">Waiting Verification</option>
                      <option value="Completed">Completed</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">Tanggal Acara</label>
                    <input type="date" value={editData.eventDate} onChange={e => setEditData({...editData, eventDate: e.target.value})} className="input" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1">Waktu</label>
                    <input type="text" value={editData.eventTime} onChange={e => setEditData({...editData, eventTime: e.target.value})} className="input" required placeholder="08:00 - 12:00" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-surface-700 mb-1">Deskripsi / Catatan</label>
                    <textarea value={editData.description} onChange={e => setEditData({...editData, description: e.target.value})} className="input min-h-[100px]"></textarea>
                  </div>
                </div>
              </form>
            </div>
            
            <div className="p-4 border-t border-surface-100 bg-surface-50 flex justify-end gap-3 shrink-0">
              <button type="button" onClick={() => setIsEditModalOpen(false)} className="btn-secondary">Batal</button>
              <button type="submit" form="editForm" className="btn-primary px-6">Simpan Perubahan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingManagement;
