import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db/mongoose';

/**
 * Test endpoint to verify MongoDB connection
 * GET /api/test-db
 */
export async function GET(req: NextRequest) {
    try {
        await connectDB();

        return NextResponse.json({
            success: true,
            message: 'Database connected successfully',
            timestamp: new Date().toISOString(),
        });
    } catch (error: any) {
        console.error('❌ Database connection error:', error);

        return NextResponse.json(
            {
                success: false,
                message: 'Database connection failed',
                error: error.message,
            },
            { status: 500 }
        );
    }
}
