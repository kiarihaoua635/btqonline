const bcrypt = require('bcrypt');
const motDePasse = 'haoua'; //mot de passe a crypter

const sel = 10;

bcrypt.hash(motDePasse, sel, (err, hash) => {
    if (err) throw err;
    console.log("Mot de passe crypté:",hash);
});