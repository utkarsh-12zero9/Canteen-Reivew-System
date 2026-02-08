'use client';

import { useSession } from 'next-auth/react';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Card, { CardHeader, CardTitle, CardContent, CardFooter } from '@/components/shared/Card';
import Loading from '@/components/shared/Loading';
import Button from '@/components/shared/Button';
import ReviewForm from '@/components/student/ReviewForm';
import { formatCurrency, formatRelativeTime } from '@/lib/utils';
import { ChevronLeft, Star, Tag, Phone, Image as ImageIcon } from 'lucide-react';

interface ItemDetails {
    _id: string;
    name: string;
    description?: string;
    price: number;
    images: string[];
    isAvailable: boolean;
    category: string;
    canteen: {
        _id: string;
        name: string;
        phone: string;
    };
}

interface ReviewData {
    _id: string;
    studentId: {
        _id: string;
        name: string;
    };
    rating: number;
    text: string;
    images: string[];
    createdAt: string;
    reply?: {
        text: string;
        canteenName: string;
        createdAt: string;
    };
}

export default function ItemDetailsPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const params = useParams();
    const itemId = params?.id as string;

    const [item, setItem] = useState<ItemDetails | null>(null);
    const [reviews, setReviews] = useState<ReviewData[]>([]);
    const [hasReviewed, setHasReviewed] = useState(false);
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/auth/signin');
        } else if (status === 'authenticated') {
            if (session?.user?.role !== 'student') {
                router.push('/unauthorized');
            } else {
                fetchItemDetails();
            }
        }
    }, [status, session, router]);

    const fetchItemDetails = async () => {
        try {
            const response = await fetch(`/api/student/items/${itemId}`);
            if (response.ok) {
                const data = await response.json();
                setItem(data.item);
                setReviews(data.reviews);
                setHasReviewed(data.hasReviewed);
            }
        } catch (error) {
            console.error('Failed to fetch item details:', error);
        } finally {
            setLoading(false);
        }
    };

    const averageRating = reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0;

    if (status === 'loading' || loading) {
        return <Loading />;
    }

    if (!item) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <Card>
                    <CardContent>
                        <p className="text-gray-600">Item not found</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Link
                    href={`/canteens/${item.canteen._id}`}
                    className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6"
                >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Back to {item.canteen.name}
                </Link>

                {/* Item Details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Images */}
                    <div className="space-y-4">
                        {item.images[0] && (
                            <img
                                src={item.images[0]}
                                alt={item.name}
                                className="w-full h-96 object-cover rounded-lg"
                            />
                        )}
                        {item.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-2">
                                {item.images.slice(1).map((img, idx) => (
                                    <img
                                        key={idx}
                                        src={img}
                                        alt={`${item.name} ${idx + 2}`}
                                        className="w-full h-24 object-cover rounded-lg"
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Details */}
                    <div>
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">{item.name}</h1>
                                <Link
                                    href={`/canteens/${item.canteen._id}`}
                                    className="text-blue-600 hover:text-blue-700"
                                >
                                    {item.canteen.name}
                                </Link>
                            </div>
                            {!item.isAvailable && (
                                <span className="px-3 py-1 bg-red-100 text-red-600 text-sm rounded-full">
                                    Currently Unavailable
                                </span>
                            )}
                        </div>

                        <div className="mb-6">
                            <span className="text-4xl font-bold text-blue-600">
                                {formatCurrency(item.price)}
                            </span>
                        </div>

                        {item.description && (
                            <p className="text-gray-700 mb-6">{item.description}</p>
                        )}

                        {reviews.length > 0 && (
                            <div className="flex items-center gap-2 mb-6 p-4 bg-yellow-50 rounded-lg">
                                <Star className="w-6 h-6 text-yellow-400 fill-current" />
                                <span className="text-xl font-semibold">{averageRating.toFixed(1)}</span>
                                <span className="text-gray-600">({reviews.length} reviews)</span>
                            </div>
                        )}

                        <div className="space-y-3 mb-6">
                            <div className="flex items-center gap-2 text-gray-700">
                                <Tag className="w-5 h-5" />
                                <span>{item.category}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-700">
                                <Phone className="w-5 h-5" />
                                <span>{item.canteen.phone}</span>
                            </div>
                        </div>

                        {!hasReviewed && !showReviewForm && (
                            <Button onClick={() => setShowReviewForm(true)} variant="primary" className="w-full">
                                Write a Review
                            </Button>
                        )}
                    </div>
                </div>

                {/* Review Form */}
                {showReviewForm && !hasReviewed && (
                    <div className="mb-8">
                        <ReviewForm
                            itemId={itemId}
                            itemName={item.name}
                            onSuccess={() => {
                                setShowReviewForm(false);
                                fetchItemDetails();
                            }}
                            onCancel={() => setShowReviewForm(false)}
                        />
                    </div>
                )}

                {/* Reviews Section */}
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        Reviews ({reviews.length})
                    </h2>

                    {reviews.length === 0 ? (
                        <Card>
                            <CardContent>
                                <div className="text-center py-8">
                                    <div className="flex justify-center mb-4">
                                        <Star className="w-12 h-12 text-gray-300" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                        No reviews yet
                                    </h3>
                                    <p className="text-gray-600">
                                        Be the first to review this item!
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-6">
                            {reviews.map((review) => (
                                <Card key={review._id}>
                                    <CardContent>
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <p className="font-semibold text-gray-900">{review.studentId.name}</p>
                                                <p className="text-sm text-gray-500">{formatRelativeTime(new Date(review.createdAt))}</p>
                                            </div>
                                            <div className="flex gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                        </div>

                                        <p className="text-gray-700 mb-4">{review.text}</p>

                                        {review.images.length > 0 && (
                                            <div className="grid grid-cols-4 gap-2 mb-4">
                                                {review.images.map((img, idx) => (
                                                    <img
                                                        key={idx}
                                                        src={img}
                                                        alt={`Review image ${idx + 1}`}
                                                        className="w-full h-24 object-cover rounded-lg"
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </CardContent>

                                    {review.reply && (
                                        <CardFooter>
                                            <div className="w-full bg-blue-50 p-4 rounded-lg">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded">
                                                        Canteen Reply
                                                    </span>
                                                    <span className="text-sm font-medium text-gray-900">
                                                        {review.reply.canteenName}
                                                    </span>
                                                    <span className="text-sm text-gray-500">
                                                        • {formatRelativeTime(new Date(review.reply.createdAt))}
                                                    </span>
                                                </div>
                                                <p className="text-gray-700">{review.reply.text}</p>
                                            </div>
                                        </CardFooter>
                                    )}
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
