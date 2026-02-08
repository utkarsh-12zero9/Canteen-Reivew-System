import { NextRequest, NextResponse } from 'next/server';
import { requireStudent } from '@/lib/auth/middleware';
import connectDB from '@/lib/db/mongoose';
import { CanteenProfile, Item, Review } from '@/models';

/**
 * Get canteen details and items
 * GET /api/student/canteens/[id]
 */
export async function GET(
    req: NextRequest,
    props: { params: Promise<{ id: string }> }
) {
    const params = await props.params;
    try {
        const user = await requireStudent();
        await connectDB();

        const canteenId = params.id;

        // Get canteen details
        const canteen = await CanteenProfile.findOne({
            _id: canteenId,
            collegeId: user.collegeId,
        })
            .populate('userId', 'isApproved')
            .lean() as any;

        if (!canteen || !(canteen as any).userId?.isApproved) {
            return NextResponse.json(
                { error: 'Canteen not found' },
                { status: 404 }
            );
        }

        // Get all items for this canteen
        const items = await Item.find({
            canteenId: canteenId,
        }).lean();

        // Enrich items with review data
        const enrichedItems = await Promise.all(
            items.map(async (item) => {
                const reviews = await Review.find({ itemId: item._id });
                const reviewCount = reviews.length;
                const averageRating = reviewCount > 0
                    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
                    : 0;

                return {
                    _id: item._id,
                    name: item.name,
                    description: item.description,
                    price: item.price,
                    images: item.images,
                    isAvailable: item.isAvailable,
                    category: item.category,
                    reviewCount,
                    averageRating,
                };
            })
        );

        return NextResponse.json({
            canteen: {
                _id: canteen._id,
                name: canteen.name,
                phone: canteen.phone,
                openTimings: canteen.openTimings,
                description: canteen.description,
            },
            items: enrichedItems,
        });
    } catch (error: any) {
        console.error('Canteen details API error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch canteen details' },
            { status: 500 }
        );
    }
}
