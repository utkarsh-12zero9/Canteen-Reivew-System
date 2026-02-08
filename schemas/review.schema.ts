import { z } from 'zod';

/**
 * Review validation schema
 */
export const reviewSchema = z.object({
    itemId: z.string().min(1, 'Item ID is required'),
    rating: z.number().min(1, 'Rating must be at least 1').max(5, 'Rating cannot exceed 5'),
    text: z
        .string()
        .min(10, 'Review must be at least 10 characters')
        .max(1000, 'Review cannot exceed 1000 characters'),
    images: z
        .array(z.string().url('Invalid image URL'))
        .min(1, 'At least one image is required')
        .max(5, 'Maximum 5 images allowed'),
});

export type ReviewInput = z.infer<typeof reviewSchema>;

/**
 * Reply validation schema
 */
export const replySchema = z.object({
    reviewId: z.string().min(1, 'Review ID is required'),
    text: z
        .string()
        .min(5, 'Reply must be at least 5 characters')
        .max(500, 'Reply cannot exceed 500 characters'),
});

export type ReplyInput = z.infer<typeof replySchema>;
