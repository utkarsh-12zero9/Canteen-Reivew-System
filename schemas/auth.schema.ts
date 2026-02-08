import { z } from 'zod';

/**
 * Sign-in validation
 */
export const signInSchema = z.object({
    email: z
        .string()
        .email('Invalid email format')
        .endsWith('.edu', 'Must be a .edu email address'),
});

export type SignInInput = z.infer<typeof signInSchema>;

/**
 * Role update validation
 */
export const roleUpdateSchema = z.object({
    role: z.enum(['student', 'canteen'], {
        errorMap: () => ({ message: 'Invalid role selection' }),
    }),
});

export type RoleUpdateInput = z.infer<typeof roleUpdateSchema>;
