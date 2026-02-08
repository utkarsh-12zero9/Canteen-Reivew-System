import { requireAdmin } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { Review } from '@/models';
import Header from '@/components/shared/Header';
import ReviewsClient from '@/components/admin/ReviewsClient';

export const metadata = {
    title: 'Manage Reviews | Campus Canteens',
};

async function getReviews() {
    await connectDB();
    const reviews = await Review.find()
        .sort({ createdAt: -1 })
        .populate('studentId', 'name email')
        .populate('itemId', 'name')
        .populate('collegeId', 'name')
        .lean();

    return JSON.parse(JSON.stringify(reviews));
}

export default async function ReviewsPage() {
    await requireAdmin();
    const reviews = await getReviews();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Manage Reviews</h1>
                    <ReviewsClient initialReviews={reviews} />
                </div>
            </main>
        </div>
    );
}
