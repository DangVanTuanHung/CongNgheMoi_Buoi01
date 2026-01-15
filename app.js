const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));

// 👉 STATIC CSS (ĐẶT Ở ĐÂY)
app.use(express.static('public'));

app.use(session({
    secret: 'secret-key',
    resave: false,
    saveUninitialized: true
}));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 👉 LOGIN ROUTES
app.use('/', require('./routes/auth.routes'));

// 👉 PRODUCT ROUTES
app.use('/', require('./routes/product.routes'));

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});