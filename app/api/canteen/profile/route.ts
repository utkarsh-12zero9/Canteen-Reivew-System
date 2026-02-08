import { NextRequest, NextResponse } from 'next/server';
import { requireCanteen } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile } from '@/models';
import { z } from 'zod';

const profileUpdateSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    phone: z.string().regex(/^\+?[\d\s-()]+$/, 'Invalid phone number'),
    openTimings: z.string().min(5, 'Timings description is too short'),
    description: z.string().max(500, 'Description too long').optional(),
    // We can add location or description later if model supports it
});

export async function GET(req: NextRequest) {
    try {
        const user = await requireCanteen();
        await connectDB();

        const profile = await CanteenProfile.findOne({ userId: user.id });

        if (!profile) {
            return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
        }

        return NextResponse.json({ profile });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
    }
}

export async function PUT(req: NextRequest) {
    try {
        const user = await requireCanteen();
        await connectDB();

        const body = await req.json();
        const validation = profileUpdateSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                { error: validation.error.errors[0].message },
                { status: 400 }
            );
        }

        // Only allow updating specific fields
        const { name, phone, openTimings, description } = validation.data;

        const updatedProfile = await CanteenProfile.findOneAndUpdate(
            { userId: user.id },
            {
                $set: {
                    name,
                    phone,
                    openTimings,
                    description
                }
            },
            { new: true, runValidators: true }
        );

        if (!updatedProfile) {
            return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            profile: updatedProfile
        });
    } catch (error: any) {
        console.error('Profile update error:', error);
        return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
    }
}
