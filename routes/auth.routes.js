const express = require('express');
const router = express.Router();
const db = require('../db/mysql');

router.get('/login', (req, res) => {
    res.render('login');
});

router.post('/login', async(req, res) => {
    const { username, password } = req.body;

    const [rows] = await db.query(
        'SELECT * FROM users WHERE username=? AND password=?', [username, password]
    );

    if (rows.length > 0) {
        req.session.user = rows[0];
        res.redirect('/');
    } else {
        res.send('Login failed');
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

module.exports = router;