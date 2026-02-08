import { redirect } from 'next/navigation';
import { requireCanteen } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile, Item, Review } from '@/models';
import Header from '@/components/shared/Header';
import StatsCard from '@/components/canteen/StatsCard';
import { formatRelativeTime } from '@/lib/utils';
import Link from 'next/link';

export const metadata = {
    title: 'Canteen Dashboard | Campus Canteens',
};

async function getDashboardStats(userId: string) {
    await connectDB();

    const canteenProfile = await CanteenProfile.findOne({ userId });

    if (!canteenProfile) {
        // Should not happen if requireCanteen checks isApproved, but safe to redirect
        return null;
    }

    // 1. Get all items for this canteen
    const items = await Item.find({ canteenId: canteenProfile._id }).select('_id name price isAvailable');
    const itemIds = items.map(i => i._id);

    // 2. Get all reviews for these items
    const reviews = await Review.find({ itemId: { $in: itemIds } })
        .sort({ createdAt: -1 })
        .populate('itemId', 'name')
        .populate('studentId', 'name')
        .lean() as any[];

    // 3. Calculate stats
    const totalItems = items.length;
    const totalReviews = reviews.length;
    const averageRating = totalReviews > 0
        ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
        : '0.0';

    // 4. Get recent reviews (last 5)
    const recentReviews = reviews.slice(0, 5);

    return {
        canteenName: canteenProfile.name,
        stats: {
            totalItems,
            totalReviews,
            averageRating,
        },
        recentReviews,
    };
}

export default async function CanteenDashboard() {
    const user = await requireCanteen();
    const data = await getDashboardStats(user.id);

    if (!data) {
        redirect('/onboarding'); // Or some error page
    }

    const { canteenName, stats, recentReviews } = data;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-6xl mx-auto space-y-8">

                    {/* Welcome Section */}
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                            <p className="text-gray-600 mt-1">Welcome back, {canteenName}</p>
                        </div>
                        <Link href="/manage-items" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                            + Add New Item
                        </Link>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatsCard
                            title="Total Menu Items"
                            value={stats.totalItems}
                            icon={
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            }
                        />
                        <StatsCard
                            title="Total Reviews"
                            value={stats.totalReviews}
                            icon={
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                                </svg>
                            }
                        />
                        <StatsCard
                            title="Average Rating"
                            value={stats.averageRating}
                            icon={
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            }
                        />
                    </div>

                    {/* Recent Reviews Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-lg font-bold text-gray-900">Recent Reviews</h2>
                            <Link href="/reviews-inbox" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                                View All
                            </Link>
                        </div>

                        {recentReviews.length === 0 ? (
                            <div className="p-12 text-center text-gray-500">
                                No reviews yet.
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-100">
                                {recentReviews.map((review: any) => (
                                    <div key={review._id} className="p-6 hover:bg-gray-50 transition-colors">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h4 className="font-semibold text-gray-900">{review.itemId?.name}</h4>
                                                <p className="text-sm text-gray-500">by {review.studentId?.name || 'Anonymous'}</p>
                                            </div>
                                            <span className="text-xs text-gray-400">
                                                {formatRelativeTime(new Date(review.createdAt))}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1 mb-2">
                                            {[...Array(5)].map((_, i) => (
                                                <svg
                                                    key={i}
                                                    className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ))}
                                        </div>
                                        <p className="text-gray-700 text-sm line-clamp-2">{review.text}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
