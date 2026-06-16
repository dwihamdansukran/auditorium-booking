import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import api from '../../services/api';

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/categories');
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, { name, price: Number(price) });
      } else {
        await api.post('/categories', { name, price: Number(price) });
      }
      setName('');
      setPrice('');
      setEditingId(null);
      fetchCategories();
    } catch (error) {
      console.error('Error saving category:', error);
      alert('Gagal menyimpan kategori');
    }
  };

  const handleEdit = (cat) => {
    setName(cat.name);
    setPrice(cat.price);
    setEditingId(cat._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus kategori ini?')) {
      try {
        await api.delete(`/categories/${id}`);
        fetchCategories();
      } catch (error) {
        console.error('Error deleting category:', error);
        alert('Gagal menghapus kategori');
      }
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold font-display text-surface-900">Manajemen Tarif Sewa</h1>
        <p className="text-surface-500 mt-1 text-sm">Kelola kategori penyewa dan tarif sewa auditorium</p>
      </div>
      
      <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-surface-200 flex flex-col md:flex-row gap-4 md:items-end">
        <div className="flex-1">
          <label className="block text-sm font-medium text-surface-700 mb-1.5">Nama Kategori</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            className="input"
            placeholder="Contoh: Instansi Pemerintah"
            required
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-surface-700 mb-1.5">Tarif (Rp)</label>
          <input 
            type="number" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            className="input"
            placeholder="Contoh: 1500000"
            required
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto mt-2 md:mt-0">
          {editingId && (
            <button type="button" onClick={() => {setEditingId(null); setName(''); setPrice('');}} className="btn-secondary flex-1 md:flex-none justify-center">
              Batal
            </button>
          )}
          <button type="submit" className="btn-primary flex-1 md:flex-none justify-center flex items-center gap-2 px-6 py-2.5">
            {editingId ? <Edit size={18} /> : <Plus size={18} />}
            {editingId ? 'Update' : 'Tambah'}
          </button>
        </div>
      </form>

      <div className="bg-white rounded-2xl shadow-sm border border-surface-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-50 border-b border-surface-200">
              <th className="p-4 font-semibold text-surface-600">Kategori Penyewa</th>
              <th className="p-4 font-semibold text-surface-600">Tarif Sewa (Rp)</th>
              <th className="p-4 font-semibold text-surface-600 text-center w-32">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="3" className="p-8 text-center text-surface-500">Memuat data...</td>
              </tr>
            ) : categories.length === 0 ? (
              <tr>
                <td colSpan="3" className="p-8 text-center text-surface-500">Belum ada data tarif.</td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat._id} className="border-b border-surface-100 hover:bg-surface-50 transition-colors">
                  <td className="p-4 font-medium text-surface-900">{cat.name}</td>
                  <td className="p-4 text-surface-600 font-mono">Rp {cat.price.toLocaleString('id-ID')}</td>
                  <td className="p-4 flex gap-2 justify-center">
                    <button onClick={() => handleEdit(cat)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => handleDelete(cat._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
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

export default CategoryManagement;
