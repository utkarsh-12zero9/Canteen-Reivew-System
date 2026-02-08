'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatRelativeTime } from '@/lib/utils';
import Link from 'next/link';

interface Notification {
    _id: string;
    type: 'review' | 'reply';
    relatedId: string;
    message: string;
    isRead: boolean;
    createdAt: string;
}

interface NotificationListProps {
    initialNotifications: Notification[];
}

export default function NotificationList({ initialNotifications }: NotificationListProps) {
    const router = useRouter();
    const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
    const [isMarking, setIsMarking] = useState(false);

    const markAsRead = async (id: string) => {
        try {
            // Optimistic update
            setNotifications(prev =>
                prev.map(n => (n._id === id ? { ...n, isRead: true } : n))
            );

            await fetch('/api/student/notifications', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ notificationIds: [id] }),
            });

            router.refresh();
        } catch (error) {
            console.error('Failed to mark notification as read', error);
        }
    };

    const markAllAsRead = async () => {
        const unreadIds = notifications.filter(n => !n.isRead).map(n => n._id);
        if (unreadIds.length === 0) return;

        setIsMarking(true);
        try {
            // Optimistic update
            setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));

            await fetch('/api/student/notifications', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ notificationIds: unreadIds }),
            });

            router.refresh();
        } catch (error) {
            console.error('Failed to mark all as read', error);
        } finally {
            setIsMarking(false);
        }
    };

    const getLink = (notification: Notification) => {
        if (notification.type === 'reply') {
            // If it's a replay, it's related to a review, but we usually link to the item
            // For now, let's assume we can navigate to the item page?
            // Notification model has relatedId. relatedId for 'reply' is the replyId?
            // Or reviewId?
            // Let's assume relatedId points to the Reply object.
            // But checking the model, `relatedId` is just ObjectId.
            // Ideally we need to know the Item ID to link to.
            // This might mean we need to populate this data on the server.
            return '#'; // Placeholder until we resolve deep linking
        }
        return '#';
    };

    if (notifications.length === 0) {
        return (
            <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔔</span>
                </div>
                <h3 className="text-lg font-medium text-gray-900">No notifications</h3>
                <p className="text-gray-500">You're all caught up!</p>
            </div>
        );
    }

    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h2 className="font-semibold text-gray-900">
                    Notifications
                    {unreadCount > 0 && (
                        <span className="ml-2 bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">
                            {unreadCount} new
                        </span>
                    )}
                </h2>
                {unreadCount > 0 && (
                    <button
                        onClick={markAllAsRead}
                        disabled={isMarking}
                        className="text-sm text-blue-600 hover:text-blue-800 font-medium disabled:opacity-50"
                    >
                        Mark all as read
                    </button>
                )}
            </div>

            <div className="divide-y divide-gray-100">
                {notifications.map((notification) => (
                    <div
                        key={notification._id}
                        className={`p-4 hover:bg-gray-50 transition-colors ${!notification.isRead ? 'bg-blue-50/50' : ''
                            }`}
                    >
                        <div className="flex gap-4">
                            <div className={`mt-1 flex-shrink-0 w-2 h-2 rounded-full ${!notification.isRead ? 'bg-blue-600' : 'bg-transparent'
                                }`} />
                            <div className="flex-1">
                                <p className="text-gray-900">{notification.message}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                    {formatRelativeTime(notification.createdAt)}
                                </p>
                            </div>
                            {!notification.isRead && (
                                <button
                                    onClick={() => markAsRead(notification._id)}
                                    className="text-gray-400 hover:text-blue-600 self-start"
                                    title="Mark as read"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
