'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/components/shared/ImageUpload';
import Button from '@/components/shared/Button';
import { TextArea } from '@/components/shared/FormInputs';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/shared/Card';

interface ReviewFormProps {
    itemId: string;
    itemName: string;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function ReviewForm({ itemId, itemName, onSuccess, onCancel }: ReviewFormProps) {
    const router = useRouter();
    const [rating, setRating] = useState(0);
    const [hoveredRating, setHoveredRating] = useState(0);
    const [text, setText] = useState('');
    const [images, setImages] = useState<string[]>([]);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Validation
        if (rating === 0) {
            setError('Please select a rating');
            return;
        }
        if (text.length < 10) {
            setError('Review must be at least 10 characters');
            return;
        }
        if (images.length === 0) {
            setError('At least one image is required');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch('/api/student/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    itemId,
                    rating,
                    text,
                    images,
                }),
            });

            if (response.ok) {
                if (onSuccess) {
                    onSuccess();
                } else {
                    router.push(`/items/${itemId}`);
                }
            } else {
                const data = await response.json();
                setError(data.error || 'Failed to submit review');
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Write a Review for {itemName}</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Rating */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Rating <span className="text-red-600">*</span>
                        </label>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRating(star)}
                                    onMouseEnter={() => setHoveredRating(star)}
                                    onMouseLeave={() => setHoveredRating(0)}
                                    className="focus:outline-none"
                                >
                                    <svg
                                        className={`w-10 h-10 ${star <= (hoveredRating || rating)
                                                ? 'text-yellow-400 fill-current'
                                                : 'text-gray-300'
                                            } transition-colors`}
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                </button>
                            ))}
                        </div>
                        {rating > 0 && (
                            <p className="text-sm text-gray-600 mt-1">
                                {rating === 1 && 'Poor'}
                                {rating === 2 && 'Fair'}
                                {rating === 3 && 'Good'}
                                {rating === 4 && 'Very Good'}
                                {rating === 5 && 'Excellent'}
                            </p>
                        )}
                    </div>

                    {/* Review Text */}
                    <TextArea
                        label="Your Review"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Share your experience with this item..."
                        rows={5}
                        required
                        error={text.length > 0 && text.length < 10 ? 'Minimum 10 characters required' : ''}
                    />
                    <p className="text-sm text-gray-500">
                        {text.length} / 1000 characters
                    </p>

                    {/* Images */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Photos <span className="text-red-600">*</span>
                        </label>
                        <ImageUpload
                            onUpload={setImages}
                            maxImages={5}
                            currentImages={images}
                            required
                        />
                        <p className="text-sm text-gray-500 mt-2">
                            Upload 1-5 photos of the item. Photos help others make better decisions!
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-4">
                        <Button
                            type="submit"
                            variant="primary"
                            isLoading={isSubmitting}
                            disabled={isSubmitting}
                        >
                            Submit Review
                        </Button>
                        {onCancel && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onCancel}
                                disabled={isSubmitting}
                            >
                                Cancel
                            </Button>
                        )}
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
