const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/api/tasks', (req, res) => {
    db.getTasks((err, tasks) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to retrieve tasks' });
        }
        res.json(tasks);
    });
});

app.post('/api/tasks', (req, res) => {
    const task = req.body.task;
    db.addTask(task, (err) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to add task' });
        }
        res.status(201).json({ message: 'Task added successfully' });
    });
});

app.delete('/api/tasks/:id', (req, res) => {
    const taskId = req.params.id;
    db.deleteTask(taskId, (err) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to delete task' });
        }
        res.status(204).send();
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});