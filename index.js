const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session');
const bcrypt = require('bcrypt');


const produitRoute = require('./Routes/produits');
const clientRoute = require('./Routes/clients');
const adminRoute = require('./Routes/admins');
const acceuilRoute = require('./Routes/acceuil');


const con = require('./connexion')

app.set("view engine", "ejs");
app.set('views', './vues');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}))
app.use(session({secret: 'hnkk_secret', resave: false, saveUninitialized: true}));

app.use('/produit', produitRoute);
app.use('/client', clientRoute);
app.use('/acceuil', acceuilRoute);
app.use('/admin', adminRoute);
app.use(express.static(path.join(__dirname, 'public')));

app.use('/uploads', express.static('public/images/image'));
app.use(express.static('public'));

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log("APPLICATION LANCEE SUR LE PORT " + PORT);
});


