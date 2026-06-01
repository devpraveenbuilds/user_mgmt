const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'welcome@123',
    password: 'welcome@123',
    database: 'user_management'
});

connection.connect((err) => {
    if (err) {
        console.log('Database connection failed');
        return;
    }

    console.log('MySQL Connected');
});

module.exports = connection;