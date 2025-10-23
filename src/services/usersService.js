export async function getAll(db) {
    const [rows] = await db.query('SELECT * FROM users')
    return rows
}

export async function getById(db, id) {
    const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id])
    return rows[0]
}

export async function create(db, data) {
    const [result] = await db.query('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [data.name, data.email, data.password])
    return result.insertId
}

export async function update(db, id, data) {
    const [result] = await db.query('UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?', [data.name, data.email, data.password, id])
    return result
}

export async function remove(db, id) {
    const [result] = await db.query('DELETE FROM users WHERE id = ?', [id])
    return result
}
