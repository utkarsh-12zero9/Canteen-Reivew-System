import { NextRequest, NextResponse } from 'next/server';
import { requireStudent } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile, Review } from '@/models';

/**
 * Get student dashboard stats
 * GET /api/student/dashboard
 */
export async function GET(req: NextRequest) {
    try {
        const user = await requireStudent();
        await connectDB();

        // Count canteens in the student's college
        const totalCanteens = await CanteenProfile.countDocuments({
            collegeId: user.collegeId,
        });

        // Count student's total reviews
        const totalReviews = await Review.countDocuments({
            studentId: user.id,
        });

        // Count recent reviews (last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const recentReviews = await Review.countDocuments({
            studentId: user.id,
            createdAt: { $gte: thirtyDaysAgo },
        });

        return NextResponse.json({
            totalCanteens,
            totalReviews,
            recentReviews,
        });
    } catch (error: any) {
        console.error('Dashboard API error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch dashboard data' },
            { status: 500 }
        );
    }
}
