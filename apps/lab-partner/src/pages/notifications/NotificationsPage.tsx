import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCircle2, ShieldAlert, Check } from 'lucide-react';
import { SimpleCard as Card } from '@sync-platform/ui';
import { Button } from '@sync-platform/ui';
import { useNotificationStore } from '../../store/notificationStore';

export const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { notifications, markAsRead, markAllAsRead } = useNotificationStore();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Notification Center</h1>
          <p className="text-xs text-zinc-500">
            Real-time critical value warnings, STAT order assignments, and validation request alerts.
          </p>
        </div>
        <Button variant="outline" size="sm" leftIcon={<Check className="w-4 h-4" />} onClick={markAllAsRead}>
          Mark All as Read
        </Button>
      </div>

      <Card padding="none">
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                markAsRead(n.id);
                if (n.orderId) navigate(`/order/${n.orderId}`);
              }}
              className={`p-4 flex items-start gap-3 cursor-pointer transition-colors ${
                !n.read ? 'bg-amber-50/50 dark:bg-amber-950/20' : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/40'
              }`}
            >
              {n.type === 'CRITICAL_RESULT' ? (
                <ShieldAlert className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
              )}

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{n.title}</h3>
                  <span className="text-[10px] text-zinc-400">{n.timestamp}</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">{n.message}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
