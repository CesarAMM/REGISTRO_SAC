const express = require('express');
const router = express.Router();
const sql = require('mssql');
const dbConnection = require('../config/conexion');
const coreo = require('../config/emall');
const db = require('../db/database.js')


router.get('/Consulta', (req, res) => {
  if(!req.session.user){res.redirect('/'); return null}
  res.render('Consulta.html', {
    title: 'Consultas',
    idPaginaActual: 'Consulta de Casos',
    user: req.session.user,
    rol: req.session.rol,
    icon_page: "database",
    leyenda: "Consulta tus Casos."
  });
});

router.get('/get_inicio_consulta', async (req, res) => {
    if(!req.session.user){ res.redirect('/'); return null; }
    const pool = await new sql.ConnectionPool(dbConnection).connect();
    const data = await pool.request()
      .input('i_operacion', sql.VarChar, 'Q')
      .execute('sp_mantenimiento_caso')
    await pool.close();
    res.json({result: data.recordsets})
})

router.get('/Inicio_Page', async (req, res) =>{
    if(req.session.user){
        let pool = await new sql.ConnectionPool(dbConnection).connect();
        let data = await pool.request()
            .execute('SP_SEL_Init_Page_Consulta');
        pool.close();
        res.json({ Tienda: data.recordsets[0], General: data.recordsets[1]
    });
    }else{
        res.redirect('/')
    }

});

