import { z } from 'zod';

/**
 * Canteen profile validation schema
 */
export const canteenProfileSchema = z.object({
    name: z.string().min(1, 'Canteen name is required').max(100, 'Name too long'),
    phone: z
        .string()
        .regex(/^\+?[\d\s-()]+$/, 'Invalid phone number format')
        .min(10, 'Phone number too short'),
    openTimings: z.string().min(1, 'Open timings are required'),
    description: z.string().max(500, 'Description too long').optional(),
});

export type CanteenProfileInput = z.infer<typeof canteenProfileSchema>;

/**
 * Canteen profile update schema
 */
export const canteenProfileUpdateSchema = canteenProfileSchema.partial();

export type CanteenProfileUpdateInput = z.infer<typeof canteenProfileUpdateSchema>;
