import {email, z} from 'zod';

export const registerSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters"),
    email: z.string().email("Invalid email format"),
    password: z.string().min(8, "Passwordmust be at least 8 characters")
})

export const loginSchema = z.object({
    email: z.string().email("Invalid email format"),
    password: z.string()
})