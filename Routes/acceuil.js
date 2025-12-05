const express=require('express')
const router=express.Router();
const con=require('./../connexion')
const bcrypt = require('bcrypt');


router.get('/',(req, res)=>{
    res.render('acceuil');
})

router.get('/app/logout', (req, res)=>{
    res.render('acceuil');
})

module.exports=router;