import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/authOptions';
import connectDB from '@/lib/db/mongoose';
import { User } from '@/models';

/**
 * Update user role during onboarding
 * POST /api/auth/update-role
 */
export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.email) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { role } = await req.json();

        if (!['student', 'canteen'].includes(role)) {
            return NextResponse.json(
                { error: 'Invalid role' },
                { status: 400 }
            );
        }

        await connectDB();

        const user = await User.findOne({ email: session.user.email });

        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        // Update role
        user.role = role;

        // Canteens require approval, students don't
        user.isApproved = role === 'student';

        await user.save();

        return NextResponse.json({
            success: true,
            message: 'Role updated successfully',
            role: user.role,
            isApproved: user.isApproved,
        });
    } catch (error: any) {
        console.error('❌ Update role error:', error);
        return NextResponse.json(
            { error: 'Failed to update role' },
            { status: 500 }
        );
    }
}
