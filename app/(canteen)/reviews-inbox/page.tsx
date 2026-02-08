import { requireCanteen } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile, Item, Review, Reply } from '@/models';
import Header from '@/components/shared/Header';
import ReviewsList from '@/components/canteen/ReviewsList';

export const metadata = {
    title: 'Reviews Inbox | Campus Canteens',
};

async function getReviews(userId: string) {
    await connectDB();
    const canteenProfile = await CanteenProfile.findOne({ userId });

    if (!canteenProfile) return [];

    // 1. Get items
    const items = await Item.find({ canteenId: canteenProfile._id }).select('_id');
    const itemIds = items.map(i => i._id);

    // 2. Get reviews
    const reviews = await Review.find({ itemId: { $in: itemIds } })
        .sort({ createdAt: -1 })
        .populate('itemId', 'name images')
        .populate('studentId', 'name')
        .lean();

    // 3. Get replies
    const replies = await Reply.find({ canteenId: canteenProfile._id }).lean();
    const replyMap = new Map(replies.map(r => [r.reviewId.toString(), r]));

    // 4. Enrich
    const enrichedReviews = reviews.map((review: any) => ({
        ...review,
        _id: review._id.toString(),
        createdAt: review.createdAt.toISOString(),
        itemId: {
            ...review.itemId,
            _id: review.itemId._id.toString(),
        },
        studentId: review.studentId ? {
            ...review.studentId,
            _id: review.studentId._id.toString(),
        } : null,
        reply: replyMap.get(review._id.toString()) ? {
            ...replyMap.get(review._id.toString()),
            _id: (replyMap.get(review._id.toString()) as any)._id.toString(),
            createdAt: (replyMap.get(review._id.toString()) as any).createdAt.toISOString(),
        } : null,
    }));

    return JSON.parse(JSON.stringify(enrichedReviews));
}

export default async function ReviewsInboxPage() {
    const user = await requireCanteen();
    const reviews = await getReviews(user.id);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Reviews Inbox</h1>
                    <p className="text-gray-600 mb-8">
                        Read and reply to reviews from your customers.
                    </p>

                    <ReviewsList initialReviews={reviews} />
                </div>
            </main>
        </div>
    );
}
