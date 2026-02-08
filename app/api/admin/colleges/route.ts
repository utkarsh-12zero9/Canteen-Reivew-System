import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { College } from '@/models';
import { z } from 'zod';

const collegeSchema = z.object({
    name: z.string().min(2, 'College name is required'),
    domain: z.string().min(3, 'Domain is required').regex(/^[a-zA-Z0-9.-]+\.edu$/, 'Must be a valid .edu domain'),
});

export async function GET(req: NextRequest) {
    try {
        await requireAdmin();
        await connectDB();

        const colleges = await College.find().sort({ name: 1 });
        return NextResponse.json({ colleges });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch colleges' }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        await requireAdmin();
        await connectDB();

        const body = await req.json();
        const validation = collegeSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                { error: validation.error.errors[0].message },
                { status: 400 }
            );
        }

        const { name, domain } = validation.data;

        const existingCollege = await College.findOne({
            $or: [{ name }, { domain }]
        });

        if (existingCollege) {
            return NextResponse.json(
                { error: 'College with this name or domain already exists' },
                { status: 409 }
            );
        }

        const newCollege = await College.create({ name, domain });

        return NextResponse.json({ success: true, college: newCollege }, { status: 201 });
    } catch (error: any) {
        console.error('Create college error:', error);
        return NextResponse.json({ error: 'Failed to create college' }, { status: 500 });
    }
}
