import { z } from 'zod';

export const studentProfileUpdateSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').optional(),
    phone: z.string()
        .regex(/^\+?[\d\s-()]+$/, 'Invalid phone number')
        .optional()
        .or(z.literal('')),
    allowContact: z.boolean().optional(),
    image: z.string().url('Invalid image URL').optional(),
});

export type StudentProfileUpdateInput = z.infer<typeof studentProfileUpdateSchema>;
