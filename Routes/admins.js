const express = require('express');
const router = express.Router();
const con = require('./../connexion');
const bcrypt = require('bcrypt');
const multer = require('multer');

// --- PAGE LOGIN ADMIN ---
router.get('/admin_form', (req, res) => {
    res.render('admin', { message: null });
});

// --- LOGIN ADMIN ---
router.post('/admin', (req, res) => {
    const { pseudo, motdepasse } = req.body;

    let requete = "SELECT * FROM admins WHERE pseudo = ?";

    con.query(requete, [pseudo], function (err, result) {
        if (err) throw err;

        if (result.length === 0) {
            return res.render('admin', { message: "Identifiant introuvable." });
        }

        let admin = result[0];

        bcrypt.compare(motdepasse, admin.password, (err, isMatch) => {
            if (err) throw err;

            if (isMatch) {
                req.session.admin = admin;
                return res.redirect('/produit/produits');
            } else {
                return res.render('admin', { message: "Mot de passe incorrect." });
            }
        });
    });
});


router.get('/admin_produits', (req, res) => {
    const sql = "SELECT * FROM produit";
    con.query(sql, (err, result) => {
        if (err) throw err;
        res.render('admins/produits_admin', { produits: result });
    });
});


module.exports = router;
