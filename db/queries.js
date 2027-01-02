const { pool } = require('./pool');

/* Create */
async function createUser(firstName, lastName, username, password) {
    const { rows } = await pool.query(`INSERT INTO users (first_name, last_name, username, password)
        VALUES ($1, $2, $3, $4)
        RETURNING id, first_name, last_name, username, membership_status, admin_status;`,
        [firstName, lastName, username, password])
    return rows[0];
};

async function createMessage(title, content, user_id) {
    const { rows } = await pool.query(`INSERT INTO messages (title, content, user_id)
        VALUES ($1, $2, $3)
        RETURNING *`,
        [title, content, user_id]);
    return rows[0];
};

/* Read */
async function getUserById(id) {
    const { rows } = await pool.query('SELECT id, first_name, last_name, username, membership_status, admin_status FROM users WHERE id=$1;', [id]);
    return rows[0];
};

async function getUserByUsername(username) {
    const { rows } = await pool.query('SELECT id, first_name, last_name, username, password, membership_status, admin_status FROM users WHERE username=$1', [username]);
    return rows[0];
}

async function getMessageById(id) {
    const { rows } = await pool.query('SELECT * FROM messages WHERE id=$1', [id]);
    return rows[0];
}

async function getEveryMessageEver() {
    const { rows } = await pool.query(`SELECT messages.id, messages.title, messages.content, messages.created_at, messages.user_id, users.username
        FROM messages
        JOIN users ON users.id=messages.user_id
        ORDER BY messages.created_at DESC;`);
    return rows;
};

async function getEveryMessageOfASpecificUserByUserId(id) {
    const { rows } = await pool.query(`SELECT messages.id, messages.title, messages.content, messages.created_at, messages.user_id, users.username
        FROM messages
        JOIN users ON users.id=messages.user_id
        WHERE user_id=$1
        ORDER BY messages.created_at DESC;`, [id]);
    return rows;
}

/* Update */
async function updateMembershipStatus(userId) {
    const { rowCount } = await pool.query('UPDATE users SET membership_status=TRUE WHERE id=$1', [userId])
    return rowCount;
};

async function updateAdminStatus(userId) {
    const { rowCount } = await pool.query('UPDATE users SET admin_status=TRUE WHERE id=$1', [userId])
    return rowCount;
}

/* Delete */
async function deleteMessageById(id) {
    const { rowCount } = await pool.query('DELETE FROM messages WHERE id=$1', [id]);
    return rowCount;
}

module.exports = {
    createUser,
    createMessage,
    getUserById,
    getUserByUsername,
    getMessageById,
    getEveryMessageEver,
    getEveryMessageOfASpecificUserByUserId,
    updateMembershipStatus,
    updateAdminStatus,
    deleteMessageById,
}