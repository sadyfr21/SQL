const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const db = mysql.createConnection({
    host: 'mysql-d89c279-sady-dda5.k.aivencloud.com',
    user: 'avnadmin',
    password: 'AVNS_m3r4EOdXR3rFjloIA6C',
    database: 'seguridad_sql',
    port: 21254
});

app.get('/login-vulnerable', (req, res) => {
    const { usuario, password } = req.query;
    
const query = `
SELECT * FROM usuarios
            WHERE usuario = '${usuario}'
            AND password = '${password}'
            `;


db.query(query,[usuario, password] ,(err, results) => {
        if (err) res.json ({ err: err});

        if (results.length > 0) {
            res.json({ message: "Usuario autenticado(vuelnerable a SQL Injection)" });
        } else { 
            res.json({ message: "Credenciales inválidas" });    
        }
    });
          
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
})