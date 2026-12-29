
const API = '/books';

// GET - Display books
async function getBooks() {
    const response = await fetch(API);
    const books = await response.json();

    const list = document.getElementById('bookList');
    list.innerHTML = '';

    books.forEach(book => {
        list.innerHTML += `
            <div class="book">
                <h3>${book.title}</h3>
                <p>Author: ${book.author}</p>

                <button onclick="editBook(${book.id},
                    '${book.title.replace(/'/g, "\\'")}',
                    '${book.author.replace(/'/g, "\\'")}')">
                    Edit
                </button>

                <button onclick="deleteBook(${book.id})">
                    Delete
                </button>
            </div>
        `;
    });
}

// POST - Add book
async function addBook() {
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;

    if (!title || !author) {
        alert("Enter book details");
        return;
    }

    await fetch(API, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, author })
    });

    alert("Book added successfully");
    clearForm();
    getBooks();
}

// Fill form for update
function editBook(id, title, author) {
    document.getElementById('bookId').value = id;
    document.getElementById('title').value = title;
    document.getElementById('author').value = author;
}

// PUT - Update book
async function updateBook() {
    const id = document.getElementById('bookId').value;
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;

    if (!id || !title || !author) {
        alert("Select a book and enter details");
        return;
    }

    await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, author })
    });

    alert("Book updated successfully");
    clearForm();
    getBooks();
}

// DELETE - Delete book
async function deleteBook(id) {
    if (!confirm("Are you sure you want to delete?")) return;

    await fetch(`${API}/${id}`, {
        method: 'DELETE'
    });

    alert("Book deleted successfully");
    getBooks();
}

function clearForm() {
    document.getElementById('bookId').value = '';
    document.getElementById('title').value = '';
    document.getElementById('author').value = '';
}

// Display books on page load
getBooks();
