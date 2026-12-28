const { Client } = require('pg');

const sql = `
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        first_name VARCHAR(255) NOT NULL,
        last_name VARCHAR(255) NOT NULL,
        username VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        membership_status BOOLEAN NOT NULL DEFAULT FALSE,
        admin_status BOOLEAN NOT NULL DEFAULT FALSE
    );

    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        title VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS user_sessions (
        "sid" varchar NOT NULL COLLATE "default",
        "sess" json NOT NULL,
        "expire" timestamp(6) NOT NULL
    )
    WITH (OIDS=FALSE);

    ALTER TABLE "user_sessions" ADD CONSTRAINT "session_pkey" PRIMARY KEY ("sid") NOT DEFERRABLE INITIALLY IMMEDIATE;

    CREATE INDEX IF NOT EXISTS "IDX_session_expire" ON "user_sessions" ("expire");

    CREATE INDEX IF NOT EXISTS messages_users_id_idx ON messages(user_id);

    INSERT INTO users (first_name, last_name, username, password)
                VALUES ('john', 'doe', 'johndoe', '123456');

    INSERT INTO users (first_name, last_name, username, password)
                VALUES ('jane', 'does', 'jahedoes', '123456');

    INSERT INTO messages (title, content, user_id)
                VALUES ('FIRST MESSAGE', 'Lorem ipsum or something', 1);

    INSERT INTO messages (title, content, user_id)
                VALUES ('SECOND MESSAGE', 'something or Lorem ipsum', 2);
`;

async function main() {
    if (!process.argv[2]) {
        console.log('please pass a connection string to populate the database');
        process.exit(1);
    };

    const client = new Client({
        connectionString: process.argv[2],
    });

    try {
        await client.connect();
        await client.query(sql);
        console.log("done");
    } catch (error) {
        console.error(error);
        process.exitCode = 1
    } finally {
        await client.end();
    };
};

main();