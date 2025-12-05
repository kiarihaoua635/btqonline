const express=require('express')
const router=express.Router();
const con=require('./../connexion')
const bcrypt = require('bcrypt');


router.get('/client',(req, res)=>{

    let requete = "select * from produit";
    con.query(requete, function(err, result){
        if (err) throw err;
        res.render("produits/produits", {result, admin: req.session.admin});
    });
})

module.exports=router;