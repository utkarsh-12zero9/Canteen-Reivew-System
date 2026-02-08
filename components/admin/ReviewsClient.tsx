'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';

interface Review {
    _id: string;
    rating: number;
    text: string;
    images?: string[];
    createdAt: string;
    studentId: {
        _id: string;
        name: string;
        email: string;
    };
    itemId: {
        _id: string;
        name: string;
    };
    collegeId: {
        _id: string;
        name: string;
    };
}

interface ReviewsClientProps {
    initialReviews: Review[];
}

export default function ReviewsClient({ initialReviews }: ReviewsClientProps) {
    const router = useRouter();
    const [reviews, setReviews] = useState<Review[]>(initialReviews);
    const [isDeleting, setIsDeleting] = useState<string | null>(null);

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this review? This action cannot be undone.')) {
            return;
        }

        setIsDeleting(id);
        try {
            const res = await fetch(`/api/admin/reviews?id=${id}`, {
                method: 'DELETE',
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Failed to delete review');
            }

            toast.success('Review deleted successfully');
            setReviews(reviews.filter((r) => r._id !== id));
            router.refresh(); // Refresh server data
        } catch (error: any) {
            console.error(error);
            toast.error(error.message);
        } finally {
            setIsDeleting(null);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900">All Reviews</h2>
                <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                    {reviews.length} total
                </span>
            </div>

            {reviews.length === 0 ? (
                <div className="p-12 text-center text-gray-500">
                    No reviews found.
                </div>
            ) : (
                <div className="divide-y divide-gray-100">
                    {reviews.map((review) => (
                        <div key={review._id} className="p-6 hover:bg-gray-50 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="font-semibold text-gray-900">{review.itemId?.name || 'Unknown Item'}</h3>
                                            <span className="text-gray-300">•</span>
                                            <span className="text-sm text-gray-600">{review.collegeId?.name || 'Unknown College'}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <span>{review.studentId?.name || 'Anonymous'} ({review.studentId?.email})</span>
                                            <span>•</span>
                                            <span>{new Date(review.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center bg-yellow-50 px-2 py-1 rounded text-yellow-700 font-medium text-sm">
                                        <span className="mr-1">★</span>
                                        {review.rating}
                                    </div>
                                    <button
                                        onClick={() => handleDelete(review._id)}
                                        disabled={isDeleting === review._id}
                                        className="text-red-600 hover:text-red-800 text-sm font-medium disabled:opacity-50"
                                    >
                                        {isDeleting === review._id ? 'Deleting...' : 'Delete'}
                                    </button>
                                </div>
                            </div>

                            <p className="text-gray-800 mb-4">{review.text}</p>

                            {/* Review Images */}
                            {review.images && review.images.length > 0 && (
                                <div className="flex gap-2 overflow-x-auto pb-2">
                                    {review.images.map((img, idx) => (
                                        <div key={idx} className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden border border-gray-200">
                                            <Image src={img} alt="Review" fill className="object-cover" />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
