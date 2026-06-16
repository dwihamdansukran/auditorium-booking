import React from 'react';
import { Clock, CheckCircle, XCircle, AlertCircle, Loader2 } from 'lucide-react';

const statusConfig = {
  pending: {
    label: 'Menunggu',
    className: 'badge-pending',
    icon: Clock,
  },
  approved: {
    label: 'Disetujui',
    className: 'badge-approved',
    icon: CheckCircle,
  },
  rejected: {
    label: 'Ditolak',
    className: 'badge-rejected',
    icon: XCircle,
  },
  waiting_payment: {
    label: 'Menunggu Pembayaran',
    className: 'badge-waiting',
    icon: AlertCircle,
  },
  waiting_verification: {
    label: 'Menunggu Verifikasi',
    className: 'badge-waiting',
    icon: Loader2,
  },
  completed: {
    label: 'Selesai',
    className: 'badge-completed',
    icon: CheckCircle,
  },
};

const StatusBadge = ({ status, showIcon = true, customLabel }) => {
  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <span className={config.className}>
      {showIcon && <Icon className="h-3 w-3 mr-1" />}
      {customLabel || config.label}
    </span>
  );
};

export default StatusBadge;
