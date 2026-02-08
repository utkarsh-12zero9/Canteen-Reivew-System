import { NextRequest, NextResponse } from 'next/server';
import { requireStudent } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { User } from '@/models';
import { studentProfileUpdateSchema } from '@/schemas/student.schema';

export async function PUT(req: NextRequest) {
    try {
        const user = await requireStudent();
        await connectDB();

        const body = await req.json();

        const validationResult = studentProfileUpdateSchema.safeParse(body);

        if (!validationResult.success) {
            return NextResponse.json(
                { error: validationResult.error.errors[0].message },
                { status: 400 }
            );
        }

        const { name, phone, allowContact, image } = validationResult.data;

        const updatedUser = await User.findByIdAndUpdate(
            user.id,
            {
                $set: {
                    ...(name && { name }),
                    ...(phone !== undefined && { phone }),
                    ...(allowContact !== undefined && { allowContact }),
                    ...(image && { image }),
                },
            },
            { new: true, runValidators: true }
        ).select('-password');

        return NextResponse.json({
            success: true,
            user: {
                name: updatedUser.name,
                email: updatedUser.email,
                phone: updatedUser.phone,
                allowContact: updatedUser.allowContact,
                image: updatedUser.image,
            },
        });
    } catch (error: any) {
        console.error('Profile update error:', error);
        return NextResponse.json(
            { error: 'Failed to update profile' },
            { status: 500 }
        );
    }
}
