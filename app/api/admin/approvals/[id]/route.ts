import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { User, CanteenProfile } from '@/models';

export async function PUT(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        await requireAdmin();
        await connectDB();
        const { id } = await context.params;

        const body = await req.json();
        const { action } = body;

        if (!['approve', 'reject'].includes(action)) {
            return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
        }

        const user = await User.findById(id);
        if (!user || user.role !== 'canteen') {
            return NextResponse.json({ error: 'Canteen user not found' }, { status: 404 });
        }

        if (action === 'approve') {
            user.isApproved = true;
            await user.save();

            // Create initial CanteenProfile if not exists
            const existingProfile = await CanteenProfile.findOne({ userId: user._id });
            if (!existingProfile) {
                await CanteenProfile.create({
                    userId: user._id,
                    collegeId: user.collegeId,
                    name: user.name, // Default to user name
                    phone: user.phone || '',
                    openTimings: '9:00 AM - 5:00 PM', // Default
                });
            }
        } else {
            // Reject - Delete user or just leave as is?
            // Usually we might want to keep record or delete.
            // For now, let's delete to allow re-registration if it was a mistake?
            // Or just mark rejected? Model doesn't have rejected state, just boolean.
            // Let's delete the user for now to keep it simple (Cleanup).
            await User.findByIdAndDelete(id);
        }

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error('Approval process error:', error);
        return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
    }
}
