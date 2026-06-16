import React, { useState, useEffect } from 'react';
import { History, Search, Building2, Calendar, Edit, Trash2, Plus, X } from 'lucide-react';
import api from '../../services/api';

const HistoryManagement = () => {
  const [histories, setHistories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    eventName: '',
    organizer: '',
    eventDate: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchHistories();
  }, []);

  const fetchHistories = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/histories');
      setHistories(data);
    } catch (error) {
      console.error('Error fetching histories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (history = null) => {
    if (history) {
      setFormData({
        eventName: history.eventName,
        organizer: history.organizer,
        eventDate: history.eventDate.split('T')[0]
      });
      setEditingId(history._id);
    } else {
      setFormData({
        eventName: '',
        organizer: '',
        eventDate: ''
      });
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/histories/${editingId}`, formData);
      } else {
        await api.post('/histories', formData);
      }
      setIsModalOpen(false);
      fetchHistories();
    } catch (error) {
      console.error('Error saving history:', error);
      alert('Gagal menyimpan riwayat');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus riwayat ini?')) {
      try {
        await api.delete(`/histories/${id}`);
        fetchHistories();
      } catch (error) {
        console.error('Error deleting history:', error);
        alert('Gagal menghapus riwayat');
      }
    }
  };

  const filteredHistories = histories.filter(h => 
    h.eventName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    h.organizer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Manajemen Riwayat</h1>
          <p className="text-surface-500 mt-1 text-sm">Kelola daftar acara yang pernah diselenggarakan</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-surface-400" />
            <input 
              type="text"
              placeholder="Cari acara/instansi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2.5 border border-surface-200 rounded-lg text-sm focus:ring-primary-500 focus:border-primary-500 w-full sm:w-64"
            />
          </div>
          <button 
            onClick={() => handleOpenModal()} 
            className="btn-primary flex items-center justify-center gap-2 px-6 py-2.5 shadow-sm whitespace-nowrap"
          >
            <Plus size={18} /> Tambah Riwayat
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-surface-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-50 border-b border-surface-200">
              <th className="p-4 font-semibold text-surface-600">Nama Acara</th>
              <th className="p-4 font-semibold text-surface-600">Penyelenggara / Instansi</th>
              <th className="p-4 font-semibold text-surface-600">Tanggal Acara</th>
              <th className="p-4 font-semibold text-surface-600 text-center w-32">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" className="p-8 text-center text-surface-500">Memuat data...</td>
              </tr>
            ) : filteredHistories.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-8 text-center text-surface-500">
                  {searchTerm ? 'Tidak ada data yang cocok dengan pencarian.' : 'Belum ada data riwayat.'}
                </td>
              </tr>
            ) : (
              filteredHistories.map((hist) => (
                <tr key={hist._id} className="border-b border-surface-100 hover:bg-surface-50 transition-colors">
                  <td className="p-4">
                    <div className="font-medium text-surface-900">{hist.eventName}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-surface-700">
                      <Building2 className="w-4 h-4 text-surface-400" />
                      {hist.organizer}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-surface-700">
                      <Calendar className="w-4 h-4 text-surface-400" />
                      {new Date(hist.eventDate).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  </td>
                  <td className="p-4 flex gap-2 justify-center">
                    <button 
                      onClick={() => handleOpenModal(hist)} 
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" 
                      title="Edit"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(hist._id)} 
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" 
                      title="Hapus"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-scale-in flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-100 bg-surface-50 shrink-0">
              <h3 className="font-display font-bold text-lg text-surface-900">
                {editingId ? 'Edit Riwayat' : 'Tambah Riwayat Baru'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="text-surface-400 hover:text-surface-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6">
              <form id="historyForm" onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Nama Acara/Kegiatan</label>
                  <input 
                    type="text" 
                    value={formData.eventName} 
                    onChange={e => setFormData({...formData, eventName: e.target.value})} 
                    className="input" 
                    placeholder="Contoh: Seminar Nasional Teknologi"
                    required 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Penyelenggara / Instansi</label>
                  <input 
                    type="text" 
                    value={formData.organizer} 
                    onChange={e => setFormData({...formData, organizer: e.target.value})} 
                    className="input" 
                    placeholder="Contoh: Himpunan Mahasiswa Informatika USK"
                    required 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-surface-700 mb-1.5">Tanggal Acara</label>
                  <input 
                    type="date" 
                    value={formData.eventDate} 
                    onChange={e => setFormData({...formData, eventDate: e.target.value})} 
                    className="input" 
                    required 
                  />
                </div>
              </form>
            </div>
            
            <div className="p-4 border-t border-surface-100 bg-surface-50 flex justify-end gap-3 shrink-0">
              <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">Batal</button>
              <button type="submit" form="historyForm" className="btn-primary px-6">
                {editingId ? 'Simpan Perubahan' : 'Tambah Riwayat'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryManagement;
