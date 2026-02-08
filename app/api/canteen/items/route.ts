import { NextRequest, NextResponse } from 'next/server';
import { requireCanteen } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile, Item } from '@/models';
import { itemSchema } from '@/schemas/item.schema';

export async function GET(req: NextRequest) {
    try {
        const user = await requireCanteen();
        await connectDB();

        const canteenProfile = await CanteenProfile.findOne({ userId: user.id });
        if (!canteenProfile) {
            return NextResponse.json({ error: 'Canteen profile not found' }, { status: 404 });
        }

        const items = await Item.find({ canteenId: canteenProfile._id })
            .sort({ createdAt: -1 })
            .lean();

        return NextResponse.json({ items });
    } catch (error) {
        console.error('Fetch items error:', error);
        return NextResponse.json({ error: 'Failed to fetch items' }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const user = await requireCanteen();
        await connectDB();

        const canteenProfile = await CanteenProfile.findOne({ userId: user.id });
        if (!canteenProfile) {
            return NextResponse.json({ error: 'Canteen profile not found' }, { status: 404 });
        }

        const body = await req.json();
        const validation = itemSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                { error: validation.error.errors[0].message },
                { status: 400 }
            );
        }

        const newItem = await Item.create({
            ...validation.data,
            canteenId: canteenProfile._id,
            collegeId: user.collegeId,
        });

        return NextResponse.json({ success: true, item: newItem }, { status: 201 });
    } catch (error: any) {
        console.error('Create item error:', error);
        return NextResponse.json({ error: 'Failed to create item' }, { status: 500 });
    }
}