router.post('/Sel_Caso_especifico', async (req, res)=>{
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

router.post('/Buscar_datos', async (req, res)=>{
  let {NumeroCaso, Fecha_Inicio, Fecha_Final, Estado_1, Estado_2, NombreCliente, 
      TelefonoCliente, Check_Ecommerce, Check_Tienda, TipoBusqueda, Correo} = req.body
  try {
    let pool = await new sql.ConnectionPool(dbConnection).connect();
    let data = await pool.request()
        .input('i_operacion', sql.VarChar(1), 'S')
        .input('i_caso', sql.Int, NumeroCaso == 0 ? null : NumeroCaso)
        .input('i_dateinit', sql.NVarChar(11), Fecha_Inicio == '' ? null : Fecha_Inicio)
        .input('i_dateend', sql.NVarChar(11), Fecha_Final == '' ? null : Fecha_Final)
        .input('i_status1', sql.Int, Estado_1 == 0 ?  null : Estado_1)
        .input('i_status2', sql.Int, Estado_2 == 0 ?  null : Estado_2)
        .input('i_nombre', sql.NVarChar(100), NombreCliente == '' ? null : NombreCliente)
        .input('i_telefono', sql.Int, TelefonoCliente == 0 ? null : TelefonoCliente)
        .input('i_check_ecommerce', sql.Int, Check_Ecommerce == 0 ? null : Check_Ecommerce)
        .input('i_check_tienda', sql.Int, Check_Tienda == 0 ? null : Check_Tienda)
        .input('i_tipo_busqueda', sql.Int, TipoBusqueda)
        .input('i_correo', sql.VarChar, Correo == '' ? null : Correo)
        .execute('sp_mantenimiento_caso');
    await pool.close();
    res.json(data.recordset);  
  } catch (error) {
    console.log(error)
  }
  
})

router.post('/infoCaso', async (req, res)=>{
    let {Id} = req.body
    let pool = await new sql.ConnectionPool(dbConnection).connect();
    let data  = await pool.request()
        .input('id', sql.Int, Id)
        .execute('SP_SEL_Comentarios_Casos')
    pool.close();
    res.json(data.recordset)
})

router.post('/AddCommit', async (req, res)=> {
    if(req.session.user){
        let {Id, Comentario} = req.body
        let pool = await new sql.ConnectionPool(dbConnection).connect();
        let data = await pool.request()
            .input('id', sql.Int, Id)
            .input('comentario', sql.NVarChar, Comentario)
            .input('user', sql.NVarChar, req.session.user)
            .execute('SP_INS_Nuevo_Seguimiento_Caso');
        await pool.close();
        console.log(data)
        let bodyhtml = `
            Seguimiento del Caso: #${Id}

            Registrado por: ${req.session.name}

        
            Comentario: 
                ${Comentario}
        `
        coreo(bodyhtml, 'Seguimiento del Caso: #'+Id)
        res.json(data.recordset);
    }else{
        res.redirect('/')
    }
})

router.post('/ReaperturarCerrarCaso', async (req, res) =>{
    let {caso, tipo, comentario} = req.body
    if(req.session.user){
        let pool = await new sql.ConnectionPool(dbConnection).connect();
        let data = await pool.request()
            .input('i_caso', sql.Int, caso)
            .input('i_tipo', sql.Int, tipo)
            .input('i_comentario', sql.NVarChar, comentario)
            .input('i_user', sql.NVarChar, req.session.user)
            .execute('sp_actualiza_caso')
        pool.close()
        res.json({estado:data.recordsets[0][0].estado, comentario: data.recordsets[1]})
    }else{
        res.redirect('/')
    }
})

router.post('/CerarCaso', async (req, res)=> {
    if(req.session.user){
        let {Id, Comentario} = req.body
    let pool = await new sql.ConnectionPool(dbConnection).connect();
    let data = await pool.request()
        .input('id', sql.Int, Id)
        .input('user', sql.NVarChar, req.session.user)
        .input('comentario', sql.NVarChar, Comentario)
        .execute('SP_UPD_Cerrar_Caso');
    await pool.close();

    let bodyhtml = `
        Caso cerrado: #${Id}

        Cerrado por: ${req.session.name}
        
        
        Comentario del cierre: 
            ${Comentario}
    `
    coreo(bodyhtml, 'Cierre del caso: #'+Id)
    res.json(data.recordset)
    }else{
        res.redirect('/')
    }
});

router.post('/ReaperturarCaso', async (req, res)=> {
    if(req.session.user){
        let {Id, Comentario} = req.body
    let pool = await new sql.ConnectionPool(dbConnection).connect();
    let data = await pool.request()
        .input('id', sql.Int, Id)
        .input('user', sql.NVarChar, req.session.user)
        .input('comentario', sql.NVarChar, Comentario)
        .execute('SP_UPD_ReaperturarCaso');
    await pool.close();

    let bodyhtml = `
        Reapertura del Caso: #${Id}

        Cerrado por: ${req.session.name}
        
        
        Comentario de la re-apertura del caso: 
            ${Comentario}
    `
    coreo(bodyhtml, 'Reapertura del Caso: #'+Id)
    res.json(data.recordset)
    }else{res.redirect('/')}
});

router.post('/actualizar_caso', async (req, res) => {
	if(!req.session.user){res.redirect('/'); return null}
	const {codigo_caso, cli_nombre, cli_telefono, cli_correo, cli_dpi, cso_ttienda, cso_tienda, cso_general, cso_especifico, cso_origen, cso_queja} = req.body
	try {
		const pool = await new sql.ConnectionPool(dbConnection).connect()
		const data = await pool.request()
			.input('i_operacion', sql.VarChar, 'U')
			.input('i_caso', sql.Int, codigo_caso)
			.input('i_nombre_cliente', sql.VarChar, cli_nombre)
			.input('i_telefono', sql.Int, cli_telefono)
			.input('i_correo', sql.VarChar, cli_correo)
			.input('i_dpi', sql.VarChar, cli_dpi)
			.input('i_tipo_tienda', sql.Int, cso_ttienda)
			.input('i_tienda', sql.Int, cso_tienda)
			.input('i_general', sql.Int, cso_general)
			.input('i_especifico', sql.Int, cso_especifico)
			.input('i_origen', sql.Int, cso_origen)
			.input('i_comentario', sql.VarChar, cso_queja)
			.input('i_usuario', sql.VarChar, req.session.user)
			.input('i_rol', sql.Int, req.session.rol)
			.execute('sp_mantenimiento_caso')
		await pool.close()
		await res.json({err:data.returnValue, result: data.recordset})
	} catch (error) {
		res.json({err: 404})
	}
})


module.exports = router;