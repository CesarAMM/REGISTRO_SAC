const express = require('express');
const router = express.Router();
const sql = require('mssql');
const dbConnection = require('../config/conexion');

router.get('/Main', (req, res) => {
    if(req.session.user){
        res.render('Main.html', {
            title: 'Cre-C Unisuper',
            idPaginaActual: 'Main',
            user: req.session.name
        });
    }else{
        res.redirect('/')
    }
});

router.get('/Start_Page_Main', async (req, res) => {
    let pool = await new sql.ConnectionPool(dbConnection).connect();
    let datos = await pool.request()
        .execute('SP_SEL_Inicio_Page_Main');
    await pool.close();
    res.json({
        dato1: datos.recordsets[0][0].Cantidad,
        dato2: datos.recordsets[1][0].Cantidad,
        dato3: datos.recordsets[2][0].Cantidad,
        dato4: datos.recordsets[3][0].Cantidad
    })})

module.exports = router;