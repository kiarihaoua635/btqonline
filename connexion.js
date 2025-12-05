
const mysql = require('mysql2');

const c = mysql.createConnection
({
    'host': 'localhost',
    'user': 'root',
    'password': '',
    'database': 'btqOnline_bd'
});

c.connect(err=>{
    if(err)
    {
        console.log("Erreur de connexion a la base de donnée");
    }
    else
    {
        console.log("Connexion reussie");
    }
});

module.exports=c;