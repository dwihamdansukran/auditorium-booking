import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import api from '../../services/api';

const FacilityManagement = () => {
  const [facilities, setFacilities] = useState([]);
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFacilities();
  }, []);

  const fetchFacilities = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/facilities');
      setFacilities(data);
    } catch (error) {
      console.error('Error fetching facilities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/facilities/${editingId}`, { name });
      } else {
        await api.post('/facilities', { name });
      }
      setName('');
      setEditingId(null);
      fetchFacilities();
    } catch (error) {
      console.error('Error saving facility:', error);
      alert('Gagal menyimpan fasilitas');
    }
  };

  const handleEdit = (fac) => {
    setName(fac.name);
    setEditingId(fac._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus fasilitas ini?')) {
      try {
        await api.delete(`/facilities/${id}`);
        fetchFacilities();
      } catch (error) {
        console.error('Error deleting facility:', error);
        alert('Gagal menghapus fasilitas');
      }
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-display text-surface-900">Manajemen Fasilitas</h1>
        <p className="text-surface-500 mt-1 text-sm">Kelola daftar fasilitas yang tersedia di auditorium</p>
      </div>
      
      <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-surface-200 flex flex-col sm:flex-row gap-4 sm:items-end">
        <div className="flex-1">
          <label className="block text-sm font-medium text-surface-700 mb-1.5">Nama Fasilitas</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            className="input"
            placeholder="Contoh: Sound System"
            required
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
          {editingId && (
            <button type="button" onClick={() => {setEditingId(null); setName('');}} className="btn-secondary flex-1 sm:flex-none justify-center">
              Batal
            </button>
          )}
          <button type="submit" className="btn-primary flex-1 sm:flex-none justify-center flex items-center gap-2 px-6 py-2.5">
            {editingId ? <Edit size={18} /> : <Plus size={18} />}
            {editingId ? 'Update' : 'Tambah'}
          </button>
        </div>
      </form>

      <div className="bg-white rounded-2xl shadow-sm border border-surface-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-50 border-b border-surface-200">
              <th className="p-4 font-semibold text-surface-600">Nama Fasilitas</th>
              <th className="p-4 font-semibold text-surface-600 text-center w-32">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="2" className="p-8 text-center text-surface-500">Memuat data...</td>
              </tr>
            ) : facilities.length === 0 ? (
              <tr>
                <td colSpan="2" className="p-8 text-center text-surface-500">Belum ada data fasilitas.</td>
              </tr>
            ) : (
              facilities.map((fac) => (
                <tr key={fac._id} className="border-b border-surface-100 hover:bg-surface-50 transition-colors">
                  <td className="p-4 font-medium text-surface-900">{fac.name}</td>
                  <td className="p-4 flex gap-2 justify-center">
                    <button onClick={() => handleEdit(fac)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDelete(fac._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FacilityManagement;
