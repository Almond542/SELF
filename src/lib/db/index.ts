import { PGlite } from "@electric-sql/pglite"
import { SCHEMA } from "./schema"

export const DEFAULT_USER_ID = "00000000-0000-0000-0000-000000000000"

let db: PGlite | null = null

export async function getDb() {
    if (db) return db

    // Use idb:// as the data directory for browser persistence
    db = new PGlite("idb://self-db")

    // Initialize schema
    await db.exec(SCHEMA)

    return db
}
