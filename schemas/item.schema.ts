import { z } from 'zod';

/**
 * Item validation schema
 */
export const itemSchema = z.object({
    name: z.string().min(1, 'Item name is required').max(100, 'Name too long'),
    description: z.string().max(500, 'Description too long').optional(),
    price: z.number().min(0, 'Price cannot be negative'),
    category: z.enum([
        'Breakfast',
        'Lunch',
        'Dinner',
        'Snacks',
        'Beverages',
        'Desserts',
        'Other',
    ]),
    images: z
        .array(z.string().url('Invalid image URL'))
        .min(1, 'At least one image is required')
        .max(5, 'Maximum 5 images allowed'),
    isAvailable: z.boolean().default(true),
});

export type ItemInput = z.infer<typeof itemSchema>;

/**
 * Item update schema (all fields optional)
 */
export const itemUpdateSchema = itemSchema.partial();

export type ItemUpdateInput = z.infer<typeof itemUpdateSchema>;
