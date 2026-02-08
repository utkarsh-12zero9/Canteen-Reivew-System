import { NextRequest, NextResponse } from 'next/server';
import { requireStudent } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { Item, Review, Reply, CanteenProfile } from '@/models';

/**
 * Get item details with reviews
 * GET /api/student/items/[id]
 */
export async function GET(
    req: NextRequest,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    try {
        const user = await requireStudent();
        await connectDB();

        const itemId = params.id;

        // Get item details
        const item = await Item.findById(itemId)
            .populate({
                path: 'canteenId',
                select: 'name phone',
            })
            .lean() as any;

        if (!item || (item as any).collegeId.toString() !== user.collegeId) {
            return NextResponse.json(
                { error: 'Item not found' },
                { status: 404 }
            );
        }

        // Get reviews with student info
        const reviews = await Review.find({ itemId })
            .populate('studentId', 'name')
            .sort({ createdAt: -1 })
            .lean();

        // Get replies for reviews
        const enrichedReviews = await Promise.all(
            reviews.map(async (review) => {
                const reply = await Reply.findOne({ reviewId: review._id })
                    .populate({
                        path: 'canteenId',
                        select: 'name',
                    })
                    .lean() as any;

                return {
                    _id: review._id,
                    studentId: review.studentId,
                    rating: review.rating,
                    text: review.text,
                    images: review.images,
                    createdAt: review.createdAt,
                    reply: reply
                        ? {
                            text: reply.text,
                            canteenName: (reply.canteenId as any).name,
                            createdAt: reply.createdAt,
                        }
                        : null,
                };
            })
        );

        // Check if student has reviewed
        const hasReviewed = reviews.some(
            (r: any) => r.studentId._id.toString() === user.id
        );

        return NextResponse.json({
            item: {
                _id: item._id,
                name: item.name,
                description: item.description,
                price: item.price,
                images: item.images,
                isAvailable: item.isAvailable,
                category: item.category,
                canteen: {
                    _id: (item.canteenId as any)._id,
                    name: (item.canteenId as any).name,
                    phone: (item.canteenId as any).phone,
                },
            },
            reviews: enrichedReviews,
            hasReviewed,
        });
    } catch (error: any) {
        console.error('Item details API error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch item details' },
            { status: 500 }
        );
    }
}
