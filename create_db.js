const dotenv = require('dotenv');
dotenv.config();

let mysql = require('mysql');

let connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: process.env.SQL_PASSWORD,
    database: "budget_tracker"
})

connection.connect(function(err) {
    if (err) throw err;
    console.log("Connected");
    let sql = `
        CREATE TABLE IF NOT EXISTS transactions (
            id INT AUTO_INCREMENT PRIMARY KEY,
            amount DECIMAL(10, 2) NOT NULL,
            type ENUM ('expense', 'income') NOT NULL,
            description TEXT,
            date_added DATETIME DEFAULT CURRENT_TIMESTAMP
        );`;

    connection.query(sql, function (err, result) {
        if (err) throw err;
        console.log("table created");
        connection.end();
    });
});