import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { User, CanteenProfile } from '@/models';

export async function GET(req: NextRequest) {
    try {
        await requireAdmin();
        await connectDB();

        // Get users with role 'canteen' and isApproved = false
        const pendingCanteens = await User.find({ role: 'canteen', isApproved: false })
            .populate('collegeId', 'name')
            .sort({ createdAt: 1 }) // Oldest first
            .select('-password')
            .lean();

        return NextResponse.json({ requests: pendingCanteens });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch approvals' }, { status: 500 });
    }
}
