const express = require('express');
const router = express.Router();
const db = require('../db/mysql');

function auth(req, res, next) {
    if (!req.session.user) {
        return res.redirect('/login');
    }
    next();
}

// READ
router.get('/', auth, async(req, res) => {
    const [rows] = await db.query('SELECT * FROM products');
    res.render('products', { products: rows });
});

// CREATE
router.post('/add', auth, async(req, res) => {
    const { name, price, quantity } = req.body;
    await db.query(
        'INSERT INTO products(name, price, quantity) VALUES (?, ?, ?)', [name, price, quantity]
    );
    res.redirect('/');
});

// DELETE
router.get('/delete/:id', auth, async(req, res) => {
    await db.query('DELETE FROM products WHERE id=?', [req.params.id]);
    res.redirect('/');
});

// EDIT FORM
router.get('/edit/:id', auth, async(req, res) => {
    const [rows] = await db.query(
        'SELECT * FROM products WHERE id=?', [req.params.id]
    );
    res.render('edit', { product: rows[0] });
});

// UPDATE
router.post('/edit/:id', auth, async(req, res) => {
    const { name, price, quantity } = req.body;
    await db.query(
        'UPDATE products SET name=?, price=?, quantity=? WHERE id=?', [name, price, quantity, req.params.id]
    );
    res.redirect('/');
});

module.exports = router;