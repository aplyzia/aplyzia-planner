'use client';

import { useState } from 'react';
import { useNotifications } from '@/hooks/useNotifications';
import { Bell, X } from 'lucide-react';

export function NotificationBanner() {
  const { permissionStatus, requestPermission, isSupported } = useNotifications();
  const [dismissed, setDismissed] = useState(false);

  if (!isSupported || dismissed || permissionStatus === 'granted') {
    return null;
  }

  if (permissionStatus === 'denied') {
    return (
      <div className="bg-yellow-50 border-b border-yellow-100 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-yellow-800">
            <Bell className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">
              Notifications are blocked. Enable them in your browser settings to receive reminders.
            </p>
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="text-yellow-600 hover:text-yellow-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-blue-50 border-b border-blue-100 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-blue-800">
          <Bell className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">
            Enable notifications to receive reminders for your tasks and events.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={async () => {
              await requestPermission();
            }}
            className="px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Enable
          </button>
          <button
            onClick={() => setDismissed(true)}
            className="text-blue-600 hover:text-blue-800 p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
