import { requireAdmin } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import Header from '@/components/shared/Header';
import StatsCard from '@/components/canteen/StatsCard'; // Reuse? Or create new. Reuse is fine if generic.
import Link from 'next/link';
import { User } from '@/models'; // For types if needed, or just use API response type.

export const metadata = {
    title: 'Admin Dashboard | Campus Canteens',
};

// We can reuse StatsCard but it was in components/canteen. 
// Maybe move to shared? Or just import. It's exported default.
// It uses "trend" prop which is optional.

async function getAdminStats() {
    // We can fetch directly here since it's a server component, reusing logic?
    // Or call internal API function if we extract it?
    // Let's just write the logic here to avoid overhead of creating separate service layer for now, OR fetch from API if client side.
    // Server component -> Database is better.

    // Copying logic from API for now or better: verify API route exists and use it? 
    // Server components shouldn't fetch own API routes usually (overhead).
    // Let's implement direct DB access.

    await requireAdmin();
    await connectDB();

    // Import models dynamically to avoid import errors if not used? No, top level is fine.
    // Need to import models. 
    // wait, I can just use the same logic as the API route I just wrote.

    const { College, CanteenProfile, Review, User } = await import('@/models');

    const totalColleges = await College.countDocuments({ isActive: true });
    const approvedCanteens = await User.countDocuments({ role: 'canteen', isApproved: true });
    const pendingCanteens = await User.countDocuments({ role: 'canteen', isApproved: false });
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalReviews = await Review.countDocuments();

    const recentPendingCanteens = await User.find({ role: 'canteen', isApproved: false })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('name email collegeId createdAt')
        .populate('collegeId', 'name')
        .lean();

    return {
        stats: {
            totalColleges,
            approvedCanteens,
            pendingCanteens,
            totalStudents,
            totalReviews,
        },
        recentPendingCanteens: JSON.parse(JSON.stringify(recentPendingCanteens)),
    };
}

export default async function AdminDashboard() {
    const { stats, recentPendingCanteens } = await getAdminStats();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-6xl mx-auto space-y-8">

                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                        <div className="space-x-4">
                            <Link href="/colleges" className="text-blue-600 hover:text-blue-800 font-medium">
                                Manage Colleges
                            </Link>
                            <Link href="/reviews" className="text-blue-600 hover:text-blue-800 font-medium">
                                Manage Reviews
                            </Link>
                            <Link href="/canteen-approvals" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                View Approvals
                            </Link>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <p className="text-sm font-medium text-gray-500">Total Colleges</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-2">{stats.totalColleges}</h3>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <p className="text-sm font-medium text-gray-500">Active Canteens</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-2">{stats.approvedCanteens}</h3>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <p className="text-sm font-medium text-gray-500">Total Students</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-2">{stats.totalStudents}</h3>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <p className="text-sm font-medium text-gray-500">Total Reviews</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-2">{stats.totalReviews}</h3>
                        </div>
                    </div>

                    {/* Pending Approvals Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-lg font-bold text-gray-900">Pending Canteen Approvals</h2>
                            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                                {stats.pendingCanteens} pending
                            </span>
                        </div>

                        {recentPendingCanteens.length === 0 ? (
                            <div className="p-12 text-center text-gray-500">
                                No pending approvals. All caught up!
                            </div>
                        ) : (
                            <div className="divide-y divide-gray-100">
                                {recentPendingCanteens.map((canteen: any) => (
                                    <div key={canteen._id} className="p-6 flex justify-between items-center hover:bg-gray-50 transition-colors">
                                        <div>
                                            <h4 className="font-semibold text-gray-900">{canteen.name}</h4>
                                            <p className="text-sm text-gray-500">{canteen.email}</p>
                                            <p className="text-xs text-gray-400 mt-1">
                                                College: {canteen.collegeId?.name || 'Unknown'}
                                            </p>
                                        </div>
                                        <Link
                                            href="/canteen-approvals"
                                            className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50"
                                        >
                                            Review
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        )}
                        {stats.pendingCanteens > 5 && (
                            <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
                                <Link href="/canteen-approvals" className="text-blue-600 font-medium text-sm">
                                    View All Pending ({stats.pendingCanteens})
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
