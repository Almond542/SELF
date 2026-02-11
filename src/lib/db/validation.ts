import { z } from "zod"

export const UserSchema = z.object({
    id: z.string().uuid().optional(),
    username: z.string().min(3),
    password_hash: z.string(),
    created_at: z.coerce.date().optional(),
})

export const CategorySchema = z.object({
    id: z.string().uuid().optional(),
    user_id: z.string().uuid(),
    name: z.string().min(1),
    created_at: z.coerce.date().optional(),
})

export const TransactionSchema = z.object({
    id: z.string().uuid().optional(),
    user_id: z.string().uuid(),
    amount: z.coerce.number().positive(),
    type: z.enum(["expense", "income"]),
    category_id: z.string().uuid().nullable(),
    date: z.coerce.date(),
    merchant: z.string().optional().nullable(),
    notes: z.string().optional().nullable(),
    created_at: z.coerce.date().optional(),
})


export type User = z.infer<typeof UserSchema>
export type Category = z.infer<typeof CategorySchema>
export type Transaction = z.infer<typeof TransactionSchema>
