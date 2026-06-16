import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendHtmlEmail = async (to, subject, htmlContent) => {
  try {
    const mailOptions = {
      from: `"Auditorium FMIPA USK" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};

export const sendBookingApproved = async (to, booking) => {
  const subject = `Booking Auditorium Disetujui - ${booking.eventName || booking.name}`;
  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2 style="color: #0c85f1;">Booking Disetujui</h2>
      <p>Halo <strong>${booking.name}</strong>,</p>
      <p>Permohonan peminjaman Auditorium FMIPA USK untuk acara <strong>${booking.eventName || booking.description}</strong> telah disetujui.</p>
      <p>Detail Booking:</p>
      <ul>
        <li><strong>Instansi:</strong> ${booking.institution}</li>
        <li><strong>Tanggal Acara:</strong> ${new Date(booking.eventDate).toLocaleDateString('id-ID')}</li>
        <li><strong>Waktu:</strong> ${booking.eventTime}</li>
      </ul>
      <p>Silakan melakukan pembayaran dan upload bukti pembayaran untuk memverifikasi booking Anda melalui tautan berikut:</p>
      <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/tracking" style="display: inline-block; padding: 10px 20px; background-color: #0c85f1; color: white; text-decoration: none; border-radius: 5px;">Lacak Status & Upload Pembayaran</a>
      <br/><br/>
      <p>Terima kasih,<br/>Tim Pengelola Auditorium FMIPA USK</p>
    </div>
  `;
  return sendHtmlEmail(to, subject, html);
};

export const sendBookingRejected = async (to, booking) => {
  const subject = `Booking Auditorium Ditolak - ${booking.eventName || booking.name}`;
  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2 style="color: #e11d48;">Booking Ditolak</h2>
      <p>Halo <strong>${booking.name}</strong>,</p>
      <p>Mohon maaf, permohonan peminjaman Auditorium FMIPA USK untuk acara <strong>${booking.eventName || booking.description}</strong> pada tanggal <strong>${new Date(booking.eventDate).toLocaleDateString('id-ID')}</strong> tidak dapat kami setujui.</p>
      <p>Silakan hubungi admin untuk informasi lebih lanjut atau melakukan permohonan dengan jadwal yang berbeda.</p>
      <br/>
      <p>Terima kasih,<br/>Tim Pengelola Auditorium FMIPA USK</p>
    </div>
  `;
  return sendHtmlEmail(to, subject, html);
};

export const sendPaymentVerified = async (to, booking) => {
  const subject = `Pembayaran Terverifikasi - ${booking.eventName || booking.name}`;
  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2 style="color: #10b981;">Pembayaran Terverifikasi</h2>
      <p>Halo <strong>${booking.name}</strong>,</p>
      <p>Pembayaran untuk penyewaan Auditorium FMIPA USK pada tanggal <strong>${new Date(booking.eventDate).toLocaleDateString('id-ID')}</strong> telah berhasil diverifikasi.</p>
      <p>Status booking Anda kini <strong>Completed</strong>. Anda dapat menggunakan fasilitas auditorium pada jadwal yang telah ditentukan.</p>
      <br/>
      <p>Terima kasih,<br/>Tim Pengelola Auditorium FMIPA USK</p>
    </div>
  `;
  return sendHtmlEmail(to, subject, html);
};
