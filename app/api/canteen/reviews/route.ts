import { NextRequest, NextResponse } from 'next/server';
import { requireCanteen } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile, Item, Review } from '@/models';

export async function GET(req: NextRequest) {
    try {
        const user = await requireCanteen();
        await connectDB();

        const canteenProfile = await CanteenProfile.findOne({ userId: user.id });
        if (!canteenProfile) {
            return NextResponse.json({ error: 'Canteen profile not found' }, { status: 404 });
        }

        // 1. Get all items for this canteen
        const items = await Item.find({ canteenId: canteenProfile._id }).select('_id');
        const itemIds = items.map(i => i._id);

        // 2. Get reviews for these items
        const reviews = await Review.find({ itemId: { $in: itemIds } })
            .sort({ createdAt: -1 })
            .populate('itemId', 'name images')
            .populate('studentId', 'name')
            .lean();

        // 3. We also need to know if we have replied to them.
        // We can fetch replies and merge, or populate virtually if set up (not set up).
        // Let's fetch replies for this canteen.
        // Or aggregate?
        // Simple way: Fetch all replies by this canteen.
        // Reply has canteenId.

        // Wait, efficient way:
        const { Reply } = await import('@/models'); // Dynamic import to ensure model is registered? Or just standard import.

        const replies = await Reply.find({ canteenId: canteenProfile._id }).lean();
        const replyMap = new Map(replies.map(r => [r.reviewId.toString(), r]));

        const enrichedReviews = reviews.map((review: any) => ({
            ...review,
            reply: replyMap.get(review._id.toString()) || null,
        }));

        return NextResponse.json({ reviews: enrichedReviews });
    } catch (error: any) {
        console.error('Fetch reviews error:', error);
        return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 });
    }
}
