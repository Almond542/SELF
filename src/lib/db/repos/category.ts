import { getDb, DEFAULT_USER_ID } from "../index"
import { Category } from "../validation"

export const CategoryRepository = {
    async list(userId: string = DEFAULT_USER_ID): Promise<Category[]> {
        const db = await getDb()
        const result = await db.query<Category>(
            "SELECT * FROM categories WHERE user_id = $1 ORDER BY name ASC",
            [userId]
        )
        return result.rows
    },

    async create(name: string, userId: string = DEFAULT_USER_ID): Promise<Category> {
        const db = await getDb()
        const result = await db.query<Category>(
            "INSERT INTO categories (user_id, name) VALUES ($1, $2) RETURNING *",
            [userId, name]
        )
        return result.rows[0]
    },

    async delete(id: string, userId: string = DEFAULT_USER_ID): Promise<void> {
        const db = await getDb()
        await db.query(
            "DELETE FROM categories WHERE id = $1 AND user_id = $2",
            [id, userId]
        )
    },

    async update(id: string, name: string, userId: string = DEFAULT_USER_ID): Promise<Category> {
        const db = await getDb()
        const result = await db.query<Category>(
            "UPDATE categories SET name = $1 WHERE id = $2 AND user_id = $3 RETURNING *",
            [name, id, userId]
        )
        return result.rows[0]
    }
}
