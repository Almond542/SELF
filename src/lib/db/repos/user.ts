import { getDb } from "../index"
import { User } from "../validation"

export const UserRepository = {
    async findByUsername(username: string): Promise<User | null> {
        const db = await getDb()
        const result = await db.query<User>(
            "SELECT * FROM users WHERE username = $1",
            [username]
        )
        return result.rows[0] || null
    },

    async create(username: string, passwordHash: string): Promise<User> {
        const db = await getDb()
        const result = await db.query<User>(
            "INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING *",
            [username, passwordHash]
        )
        return result.rows[0]
    },

    async findById(id: string): Promise<User | null> {
        const db = await getDb()
        const result = await db.query<User>(
            "SELECT * FROM users WHERE id = $1",
            [id]
        )
        return result.rows[0] || null
    }
}
