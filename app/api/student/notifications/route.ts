import { NextRequest, NextResponse } from 'next/server';
import { requireStudent } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { Notification } from '@/models';

export async function GET(req: NextRequest) {
    try {
        const user = await requireStudent();
        await connectDB();

        const notifications = await Notification.find({ userId: user.id })
            .sort({ createdAt: -1 })
            .limit(50) // Limit to last 50 notifications
            .lean();

        // We might want to populate related info here, but Notification model stores relatedId.
        // Depending on type 'review' or 'reply', we might need to fetch details.
        // For now, let's just return the notifications.

        return NextResponse.json({ notifications });
    } catch (error: any) {
        console.error('Notifications fetch error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch notifications' },
            { status: 500 }
        );
    }
}

export async function PUT(req: NextRequest) {
    try {
        const user = await requireStudent();
        await connectDB();

        const body = await req.json();
        const { notificationIds } = body; // Array of IDs to mark as read

        if (!Array.isArray(notificationIds)) {
            return NextResponse.json(
                { error: 'Invalid request body' },
                { status: 400 }
            );
        }

        await Notification.updateMany(
            { _id: { $in: notificationIds }, userId: user.id },
            { $set: { isRead: true } }
        );

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error('Notifications update error:', error);
        return NextResponse.json(
            { error: 'Failed to update notifications' },
            { status: 500 }
        );
    }
}
