
const express = require('express');
const app = express();

app.use(express.json());

// Product data
let products = [
    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 50000,
        quantity: 10
    },
    {
        id: 2,
        name: "Mouse",
        category: "Electronics",
        price: 500,
        quantity: 20
    }
];

// GET - Display all products
app.get('/products', (req, res) => {
    res.json(products);
});

// GET - Display product by ID
app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).send("Product not found");
    }

    res.json(product);
});

// POST - Add new product
app.post('/products', (req, res) => {
    const { name, category, price, quantity } = req.body;

    const product = {
        id: products.length
            ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name,
        category,
        price,
        quantity
    };

    products.push(product);

    res.status(201).json({
        message: "Product added successfully",
        product
    });
});

// PUT - Update product
app.put('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).send("Product not found");
    }

    Object.assign(product, req.body);
    product.id = id;

    res.json({
        message: "Product updated successfully",
        product
    });
});

// DELETE - Delete product
app.delete('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).send("Product not found");
    }

    products.splice(index, 1);

    res.send("Product deleted successfully");
});

// GET - Filter products by category
app.get('/products/category/:category', (req, res) => {
    const category = req.params.category.toLowerCase();

    const result = products.filter(
        p => p.category.toLowerCase() === category
    );

    if (result.length === 0) {
        return res.status(404).send("Category not found");
    }

    res.json(result);
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
