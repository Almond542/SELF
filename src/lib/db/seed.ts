import { DEFAULT_USER_ID, getDb } from "./index"
import { CategoryRepository } from "./repos/category"

const DEFAULT_CATEGORIES = [
    "Rent",
    "Groceries",
    "Dining",
    "Transport",
    "Shopping",
    "Subscriptions",
    "Entertainment",
    "Travel",
    "Utilities",
    "Health",
    "Other"
]

export async function seedDefaultCategories(userId: string = DEFAULT_USER_ID) {
    const existing = await CategoryRepository.list(userId)

    if (existing.length === 0) {
        console.log("Seeding default categories...")
        for (const name of DEFAULT_CATEGORIES) {
            await CategoryRepository.create(name, userId)
        }
        console.log("Seeding complete.")
    }
}

export async function seedDefaultUser() {
    const db = await getDb()
    // Check if default user exists
    const result = await db.query("SELECT id FROM users WHERE id = $1", [DEFAULT_USER_ID])

    if (result.rows.length === 0) {
        console.log("Creating default user...")
        await db.query(
            "INSERT INTO users (id, username, password_hash) VALUES ($1, $2, $3)",
            [DEFAULT_USER_ID, "default_user", "local_only"]
        )
    }
}
