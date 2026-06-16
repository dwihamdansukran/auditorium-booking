import React, { useState, useEffect } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { X, Calendar as CalendarIcon, Clock, Building2 } from 'lucide-react';
import api from '../services/api';

const Jadwal = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get('/bookings/public');
        const formattedEvents = data.map(booking => {
          let bgColor = '#3b82f6'; // default blue
          let borderColor = '#2563eb';
          
          if (booking.status === 'Completed') {
            bgColor = '#10b981'; // green
            borderColor = '#059669';
          } else if (booking.status === 'Approved' || booking.status === 'Waiting Payment' || booking.status === 'Waiting Verification') {
            bgColor = '#f59e0b'; // yellow
            borderColor = '#d97706';
          }

          return {
            id: booking._id,
            title: booking.eventName || booking.name,
            start: booking.eventDate.split('T')[0],
            backgroundColor: bgColor,
            borderColor: borderColor,
            extendedProps: {
              institution: booking.institution,
              time: booking.eventTime,
              status: booking.status
            }
          };
        });
        setEvents(formattedEvents);
      } catch (error) {
        console.error('Error fetching schedule:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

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
    <div className="py-12 bg-surface-50 min-h-screen relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-surface-900">Jadwal Peminjaman</h1>
          <p className="text-surface-600 mt-2">Lihat ketersediaan auditorium sebelum melakukan booking.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Legend */}
          <div className="lg:col-span-1 space-y-4">
            <div className="card p-6">
              <h3 className="font-semibold text-surface-900 mb-4">Keterangan Warna</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full bg-[#10b981]"></span>
                  <span className="text-surface-700">Telah Dibooking (Completed)</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-4 h-4 rounded-full bg-[#f59e0b]"></span>
                  <span className="text-surface-700">Proses Pembayaran</span>
                </li>
              </ul>
            </div>
            
            <div className="card p-6 bg-primary-50 border-primary-100">
              <h3 className="font-semibold text-primary-900 mb-2">Ingin Booking?</h3>
              <p className="text-sm text-primary-700 mb-4">
                Pastikan tanggal yang Anda inginkan belum dibooking (warna hijau/kuning).
              </p>
              <a href="/booking" className="btn-primary w-full text-center block">
                Booking Sekarang
              </a>
            </div>
          </div>

          {/* Calendar */}
          <div className="lg:col-span-3 card p-6 overflow-x-auto relative min-h-[500px]">
            {loading ? (
              <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm z-10">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-200 border-t-primary-600"></div>
              </div>
            ) : null}
            <div className="min-w-[700px]">
              <FullCalendar
                plugins={[dayGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                events={events}
                eventClick={handleEventClick}
                headerToolbar={{
                  left: 'prev,next today',
                  center: 'title',
                  right: 'dayGridMonth'
                }}
                height="auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-surface-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-scale-in">
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-100 bg-surface-50">
              <h3 className="font-display font-bold text-lg text-surface-900">Detail Acara</h3>
              <button onClick={closeModal} className="text-surface-400 hover:text-surface-600 transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <h4 className="text-xl font-bold text-primary-700 mb-1">{selectedEvent.title}</h4>
                <div className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-surface-100 text-surface-700">
                  {selectedEvent.status}
                </div>
              </div>
              
              <div className="space-y-3 mt-4 pt-4 border-t border-surface-100">
                <div className="flex items-start gap-3">
                  <Building2 className="h-5 w-5 text-surface-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-surface-500 font-medium">Instansi</p>
                    <p className="text-sm text-surface-900">{selectedEvent.institution}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarIcon className="h-5 w-5 text-surface-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-surface-500 font-medium">Tanggal</p>
                    <p className="text-sm text-surface-900">
                      {selectedEvent.date ? selectedEvent.date.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '-'}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-surface-400 mt-0.5" />
                  <div>
                    <p className="text-xs text-surface-500 font-medium">Waktu</p>
                    <p className="text-sm text-surface-900">{selectedEvent.time || '-'}</p>
                  </div>
                </div>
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

export default Jadwal;
