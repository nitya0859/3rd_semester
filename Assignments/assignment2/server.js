
const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

let books = [
    { id: 1, title: "Wings of Fire", author: "APJ Abdul Kalam" },
    { id: 2, title: "The Alchemist", author: "Paulo Coelho" }
];

let nextId = 3;

// GET - Display all books
app.get('/books', (req, res) => {
    res.json(books);
});

// POST - Add a book
app.post('/books', (req, res) => {
    const book = {
        id: nextId++,
        title: req.body.title,
        author: req.body.author
    };

    books.push(book);
    res.status(201).json(book);
});

// PUT - Update book
app.put('/books/:id', (req, res) => {
    const book = books.find(
        b => b.id === Number(req.params.id)
    );

    if (!book) {
        return res.status(404).send("Book not found");
    }

    book.title = req.body.title;
    book.author = req.body.author;

    res.json(book);
});

// DELETE - Delete book
app.delete('/books/:id', (req, res) => {
    const index = books.findIndex(
        b => b.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).send("Book not found");
    }

    books.splice(index, 1);
    res.send("Book deleted successfully");
});

// Start server
app.listen(3001, () => {
    console.log("Server running at http://localhost:3001");
});
