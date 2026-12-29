
const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
app.use(express.json());

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

let students;

// Connect to MongoDB
async function connectDB() {
    await client.connect();

    const db = client.db('college');
    students = db.collection('students');

    console.log("MongoDB Connected");
}

// GET - Display all students
app.get('/students', async (req, res) => {
    const data = await students.find().toArray();
    res.json(data);
});

// POST - Add student
app.post('/students', async (req, res) => {
    await students.insertOne(req.body);
    res.send("Student added successfully");
});

// PUT - Update student
app.put('/students/:id', async (req, res) => {
    const id = parseInt(req.params.id);

    await students.updateOne(
        { id: id },
        { $set: req.body }
    );

    res.send("Student updated successfully");
});

// DELETE - Delete student
app.delete('/students/:id', async (req, res) => {
    const id = parseInt(req.params.id);

    await students.deleteOne({ id: id });

    res.send("Student deleted successfully");
});

// Start server after database connection
connectDB().then(() => {
    app.listen(5000, () => {
        console.log("Server running on port 5000");
    });
}).catch(console.error);
