const db = require('../config/db');

const Perfume = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM perfumes ORDER BY created_at DESC');
        return rows;
    },
    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM perfumes WHERE id = ?', [id]);
        return rows[0];
    },
    create: async (data) => {
        const { name, brand, category, price, stock, description, image_url } = data;
        const [result] = await db.query(
            'INSERT INTO perfumes (name, brand, category, price, stock, description, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [name || "", brand || "", category || "", price || 0, stock || 0, description || "", image_url || ""]
        );
        return result;
    },
    update: async (id, data) => {
        const { name, brand, category, price, stock, description, image_url } = data;
        // Gunakan COALESCE agar jika data baru kosong, ia tetap memakai data lama di DB
        const query = `
            UPDATE perfumes 
            SET name = ?, 
                brand = ?, 
                category = ?, 
                price = ?, 
                stock = ?, 
                description = ?, 
                image_url = ? 
            WHERE id = ?
        `;
        const [result] = await db.query(query, [name, brand, category, price, stock, description, image_url, id]);
        return result;
    },
    delete: async (id) => {
        const [result] = await db.query('DELETE FROM perfumes WHERE id = ?', [id]);
        return result;
    }
};

module.exports = Perfume;