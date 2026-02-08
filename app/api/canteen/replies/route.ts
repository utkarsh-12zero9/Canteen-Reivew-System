import { NextRequest, NextResponse } from 'next/server';
import { requireCanteen } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile, Reply, Notification, Review, User } from '@/models';
import { z } from 'zod';

const replySchema = z.object({
    reviewId: z.string().min(1, 'Review ID is required'),
    text: z.string().min(5, 'Reply must be at least 5 characters').max(500, 'Reply too long'),
});

export async function POST(req: NextRequest) {
    try {
        const user = await requireCanteen();
        await connectDB();

        const body = await req.json();
        const validation = replySchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                { error: validation.error.errors[0].message },
                { status: 400 }
            );
        }

        const { reviewId, text } = validation.data;

        const canteenProfile = await CanteenProfile.findOne({ userId: user.id });
        if (!canteenProfile) {
            return NextResponse.json({ error: 'Canteen profile not found' }, { status: 404 });
        }

        // Check if reply already exists
        const existingReply = await Reply.findOne({ reviewId, canteenId: canteenProfile._id });
        if (existingReply) {
            return NextResponse.json({ error: 'You have already replied to this review' }, { status: 400 });
        }

        // Create reply
        const newReply = await Reply.create({
            reviewId,
            canteenId: canteenProfile._id,
            text,
        });

        // Send notification to student
        const review = await Review.findById(reviewId);
        if (review) {
            await Notification.create({
                userId: review.studentId,
                type: 'reply',
                relatedId: newReply._id, // Ideally should point to item or review? Notification model says relatedId.
                message: `Canteen "${canteenProfile.name}" replied to your review on item.`, // Better message?
                // Need item name?
                // We can't easily get item name here without another query.
                // Let's populate reviews briefly or assume generic message is ok.
            });
        }

        return NextResponse.json({ success: true, reply: newReply }, { status: 201 });
    } catch (error: any) {
        console.error('Create reply error:', error);
        return NextResponse.json({ error: 'Failed to post reply' }, { status: 500 });
    }
}
