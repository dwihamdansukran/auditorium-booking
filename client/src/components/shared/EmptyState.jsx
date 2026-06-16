import React from 'react';
import { Inbox } from 'lucide-react';
import Button from '../ui/Button';

const EmptyState = ({
  icon: Icon = Inbox,
  title = 'Belum ada data',
  description = 'Data yang Anda cari belum tersedia saat ini.',
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center py-16 px-6 text-center ${className}`}>
      <div className="w-16 h-16 rounded-2xl bg-surface-100 flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-surface-400" />
      </div>
      <h3 className="font-display text-lg font-semibold text-surface-800 mb-1">
        {title}
      </h3>
      <p className="text-sm text-surface-500 max-w-sm mb-6">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
