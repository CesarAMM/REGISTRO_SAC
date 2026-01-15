const correo = require('../config/emall')
const express = require('express');
const router = express.Router();
const sql = require('mssql');
const dbConnection = require('../config/conexion');

router.get('/Registro', (req, res) => {
    if(req.session.user){
        res.render('Registro.html', {
            title: 'Registro',
            user: req.session.user,
            Page: 'Registro de Casos',
            leyenda: "Crear un nuevo caso.",
            icon_page: "edit"
        });
    }else{
        res.redirect('/')
    }
});

router.get('/StartPage', async (req, res)=>{
    if(req.session.user){
        let pool = await new sql.ConnectionPool(dbConnection).connect();
        let casogeneral = await pool.request().execute('SP_SEL_Inicio_Registro_Caso');
        let origen = await pool.request().execute('SP_SEL_Inicio_Origen');
        let tipificacion = await pool.request().execute('SP_SEL_Inicio_Tipificacion');
        let tienda = await pool.request().execute('SP_SEL_Inicio_Tienda')
        pool.close();
        res.json({General: casogeneral.recordset, Origen: origen.recordset, Tipificacion: tipificacion.recordset, Tienda: tienda.recordset})
    }else{
        res.redirect('/')
    }
});

router.post('/get_Caso_Especifico', async (req, res)=>{
    if(req.session.user){
        var{Id} = req.body
    let pool = await new sql.ConnectionPool(dbConnection).connect()
    let especifico = await pool.request()
        .input('id', sql.Int, Id)
        .execute('SP_SEL_Inicio_Caso_Especifico');
    pool.close();
    res.json(especifico.recordset)
    }else{
        res.redirect('/')
    }
});

router.get('/PruebaCorreo', async (req,res)=>{
    console.log('Envio de Correo')
    const msj_correo = correo('Este es un mensaje de preba para la validacion de envios de correos desde SAC Unisuper', 'Envio de Caso de prueba')
    res.json({msj_1:'Correo de Prueba', msj: msj_correo})
})

router.post('/GrabarCaso', async (req, res)=>{
    if(req.session.user){
        var{
        Nombre, Telefono, Correo,DPI, Direccion, Factura,
        DateCompra, Tienda, Tipo, CasoGeneral, CasoEspecifico,
        Origen, Tipificacion, Comentario,
    } =req.body;
    let pool = await new sql.ConnectionPool(dbConnection).connect();
    let data = await pool.request()
        .input('nombre', sql.NVarChar , Nombre )
        .input('telefono', sql.NVarChar , Telefono)
        .input('correo', sql.NVarChar , Correo)
        .input('dpi', sql.NVarChar , DPI)
        .input('direccion', sql.Text , Direccion)
        .input('factura', sql.Int , Factura)
        .input('fecha_Compra', sql.NVarChar , DateCompra)
        .input('tienda', sql.Int , Tienda)
        .input('tipo', sql.Int, Tipo)
        .input('casogeneral', sql.Int , CasoGeneral)
        .input('casoespecifico', sql.Int , CasoEspecifico)
        .input('origen', sql.Int , Origen)
        .input('tipificacion', sql.Int , Tipificacion)
        .input('comentario', sql.Text , Comentario)
        .input('usuario', sql.NVarChar , req.session.user)
        .execute('SP_INS_Nuevo_Caso');
    pool.close();
    bodyHTML = `
        Caso SAC #${data.recordset[0].Id}
        
            Nombre: ${Nombre}
            Telefono: ${Telefono}
            Tienda: ${data.recordset[0].Tienda}
            Tipo: ${data.recordset[0].Tipo}
            Fecha: ${VerFechaReal(data.recordset[0].Fecha_Hora)}
            Caso General: ${data.recordset[0].General}
            Caso Especifico: ${data.recordset[0].Especifico}

        
        Comentario:
        ${Comentario}


        Puedes consultar el caso en: http://108.161.133.160:8001
    `
    correo(bodyHTML, `Nuevo Caso: # ${data.recordset[0].Id} Especifico: ${data.recordset[0].Especifico}`)
    res.json(data.recordset)
    }else{
        res.redirect('/')
    }
})

function VerFechaReal(fecha_Hora) {
    var tempFecha = new Date(fecha_Hora);
    tempFecha = tempFecha.setSeconds(21600)
    tempFecha = new Date(tempFecha);
    var dia, mes, año, minute;
    dia = tempFecha.getDate();
    mes = tempFecha.getMonth() + 1;
    año = tempFecha.getFullYear();
    minute = tempFecha.getMinutes();
    if (dia < 10) {
        dia = '0' + dia;
    }
    if (mes < 10) {
        mes = '0' + mes;
    }
    if (minute < 10) {
        minute = '0' + minute
    }
    return dia + '-' + mes + '-' + año + ' ' + tempFecha.getHours() + ':' + minute;
}


module.exports = router;