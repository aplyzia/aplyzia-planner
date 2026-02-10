'use client';

import { useEffect, useCallback, useState, useRef } from 'react';
import { usePlanner } from '@/store/PlannerContext';
import { Reminder } from '@/types';

export function useNotifications() {
  const { state, dispatch } = usePlanner();
  const [permissionStatus, setPermissionStatus] = useState<NotificationPermission>('default');
  const checkIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const notifiedRef = useRef<Set<string>>(new Set());

  // Request permission on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermissionStatus(Notification.permission);
    }
  }, []);

  const requestPermission = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return 'denied';
    }

    try {
      const permission = await Notification.requestPermission();
      setPermissionStatus(permission);
      return permission;
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return 'denied';
    }
  }, []);

  const showNotification = useCallback(
    (reminder: Reminder) => {
      if (permissionStatus !== 'granted') return;
      if (notifiedRef.current.has(reminder.id)) return;

      try {
        const notification = new Notification(reminder.notificationTitle, {
          body: reminder.notificationBody,
          icon: '/favicon.ico',
          tag: reminder.id,
          requireInteraction: true,
        });

        notification.onclick = () => {
          window.focus();
          notification.close();
        };

        // Mark as notified
        notifiedRef.current.add(reminder.id);

        // Update reminder as fired
        dispatch({
          type: 'UPDATE_REMINDER',
          payload: { id: reminder.id, updates: { isFired: true } },
        });
      } catch (error) {
        console.error('Error showing notification:', error);
      }
    },
    [permissionStatus, dispatch]
  );

  const snoozeReminder = useCallback(
    (reminderId: string, minutes: number) => {
      const snoozeUntil = new Date();
      snoozeUntil.setMinutes(snoozeUntil.getMinutes() + minutes);

      dispatch({
        type: 'UPDATE_REMINDER',
        payload: {
          id: reminderId,
          updates: {
            isSnoozed: true,
            snoozeUntil,
            isFired: false, // Reset so it can fire again
          },
        },
      });

      // Remove from notified set so it can notify again
      notifiedRef.current.delete(reminderId);
    },
    [dispatch]
  );

  const dismissReminder = useCallback(
    (reminderId: string) => {
      dispatch({
        type: 'UPDATE_REMINDER',
        payload: {
          id: reminderId,
          updates: { isDismissed: true },
        },
      });
    },
    [dispatch]
  );

  // Check for due reminders
  useEffect(() => {
    if (permissionStatus !== 'granted') return;
    if (!state.isInitialized) return;

    const checkReminders = () => {
      const now = new Date();

      state.reminders.forEach((reminder) => {
        if (reminder.isFired || reminder.isDismissed) return;

        const reminderTime = reminder.isSnoozed && reminder.snoozeUntil
          ? new Date(reminder.snoozeUntil)
          : new Date(reminder.reminderTime);

        // Check if reminder is due (within 1 minute window)
        const diffMs = reminderTime.getTime() - now.getTime();
        if (diffMs <= 0 && diffMs > -60000) {
          showNotification(reminder);
        }
      });
    };

    // Check immediately
    checkReminders();

    // Set up interval to check every 30 seconds
    checkIntervalRef.current = setInterval(checkReminders, 30000);

    return () => {
      if (checkIntervalRef.current) {
        clearInterval(checkIntervalRef.current);
      }
    };
  }, [state.reminders, state.isInitialized, permissionStatus, showNotification]);

  return {
    permissionStatus,
    requestPermission,
    snoozeReminder,
    dismissReminder,
    isSupported: typeof window !== 'undefined' && 'Notification' in window,
  };
}
