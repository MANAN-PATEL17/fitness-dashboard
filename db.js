const mysql = require('mysql2/promise');

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'fitness_tracker'
};

let connection;

async function getConnection() {
    if (!connection) {
        connection = await mysql.createConnection(dbConfig);
    }
    return connection;
}

module.exports = { getConnection };

