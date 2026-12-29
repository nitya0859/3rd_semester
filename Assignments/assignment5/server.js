
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const studentRoutes = require('./routes/studentRoutes');

const app = express();

app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send("Student Management API is Running");
});

// Student routes
app.use('/students', studentRoutes);

// Connect database and start server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });

});
