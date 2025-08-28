import mysql from "mysql2/promise";

class Database {
    constructor() {
        this.pool = null;
        this.init();
    }
    init() {
        this.pool = mysql.createPool({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            port: process.env.DB_PORT || 3306,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
            charset: "utf8mb4"
        })
        this.pool.getConnection().then(conn => {
            this.pool.ping().then(() => {
                console.log("Database connected successfully");
                conn.release();
            }).catch(err => {
                console.error("Database ping error:", err);
            });
        })
    }

    async query(sql, params = []) {
        try {
            const [rows] = await this.pool.execute(sql, params);
            return rows;
        } catch (error) {
            console.error("Database query error:", error);
            throw error;
        }
    }
}

export default new Database();