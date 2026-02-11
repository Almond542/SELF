import { getDb, DEFAULT_USER_ID } from "../index"
import { Transaction } from "../validation"

export const TransactionRepository = {
    async list(userId: string = DEFAULT_USER_ID): Promise<Transaction[]> {
        const db = await getDb()
        const result = await db.query<Transaction>(
            "SELECT * FROM transactions WHERE user_id = $1 ORDER BY date DESC",
            [userId]
        )
        return result.rows
    },

    async create(data: Omit<Transaction, "id" | "user_id" | "created_at">, userId: string = DEFAULT_USER_ID): Promise<Transaction> {
        const db = await getDb()
        const result = await db.query<Transaction>(
            `INSERT INTO transactions (user_id, amount, type, category_id, date, merchant, notes) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [userId, data.amount, data.type, data.category_id, data.date.toISOString(), data.merchant, data.notes]
        )
        return result.rows[0]
    },

    async delete(id: string, userId: string = DEFAULT_USER_ID): Promise<void> {
        const db = await getDb()
        await db.query(
            "DELETE FROM transactions WHERE id = $1 AND user_id = $2",
            [id, userId]
        )
    },

    async getMonthlySummary(month: number, year: number, userId: string = DEFAULT_USER_ID) {
        const db = await getDb()
        const startDate = new Date(year, month - 1, 1).toISOString()
        const endDate = new Date(year, month, 0, 23, 59, 59).toISOString()

        const result = await db.query(`
      SELECT 
        SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as total_spending,
        SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as total_income
      FROM transactions 
      WHERE user_id = $1 AND date >= $2 AND date <= $3
    `, [userId, startDate, endDate])

        const row = result.rows[0] as any
        return {
            totalSpending: Number(row.total_spending || 0),
            totalIncome: Number(row.total_income || 0),
            netSavings: Number(row.total_income || 0) - Number(row.total_spending || 0)
        }
    }
}
