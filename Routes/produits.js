const express=require('express')
const router=express.Router();
const con=require('./../connexion')
const bcrypt = require('bcrypt');
const multer = require('multer');


router.get('/produits', (req, res) => {
    if (!req.session.admin) {
        return res.redirect('/admin/admin_form');
    }

    let requete = "select * from produit";
    con.query(requete, function(err, result){
        if (err) throw err;
        res.render("produits/produits", {result, admin: req.session.admin});
    });

    
});


router.get('/add',(req, res)=>{
    res.render('produits/add_produit');
})

// --- CONFIGURATION UPLOAD IMAGE ---
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/images/image/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });


// --- CONNEXION BD POUR AJOUT PRODUIT ---
router.post('/produits/ajouter', upload.single('image'), (req, res) => {
    const { nom, prix, description } = req.body;
    const image = req.file.filename;

    const imageURL = '/images/image/' + image; 
    const sql = "INSERT INTO produit (nom, prix, description, imageURL) VALUES (?, ?, ?, ?)";
    con.query(sql, [nom, prix, description, imageURL], (err) => {
        if (err) throw err;
        res.redirect('/produit/produits');
    });
});





router.get('/modifier/:id', (req, res) => {
    const sql = "SELECT * FROM produit WHERE id = ?";
    con.query(sql, [req.params.id], (err, result) => {
        if (err) throw err;
        res.render('produits/edit_produit', { produit: result[0] });
    });
});

router.post('/edit/:id', upload.single('image'), (req, res) => {
    const { nom, prix, description } = req.body;

    let sql;
    let params;

    if (req.file) {
        const newImage = '/images/image/' + req.file.filename;
        sql = "UPDATE produit SET nom=?, prix=?, description=?, imageURL=? WHERE id=?";
        params = [nom, prix, description, newImage, req.params.id];
    } else {
        sql = "UPDATE produit SET nom=?, prix=?, description=? WHERE id=?";
        params = [nom, prix, description, req.params.id];
    }

    con.query(sql, params, (err) => {
        if (err) throw err;
        res.redirect('/admin/admin_produits');
    });
});


router.get('/supprimer/:id', (req, res) => {
    const sql = "DELETE FROM produit WHERE id=?";
    con.query(sql, [req.params.id], (err) => {
        if (err) throw err;
        res.redirect('/produit/admin/produits');
    });
});


router.get('/commande/:id', (req, res) => {
    const id = req.params.id;

    const sql = "SELECT * FROM produit WHERE id = ?";
    con.query(sql, [id], (err, result) => {
        if (err) throw err;

        if (result.length === 0) {
            return res.send("Produit introuvable.");
        }

        const p = result[0];

        // Message WhatsApp
        const message = encodeURIComponent(
            `Bonjour, je souhaite commander le produit suivant :\n\n` +
            `📌 Nom : ${p.nom}\n` +
            `💰 Prix : ${p.prix} F CFA\n\n` +
            `Je suis intéressé(e).`
        );

        // Ton numéro WhatsApp
        const phone = "22790985974";

        const waLink = `https://wa.me/${phone}?text=${message}`;

        res.redirect(waLink);
    });
});


// --- Déconnexion admin ---
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/admins/admin_form');
});




module.exports=router;