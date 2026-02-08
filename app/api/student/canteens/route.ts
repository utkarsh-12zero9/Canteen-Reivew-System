import { NextRequest, NextResponse } from 'next/server';
import { requireStudent } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile, Item } from '@/models';

/**
 * Get all canteens for student's college
 * GET /api/student/canteens
 */
export async function GET(req: NextRequest) {
    try {
        const user = await requireStudent();
        await connectDB();

        // Find all approved canteens in the student's college
        const canteens = await CanteenProfile.find({
            collegeId: user.collegeId,
        })
            .populate('userId', 'isApproved')
            .lean();

        // Filter only approved canteens and count their items
        const approvedCanteens = await Promise.all(
            canteens
                .filter((canteen: any) => canteen.userId?.isApproved)
                .map(async (canteen: any) => {
                    const itemCount = await Item.countDocuments({
                        canteenId: canteen._id,
                    });

                    return {
                        _id: canteen._id,
                        name: canteen.name,
                        phone: canteen.phone,
                        openTimings: canteen.openTimings,
                        description: canteen.description,
                        itemCount,
                    };
                })
        );

        return NextResponse.json(approvedCanteens);
    } catch (error: any) {
        console.error('Canteens API error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch canteens' },
            { status: 500 }
        );
    }
}
