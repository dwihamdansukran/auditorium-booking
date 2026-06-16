import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { X, Calendar as CalendarIcon, Clock, Building2, User, Phone, Mail } from 'lucide-react';
import api from '../../services/api';

const ScheduleManagement = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/bookings');
      
      // Filter only approved/completed bookings for schedule
      const scheduledBookings = data.filter(b => 
        ['Approved', 'Waiting Payment', 'Waiting Verification', 'Completed'].includes(b.status)
      );

      const calendarEvents = scheduledBookings.map(b => ({
        id: b._id,
        title: `${b.eventName || b.name}`,
        date: b.eventDate.split('T')[0], // Extract YYYY-MM-DD
        color: b.status === 'Completed' ? '#10b981' : // Green
               b.status === 'Approved' ? '#3b82f6' : // Blue
               '#f59e0b', // Yellow
        extendedProps: {
          name: b.name,
          institution: b.institution,
          phone: b.phone,
          email: b.email,
          time: b.eventTime,
          status: b.status,
          description: b.description
        }
      }));

      setEvents(calendarEvents);
    } catch (error) {
      console.error('Error fetching schedules:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEventClick = (info) => {
    setSelectedEvent({
      title: info.event.title,
      date: info.event.start,
      ...info.event.extendedProps
    });
  };

  const closeModal = () => {
    setSelectedEvent(null);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Manajemen Jadwal</h1>
          <p className="text-surface-500 mt-1 text-sm">Lihat jadwal kegiatan di auditorium</p>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-surface-200 relative min-h-[500px]">
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm z-10 rounded-2xl">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-200 border-t-primary-600"></div>
          </div>
        ) : null}

        <div className="mb-6 flex flex-wrap gap-4 text-sm font-medium">
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#10b981]"></span> Selesai (Completed)</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#3b82f6]"></span> Disetujui (Belum Bayar)</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#f59e0b]"></span> Menunggu Pembayaran/Verifikasi</div>
        </div>
        
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <FullCalendar
              plugins={[dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              height="auto"
              events={events}
              eventClick={handleEventClick}
              headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,dayGridWeek'
              }}
            />
          </div>
        </div>
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-surface-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-scale-in">
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-100 bg-surface-50">
              <h3 className="font-display font-bold text-lg text-surface-900">Detail Kegiatan</h3>
              <button onClick={closeModal} className="text-surface-400 hover:text-surface-600 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <h4 className="text-xl font-bold text-surface-900 mb-2 leading-tight">{selectedEvent.title}</h4>
                <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase border ${
                  selectedEvent.status === 'Completed' ? 'bg-green-100 text-green-800 border-green-200' :
                  selectedEvent.status === 'Approved' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                  'bg-yellow-100 text-yellow-800 border-yellow-200'
                }`}>
                  {selectedEvent.status}
                </span>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <CalendarIcon className="h-5 w-5 text-surface-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-surface-500 font-medium mb-0.5">Tanggal Acara</p>
                    <p className="text-sm text-surface-900">{selectedEvent.date ? selectedEvent.date.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '-'}</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Clock className="h-5 w-5 text-surface-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-surface-500 font-medium mb-0.5">Waktu</p>
                    <p className="text-sm text-surface-900">{selectedEvent.time || '-'}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <User className="h-5 w-5 text-surface-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-surface-500 font-medium mb-0.5">Peminjam</p>
                    <p className="text-sm text-surface-900">{selectedEvent.name}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Building2 className="h-5 w-5 text-surface-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-surface-500 font-medium mb-0.5">Instansi</p>
                    <p className="text-sm text-surface-900">{selectedEvent.institution}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Phone className="h-5 w-5 text-surface-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-surface-500 font-medium mb-0.5">No. HP</p>
                    <p className="text-sm text-surface-900">{selectedEvent.phone}</p>
                  </div>
                </div>

                {selectedEvent.description && (
                  <div className="pt-4 mt-2 border-t border-surface-100">
                    <p className="text-xs text-surface-500 font-medium mb-1.5">Deskripsi/Catatan</p>
                    <p className="text-sm text-surface-700 bg-surface-50 p-3 rounded-lg border border-surface-100 whitespace-pre-wrap">
                      {selectedEvent.description}
                    </p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="p-4 border-t border-surface-100 bg-surface-50 flex justify-end">
              <button onClick={closeModal} className="btn-secondary">Tutup</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleManagement;
