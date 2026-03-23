import pool from "../config/databases.config.js";

export const TABLE_SCHEMA = `
    CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(13) NOT NULL,
        email VARCHAR(256)
    );
    CREATE TABLE IF NOT EXISTS concerts(
        id SERIAL PRIMARY KEY,
        name VARCHAR(256) NOT NULL,
        data TIMESTAMP NOT NULL,
        size SMALLINT NOT NULL,
        location VARCHAR(156)
    );
    CREATE TABLE IF NOT EXISTS tariffs(
        id SERIAL PRIMARY KEY,
        price SMALLINT NOT NULL,
        position VARCHAR(100),
        concert_id INT REFERENCES concerts(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS tickets(
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id) ON DELETE CASCADE,
        tariff_id INT REFERENCES tariffs(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

`

async function migrateSchema() {
    const client = await pool.connect();
    try {
        pool.query(TABLE_SCHEMA)
        console.log("ALL TABLE MIGRATED");

    } catch (error) {
        console.log("xatolik");
    } finally {
        client.release();
    }
};

await migrateSchema();