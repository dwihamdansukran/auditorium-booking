import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { LayoutDashboard, CalendarClock, CheckCircle, XCircle, DollarSign } from 'lucide-react';
import api from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalBooking: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    totalPendapatan: 0
  });
  const [monthlyData, setMonthlyData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  const COLORS = ['#0c85f1', '#eab308', '#c026d3']; // Primary, Yellow, Purple

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const { data: bookings } = await api.get('/bookings');
      const { data: payments } = await api.get('/payments');

      // Calculate Stats
      let totalBooking = bookings.length;
      let pending = 0;
      let approved = 0;
      let rejected = 0;
      let totalPendapatan = 0;

      bookings.forEach(b => {
        if (b.status === 'Pending') pending++;
        if (b.status === 'Approved' || b.status === 'Completed' || b.status === 'Waiting Payment' || b.status === 'Waiting Verification') approved++;
        if (b.status === 'Rejected') rejected++;
      });

      payments.forEach(p => {
        if (p.status === 'Verified') totalPendapatan += p.amount;
      });

      setStats({ totalBooking, pending, approved, rejected, totalPendapatan });

      // Monthly Data Simulation
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
      const mData = months.map(m => ({ name: m, booking: 0, pendapatan: 0 }));
      
      bookings.forEach(b => {
        const monthIndex = new Date(b.createdAt).getMonth();
        mData[monthIndex].booking++;
      });

      payments.forEach(p => {
        if (p.status === 'Verified') {
          const monthIndex = new Date(p.createdAt).getMonth();
          mData[monthIndex].pendapatan += p.amount;
        }
      });
      setMonthlyData(mData);

      // Category Data Simulation
      const catCount = {};
      bookings.forEach(b => {
        const catName = b.category?.name || 'Lainnya';
        catCount[catName] = (catCount[catName] || 0) + 1;
      });
      const cData = Object.keys(catCount).map(key => ({
        name: key,
        value: catCount[key]
      }));
      setCategoryData(cData);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon: Icon, colorClass, format = false }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-surface-200 flex items-center gap-4 hover:shadow-md transition-shadow">
      <div className={`p-4 rounded-xl ${colorClass}`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm font-medium text-surface-500 uppercase tracking-wider mb-1">{title}</p>
        <p className="text-2xl font-bold font-display text-surface-900">
          {format ? `Rp ${value.toLocaleString('id-ID')}` : value}
        </p>
      </div>
    </div>
  );

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold font-display text-surface-900 tracking-tight">Dashboard Utama</h1>
          <p className="text-surface-500 mt-1">Ringkasan aktivitas penyewaan auditorium FMIPA USK.</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
            <StatCard title="Total Booking" value={stats.totalBooking} icon={LayoutDashboard} colorClass="bg-blue-50 text-blue-600" />
            <StatCard title="Pending" value={stats.pending} icon={CalendarClock} colorClass="bg-yellow-50 text-yellow-600" />
            <StatCard title="Disetujui" value={stats.approved} icon={CheckCircle} colorClass="bg-green-50 text-green-600" />
            <StatCard title="Ditolak" value={stats.rejected} icon={XCircle} colorClass="bg-red-50 text-red-600" />
            <StatCard title="Pendapatan" value={stats.totalPendapatan} icon={DollarSign} colorClass="bg-purple-50 text-purple-600" format />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chart: Booking per Bulan */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-surface-200">
              <h3 className="text-lg font-bold font-display text-surface-900 mb-6">Statistik Booking & Pendapatan</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }}/>
                    <Line yAxisId="left" type="monotone" dataKey="booking" name="Jumlah Booking" stroke="#0c85f1" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                    <Line yAxisId="right" type="monotone" dataKey="pendapatan" name="Pendapatan (Rp)" stroke="#c026d3" strokeWidth={3} dot={{r: 4, strokeWidth: 2}} activeDot={{r: 6}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart: Category Distribution */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-surface-200">
              <h3 className="text-lg font-bold font-display text-surface-900 mb-6">Distribusi Kategori</h3>
              <div className="h-64 flex justify-center items-center">
                {categoryData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-surface-500">Belum ada data kategori</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
