import { requireAdmin } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { User } from '@/models';
import Header from '@/components/shared/Header';
import ApprovalCard from '@/components/admin/ApprovalCard';

export const metadata = {
    title: 'Canteen Approvals | Campus Canteens',
};

async function getPendingApprovals() {
    await connectDB();
    const pendingCanteens = await User.find({ role: 'canteen', isApproved: false })
        .populate('collegeId', 'name')
        .sort({ createdAt: 1 })
        .select('-password')
        .lean();
    return JSON.parse(JSON.stringify(pendingCanteens));
}

export default async function CanteenApprovalsPage() {
    await requireAdmin();
    const requests = await getPendingApprovals();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Canteen Approvals</h1>

                    {requests.length === 0 ? (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                            <h3 className="text-lg font-medium text-gray-900">All caught up!</h3>
                            <p className="text-gray-500">There are no pending canteen approval requests at the moment.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {requests.map((canteen: any) => (
                                <ApprovalCard key={canteen._id} canteen={canteen} />
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
