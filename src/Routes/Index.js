const express = require('express');
const router = express.Router();
const sql = require('mssql');
const connect = require('tedious').Connection
const dbConnection = require('../config/conexion');

router.get('/', (req, res) => {
    req.session.user = null
    req.session.rol = null
    res.render('Index.html', {
        title: 'Cre-C Unisuper',
        idPaginaActual: 'Index'
    });
});



router.post('/login', async (req, res) => {
    let {usuario, password} = req.body;
    //query a la base de datos
    try {
        let pool = await new sql.ConnectionPool(dbConnection).connect();
        let resultados = await  pool.request()
            .input('Usuario', sql.NVarChar(30), usuario)
            .input('password', sql.NVarChar(30), password)
            .execute('SP_SEL_Loing_User');
        pool.close();
        if (resultados.rowsAffected[0] > 0) {
            if(resultados.recordset[0].estado == 1){
                req.session.user = resultados.recordset[0].Usuario
                req.session.rol = resultados.recordset[0].rol
                req.session.name = resultados.recordset[0].Nombre +' ' +resultados.recordset[0].Apellido
                res.send(true);
            }else{
                res.send(false)
            }
        } else {
            res.send(false);
        }
    } catch (error) {
        console.log(error)
    }
});


router.post('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});


module.exports = router;