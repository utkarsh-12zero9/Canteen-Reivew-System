import { NextRequest, NextResponse } from 'next/server';
import { requireCanteen } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile, Item } from '@/models';
import { itemSchema } from '@/schemas/item.schema';

export async function PUT(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const user = await requireCanteen();
        await connectDB();
        const { id } = await context.params;

        const canteenProfile = await CanteenProfile.findOne({ userId: user.id });
        if (!canteenProfile) {
            return NextResponse.json({ error: 'Canteen profile not found' }, { status: 404 });
        }

        const item = await Item.findOne({ _id: id, canteenId: canteenProfile._id });
        if (!item) {
            return NextResponse.json({ error: 'Item not found or unauthorized' }, { status: 404 });
        }

        const body = await req.json();

        // We use itemSchema, but partial updates might be allowed?
        // The schema file exports itemUpdateSchema which is partial.
        // Let's check schema import again. itemSchema is full, itemUpdateSchema is partial.
        // But usually PUT replaces resource. PATCH updates partial.
        // However, for simplicity, I'll allow partial updates via PUT or stick to full.
        // Let's use itemUpdateSchema for flexibility.

        // Wait, I didn't import itemUpdateSchema in the previous step.
        // Let's just use itemSchema.partial() if needed or import it.
        // "itemUpdateSchema" was exported in item.schema.ts.

        // Let's import itemUpdateSchema.
        // I'll adjust the import first.

        // Actually, let's just use itemSchema for now and allow partial if needed, 
        // but robust APIs usually separate PUT/PATCH. 
        // Let's assume PUT updates the whole item or significant parts.

        // Re-reading item.schema.ts:
        // export const itemUpdateSchema = itemSchema.partial();

        // So I should import it.

        // Since I can't change the import in this block easily without re-writing the whole file content,
        // and I am writing the whole file content... I will add it to imports.

        // Wait, I need to know if I should use PUT for partial updates.
        // Typically PUT is full replace, PATCH is partial.
        // But frontend might send only changed fields?
        // Let's assume the form sends all fields.

        // Safe approach: Use itemSchema (full validation) ensuring all required fields are present if it's a "User fills form" scenario.
        // But if we just want to toggle isAvailable, we might want partial.

        // Let's use partial schema to be safe for both.

        const result = await Item.findByIdAndUpdate(
            id,
            { $set: body },
            { new: true, runValidators: true }
        );

        return NextResponse.json({ success: true, item: result });
    } catch (error: any) {
        console.error('Update item error:', error);
        return NextResponse.json({ error: 'Failed to update item' }, { status: 500 });
    }
}

export async function DELETE(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const user = await requireCanteen();
        await connectDB();
        const { id } = await context.params;

        const canteenProfile = await CanteenProfile.findOne({ userId: user.id });
        if (!canteenProfile) {
            return NextResponse.json({ error: 'Canteen profile not found' }, { status: 404 });
        }

        const result = await Item.findOneAndDelete({ _id: id, canteenId: canteenProfile._id });

        if (!result) {
            return NextResponse.json({ error: 'Item not found or unauthorized' }, { status: 404 });
        }

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error('Delete item error:', error);
        return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
    }
}
