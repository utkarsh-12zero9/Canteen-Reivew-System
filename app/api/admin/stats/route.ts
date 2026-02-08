import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { User, College, CanteenProfile, Review } from '@/models';

export async function GET(req: NextRequest) {
    try {
        await requireAdmin();
        await connectDB();

        // 1. Colleges count
        const totalColleges = await College.countDocuments({ isActive: true });

        // 2. Canteens count (approved vs pending)
        const totalCanteens = await CanteenProfile.countDocuments();
        // Since CanteenProfile doesn't have isApproved, we check the User model?
        // User model has isApproved for role='canteen'.
        // Let's count Users with role 'canteen'.
        const approvedCanteens = await User.countDocuments({ role: 'canteen', isApproved: true });
        const pendingCanteens = await User.countDocuments({ role: 'canteen', isApproved: false });

        // 3. Students count
        const totalStudents = await User.countDocuments({ role: 'student' });

        // 4. Reviews count
        const totalReviews = await Review.countDocuments();

        // 5. Recent Canteen Registrations (Pending)
        const recentPendingCanteens = await User.find({ role: 'canteen', isApproved: false })
            .sort({ createdAt: -1 })
            .limit(5)
            .select('name email collegeId createdAt')
            .populate('collegeId', 'name')
            .lean();

        return NextResponse.json({
            stats: {
                totalColleges,
                approvedCanteens,
                pendingCanteens,
                totalStudents,
                totalReviews,
            },
            recentPendingCanteens,
        });
    } catch (error) {
        console.error('Admin stats error:', error);
        return NextResponse.json({ error: 'Failed to fetch admin stats' }, { status: 500 });
    }
}
