const mysql = require('mysql');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Gccpp9423c*',
    database: 'todo_app'
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed: ' + err.stack);
        return;
    }
    console.log('Connected to database.');
});

const addTask = (task, callback) => {
    const query = 'INSERT INTO tasks (task) VALUES (?)';
    db.query(query, [task], (err, results) => {
        if (err) return callback(err);
        callback(null, results.insertId);
    });
};

const getTasks = (callback) => {
    const query = 'SELECT * FROM tasks';
    db.query(query, (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
};

const deleteTask = (id, callback) => {
    const query = 'DELETE FROM tasks WHERE id = ?';
    db.query(query, [id], (err, results) => {
        if (err) return callback(err);
        callback(null, results.affectedRows);
    });
};

module.exports = {
    addTask,
    getTasks,
    deleteTask
};