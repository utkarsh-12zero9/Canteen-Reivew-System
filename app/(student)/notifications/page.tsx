import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/authOptions';
import connectDB from '@/lib/db/mongoose';
import { Notification } from '@/models';
import Header from '@/components/shared/Header';
import NotificationList from '@/components/student/NotificationList';

export const metadata = {
    title: 'Notifications | Campus Canteens',
};

async function getNotifications(userId: string) {
    await connectDB();

    // We fetch notifications securely on the server
    const notifications = await Notification.find({ userId: userId })
        .sort({ createdAt: -1 })
        .limit(50)
        .lean();

    // Convert ObjectIds to strings and dates to ISO strings for client component
    return JSON.parse(JSON.stringify(notifications));
}

export default async function NotificationsPage() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'student') {
        redirect('/auth/signin');
    }

    const notifications = await getNotifications(session.user.id);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-3xl mx-auto">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
                    </div>

                    <NotificationList initialNotifications={notifications} />
                </div>
            </main>
        </div>
    );
}
