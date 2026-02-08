import { NextRequest, NextResponse } from 'next/server';
import { requireStudent } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { Review, Item, Notification, CanteenProfile } from '@/models';
import { reviewSchema } from '@/schemas/review.schema';

/**
 * Submit a review
 * POST /api/student/reviews
 */
export async function POST(req: NextRequest) {
    try {
        const user = await requireStudent();
        const body = await req.json();

        // Validate input
        const validationResult = reviewSchema.safeParse(body);
        if (!validationResult.success) {
            return NextResponse.json(
                { error: validationResult.error.errors[0].message },
                { status: 400 }
            );
        }

        const { itemId, rating, text, images } = validationResult.data;

        await connectDB();

        // Verify item exists and belongs to student's college
        const item = await Item.findById(itemId).populate('canteenId');
        if (!item) {
            return NextResponse.json(
                { error: 'Item not found' },
                { status: 404 }
            );
        }

        const canteen = await CanteenProfile.findById(item.canteenId);
        if (!canteen || canteen.collegeId.toString() !== user.collegeId) {
            return NextResponse.json(
                { error: 'Invalid item' },
                { status: 403 }
            );
        }

        // Check if student already reviewed this item
        const existingReview = await Review.findOne({
            itemId,
            studentId: user.id,
        });

        if (existingReview) {
            return NextResponse.json(
                { error: 'You have already reviewed this item' },
                { status: 400 }
            );
        }

        // Create review
        const review = await Review.create({
            itemId,
            studentId: user.id,
            rating,
            text,
            images,
            collegeId: user.collegeId,
        });

        // Create notification for canteen owner
        await Notification.create({
            userId: (canteen as any).userId,
            type: 'review',
            relatedId: review._id,
            message: `New review on ${item.name}`,
        });

        return NextResponse.json({
            success: true,
            review: {
                _id: review._id,
                rating: review.rating,
                text: review.text,
                images: review.images,
            },
        });
    } catch (error: any) {
        console.error('Review submission error:', error);
        return NextResponse.json(
            { error: 'Failed to submit review' },
            { status: 500 }
        );
    }
}
