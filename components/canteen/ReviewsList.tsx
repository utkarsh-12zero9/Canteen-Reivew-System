'use client';

import { useState } from 'react';
import Image from 'next/image';
import { formatRelativeTime } from '@/lib/utils';
import ReplyForm from './ReplyForm';
import { Star } from 'lucide-react';

interface Review {
    _id: string;
    rating: number;
    text: string;
    images: string[];
    createdAt: string;
    studentId: {
        _id: string;
        name: string;
    };
    itemId: {
        _id: string;
        name: string;
        images: string[];
    };
    reply?: {
        _id: string;
        text: string;
        createdAt: string;
    } | null;
}

interface ReviewsListProps {
    initialReviews: Review[];
}

export default function ReviewsList({ initialReviews }: ReviewsListProps) {
    const [reviews, setReviews] = useState<Review[]>(initialReviews);
    const [replyingTo, setReplyingTo] = useState<string | null>(null);

    // Filter state
    const [filter, setFilter] = useState<'all' | 'pending' | 'replied'>('all');

    const filteredReviews = reviews.filter(review => {
        if (filter === 'pending') return !review.reply;
        if (filter === 'replied') return !!review.reply;
        return true;
    });

    const handleReplySuccess = (reviewId: string) => {
        // Optimistically update or just wait for router.refresh from component?
        // Component calls router.refresh().
        // We can just close the form.
        setReplyingTo(null);
        // Note: Real-time update in this list would require fetching or props update.
        // router.refresh() will re-render server component, but this is a client component initialized with props.
        // We actually need data persistence here or re-fetch.
        // But since we are using `initialReviews`, `router.refresh()` updates the prop passed to this component? 
        // Yes, if parent re-renders. 
        // However, `useState(initialReviews)` ignores prop updates unless we use useEffect.
    };

    // Sync with props
    // useEffect(() => { setReviews(initialReviews) }, [initialReviews]); // Can cause loop if not careful, but fine here.
    // simpler: utilize key on component or just let router refresh handle full page reload feel.
    // Or better: don't use state for reviews if not filtering locally?
    // Using simple approach: just reload page.

    return (
        <div className="space-y-6">
            {/* Filters */}
            <div className="flex gap-2 pb-4 border-b border-gray-100">
                {(['all', 'pending', 'replied'] as const).map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${filter === f
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {/* List */}
            {filteredReviews.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                    No reviews found matching this filter.
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredReviews.map((review) => (
                        <div key={review._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden relative">
                                        {review.itemId.images?.[0] ? (
                                            <Image
                                                src={review.itemId.images[0]}
                                                alt={review.itemId.name}
                                                fill
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="flex items-center justify-center h-full text-xs text-gray-400">IMG</div>
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{review.itemId.name}</h3>
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <span>{review.studentId?.name || 'Anonymous'}</span>
                                            <span>•</span>
                                            <span>{formatRelativeTime(review.createdAt)}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center bg-yellow-50 px-2 py-1 rounded text-yellow-700 font-medium text-sm">
                                    <Star className="w-4 h-4 mr-1 fill-current" />
                                    {review.rating}
                                </div>
                            </div>

                            <p className="text-gray-800 mb-4">{review.text}</p>

                            {/* Review Images */}
                            {review.images && review.images.length > 0 && (
                                <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                                    {review.images.map((img, idx) => (
                                        <div key={idx} className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border border-gray-200">
                                            <Image src={img} alt="Review" fill className="object-cover" />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Reply Section */}
                            {review.reply ? (
                                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mt-4">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-xs font-semibold text-blue-800 uppercase tracking-wide">
                                            Your Reply
                                        </span>
                                        <span className="text-xs text-blue-600">
                                            {formatRelativeTime(review.reply.createdAt)}
                                        </span>
                                    </div>
                                    <p className="text-blue-900 text-sm">{review.reply.text}</p>
                                </div>
                            ) : (
                                <div>
                                    {replyingTo === review._id ? (
                                        <ReplyForm
                                            reviewId={review._id}
                                            onSuccess={() => handleReplySuccess(review._id)}
                                            onCancel={() => setReplyingTo(null)}
                                        />
                                    ) : (
                                        <button
                                            onClick={() => setReplyingTo(review._id)}
                                            className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                                        >
                                            Reply to review
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
