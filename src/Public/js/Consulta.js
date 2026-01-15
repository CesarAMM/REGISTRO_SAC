$(document).ready(() => {
  $.ajax({ url: 'get_inicio_consulta', timeout: 15000, method: 'get',
    success: (data)=>{
      let html_caso_general = '<option value="0">Caso General</option>',
          html_tienda = '<option value="0">-Seleccione tienda-</option>',
          html_origen = '<option value="0">-Seleccione origen-</option>',
          html_tipificacion = '<option value="0">Tipificacion</option>',
          html_caso_especifico = "<option value='0'>Caso Especifico</option>",
          html_tipo = "<option>--Tipo Tienda--</option>"

      $(data.result[0]).each((i,e)=>{ html_tipo += `<option value="${e.ut_codigo_tienda}">${e.ut_tipo}</option>`});
      $(data.result[1]).each((i,e)=>{ html_tienda += `<option value="${e.tu_codigo_tienda}">${e.tu_tienda}</option>`});
      $(data.result[2]).each((i,e)=>{ html_caso_general += `<option value="${e.cg_codigo_general}">${e.cg_general}</option>`});
      $(data.result[3]).each((i,e)=>{ html_caso_especifico += `<option value="${e.ge_codigo_especifico}_${e.ge_codigo_general}">${e.ge_especifico}</option>` });
      $(data.result[4]).each((i,e)=>{ html_tipificacion += `<option value="${e.up_codigo_tipificacion}">${e.up_tipificacion}</option>` });
      $(data.result[5]).each((i,e)=>{ html_origen += `<option value="${e.uo_codigo_origen}">${e.uo_origen}</option>` });
      
      $('#data_Tienda').html(html_tienda)
      $('#data_Origen').html(html_origen)
      $('#data_Tipo').html(html_tipo)
      $('#data_General').html(html_caso_general)
      $('#data_especifico').html(html_caso_especifico)
    }
  });
})

$('#data_General').on('change', () => {
  $('#data_especifico > option').each((i, e) => {
    if($(e).val().split('_')[1] ==$('#data_General').val()){$(e).show()}else{$(e).hide()}
  })
})

$('#BnBuscar').on('click', async ()=>{
  let tipo_busqueda = 0;
  //! Validacion con el estatus
  $('#statusAbierto').val(!$('#statusAbierto')[0].checked ? 0:1)
  $('#statusCerrado').val(!$('#statusCerrado')[0].checked ? 0:2)
  
  //! Validacion para saber el estado de la tienda
  $('#chek_ecommerce').val(!$('#chek_ecommerce')[0].checked ? 0:2)
  $('#chek_tienda').val(!$('#chek_tienda')[0].checked ? 0:1)

  if($('#chek_ecommerce').val() == 0 && $('#chek_tienda').val() == 0){
    if($('#statusAbierto').val() != 0 || $('#statusCerrado').val() != 0){ tipo_busqueda = 2 } 
  }else if($('#statusAbierto').val() == 0 && $('#statusCerrado').val() == 0){
    if($('#chek_ecommerce').val() != 0 || $('#chek_tienda').val() != 0){ tipo_busqueda = 1 }
  }else if($('#chek_ecommerce').val() != 0 || $('#chek_tienda').val() != 0){
    if($('#statusAbierto').val() != 0 || $('#statusCerrado').val() != 0){ tipo_busqueda = 3 }
  }
 
  $('#BnBuscar').prop('disabled', true)
  Mensaje('Buscado', 'Buscando Casos', 'text-white bg-success');
  //! Metodo de Busqueda de Datos
  await $.ajax({ url: 'Buscar_datos', timeout: 150000, method: 'post',
    data: {
      NumeroCaso: $('#InputNoCaso').val(),
      Fecha_Inicio: $('#InputFechaInicial').val(),
      Fecha_Final: $('#InputFechaFinal').val(),
      Estado_1: $('#statusAbierto').val(),
      Estado_2: $('#statusCerrado').val(),
      Check_Ecommerce: $('#chek_ecommerce').val(),
      Check_Tienda: $('#chek_tienda').val(),
      NombreCliente: $('#txtNameClient').val(),
      TelefonoCliente: $('#txtTelephoClient').val(),
      TipoBusqueda: tipo_busqueda,
      Correo: $('#txtCorreo').val()
    },
    success: (datos) => {
      let htmlTable = "", contador =0;
      $(datos).each((i, e)=>{
        contador++;
        htmlTable += `
          <tr id="${e.Id}" onclick="VerDetalleCaso(this.id)">
            <th scope="row" class="NumeroCaso">${e.Id}</th>
            <td class="Fecha">${VerFechaReal(e.Fecha_Hora)}</td>
            <td class="Telefono">${e.Telefono}</td>
            <td class="Nombre">${e.Nombre}</th>
            <td class="correo" style="display: none;">${e.Correo}</td>
            <td class="dpi" style="display: none;">${e.DPI}</td>
            <td class="direccion" style="display: none;">${e.Direccion}</td>
            <td class="factura" style="display: none;">${e.Factira}</td>
            <td class="fechacompra" style="display: none;">${e.Fecha_Compra}</td>
            <td class="Tienda">${e.Tienda}</td>
            <td class="Tipo">${e.Tipo}</td>
            <td class="Especifico">${e.Especifico}</td>
            <td class="General" style="display: none;">${e.General}</td>
            <td class="Tipificacion" style="display: none;">${e.Tipificacion}</td>
            <td class="Agente" style="display: none;">${e.Agente}</td>
            <td class="Oriegen" style="display: none;">${e.Origen}</td>
            <td class="Estado">${e.Estado}</td>
            <td class="Comentario" style="display: none;">${e.Queja}</td>
            <td class="ut_codigo_ttienda" style="display: none;">${e.ut_codigo_ttienda}</td>
            <td class="tu_codigo_tienda" style="display: none;">${e.tu_codigo_tienda}</td>
            <td class="ut_codigo_tipificacion" style="display: none;">${e.ut_codigo_tipificacion}</td>
            <td class="ori_codigo_origen" style="display: none;">${e.ori_codigo_origen}</td>
            <td class="cg_codigo_general" style="display: none;">${e.cg_codigo_general}</td>
            <td class="ce_codigo_especifico" style="display: none;">${e.ce_codigo_especifico}</td>
          </tr>`;
      })
      $('#BnBuscar').prop('disabled', false)
      Mensaje('Resultados','Se han encontrado '+ contador, 'bg-success text-white');
      $('#TB_Caso').html(htmlTable)
      $('#TotalCasos').html(`${contador}`);
    }
  })
  $('#BnBuscar').prop('disabled', false)
})

function VerDetalleCaso(id) {
  $('#AddComent').val('')
  $('#TB_Comentarios').html('')
  if($('#'+id).find('.Estado').html() == 'Abierto'){
    $('#btnCerrarCaso').css('display', 'block')
    $('#btnReaperturarCaso').css('display','none')
  }else if ($('#'+id).find('.Estado').html() == 'Cerrado'){
    $('#btnReaperturarCaso').css('display','block')
    $('#btnCerrarCaso').css('display', 'none')
  }
  $.ajax({ url: 'infoCaso', timeout: 150000, method: 'post', data: { Id: id },
    success: (data) => {
      $(data).each((i, e)=>{
        $('#TB_Comentarios').append(`<tr> <td>${e.Seguimiento}</td> <td>${e.Usuario}</td> <td>${VerFechaReal(e.Fecha_Hora)}</td> </tr>`)
      });
    }
  })
  $('#btnComentar').val(id)
  $('#btnCerrarCaso').val(id)
  $('#data_Tipo').val(`${$('#'+id).find('.ut_codigo_ttienda').html()}`)
  $('#data_General').val(`${$('#'+id).find('.cg_codigo_general').html()}`)
  $('#data_especifico').val(`${$('#'+id).find('.ce_codigo_especifico').html()}_${$('#'+id).find('.cg_codigo_general').html()}`)
  $('#data_Tienda').val(`${$('#'+id).find('.tu_codigo_tienda').html()}`)
  $('#data_Origen').val(`${$('#'+id).find('.ori_codigo_origen').html()}`)
  $('#data_Nombre').val(`${$('#'+id).find('.Nombre').html().trim()}`)
  $('#data_Telefono').val(`${$('#'+id).find('.Telefono').html().trim()}`)
  $('#data_Correo').val(`${$('#'+id).find('.correo').html().trim()}`)
  $('#data_DPI').val(`${$('#'+id).find('.dpi').html().trim()}`)
  $('#data_Agente').val(`${$('#'+id).find('.Agente').html().trim()}`)
  $('#data_Qeja').val(`${$('#'+id).find('.Comentario').html().trim()}`)
  $('#title').html(`
  <small class="fw-bold fs-6">Detalle del Caso:</small>
      <span class="border border-dark border-3 rounded-3">
          <small class="p-2 fw-bold" id="NumeroDeCaso">${id}</small>
  </span>
  <div class="mx-auto p-1" style="width: 200px;"></div>
  <small class="fw-bold  fs-6">Fecha:</small> 
      <span class="border border-dark border-3 rounded-3">
          <small class="p-2 fw-bold">${$('#'+id).find('.Fecha').html()}</small>
      </span>
      `)
  $('#CasoModal').modal('show')
}

$('#btnReaperturarCaso, #btnCerrarCaso').on('click', (element) => {
  $('#CasoModal').modal('hide')
  if ($(element.target).html() == 'Reaperturar Caso'){
    $('#modal_confirmacion_title').html('Reaperturar el Caso')
    $('#confirmacion_body').html('¿Estás seguro de reaperturar el caso?')
    $('#btn_modal_confirmacion').html('Reaperturar Caso').val(1)
  }else if ($(element.target).html() == 'Cerrar Caso'){
    $('#modal_confirmacion_title').html('Cerrar el Caso')
    $('#confirmacion_body').html('¿Estás seguro de cerrar el caso?')
    $('#btn_modal_confirmacion').html('Cerrar Caso').val(2)
  }
  $('#modal_confirmacion').modal('show')
})

$('#btn_modal_cancelacion, #btn_close_modal').on('click', () => {
  $('#modal_confirmacion').modal('hide')
  $('#CasoModal').modal('show')
})

$('#btn_modal_confirmacion').on('click', (element) => {
  if($('#inp_comentario_confirmacion').val() != ''){
    $.ajax({
      url: '/ReaperturarCerrarCaso',
      timeout: 150000,
      method: 'post',
      data: {
        caso: $('#NumeroDeCaso').html(),
        tipo: $(element.target).val(),
        comentario: $('#inp_comentario_confirmacion').val()
      },
      success: (data) => {
        let lsit_comentarios = ''
        $('#inp_comentario_confirmacion').val('')
        $(data.comentario).each((i, e) => {
          lsit_comentarios += `
            <tr>
              <td>${e.Seguimiento}</td>
              <td>${e.Usuario}</td>
              <td>${VerFechaReal(e.Fecha_Hora)}</td>
            </tr>`
        })
        
        if(data.estado == 1){
          $('#btnCerrarCaso').css('display', 'block');
          $('#btnReaperturarCaso').css('display','none')
        }else{
          $('#btnCerrarCaso').css('display', 'none');
          $('#btnReaperturarCaso').css('display','block')
        }
        $('#TB_Comentarios').html(lsit_comentarios)
        $('#modal_confirmacion').modal('hide')
        $('#CasoModal').modal('show')
      }
    })
  }else{
    alert('Debes de colocar un comentario.')
  }
})

$('#btnComentar').on('click', ()=>{
  $('#TB_Comentarios').html('')
  $.ajax({
      url: '/AddCommit',
      timeout: 150000,
      method: 'post',
      data: {
          Id: $('#btnComentar').val(),
          Comentario: $('#AddComent').val()
      },
      success: (data) => {
        $(data).each((i, e)=>{
          $('#AddComent').val('')
          $('#TB_Comentarios').append(`
            <tr>
              <td>${e.Seguimiento}</td>
              <td>${e.Usuario}</td>
              <td>${VerFechaReal(e.Fecha_Hora)}</td>
            </tr>
          `)
        });
      }
  });

});


$('#btnDesacargar').on('click', ()=> {
    let tabla = document.getElementById('Tabla_datos');
    let Data = ConvertTableToXLSX(tabla, 'Reporte', 'Reporte', 'Reporte');
    DescargarXLSX('Reporte', Data);
});

$('#btn_modificar').on('click', () => {
  $('#btn_modificar').addClass('invisible')
  $('#btnReaperturarCaso').addClass('invisible')
  $('#btnCerrarCaso').addClass('invisible')
  $('#btn_mod_cancelar').removeClass('invisible')
  $('#btn_mod_guardar').removeClass('invisible')
  $('#data_Nombre').prop('disabled', false)
  $('#data_Telefono').prop('disabled', false)
  $('#data_Correo').prop('disabled', false)
  $('#data_DPI').prop('disabled', false)
  $('#data_Tipo').prop('disabled', false)
  $('#data_Tienda').prop('disabled', false)
  $('#data_General').prop('disabled', false)
  $('#data_especifico').prop('disabled', false)
  $('#data_Origen').prop('disabled', false)
  $('#data_Qeja').prop('disabled', false)
})

$('#btn_mod_cancelar, #btn_cancelar, #btn_close').on('click', () => {
  const id = $('#NumeroDeCaso').html()
  $('#btn_modificar').removeClass('invisible')
  $('#btnReaperturarCaso').removeClass('invisible')
  $('#btnCerrarCaso').removeClass('invisible')
  $('#btn_mod_cancelar').addClass('invisible')
  $('#btn_mod_guardar').addClass('invisible')
  $('#data_Nombre').prop('disabled', true)
  $('#data_Telefono').prop('disabled', true)
  $('#data_Correo').prop('disabled', true)
  $('#data_DPI').prop('disabled', true)
  $('#data_Tipo').prop('disabled', true)
  $('#data_Tienda').prop('disabled', true)
  $('#data_General').prop('disabled', true)
  $('#data_especifico').prop('disabled', true)
  $('#data_Origen').prop('disabled', true)
  $('#data_Qeja').prop('disabled', true)
  $('#data_Tipo').val(`${$('#'+id).find('.ut_codigo_ttienda').html()}`)
  $('#data_General').val(`${$('#'+id).find('.cg_codigo_general').html()}`)
  $('#data_especifico').val(`${$('#'+id).find('.ce_codigo_especifico').html()}_${$('#'+id).find('.cg_codigo_general').html()}`)
  $('#data_Tienda').val(`${$('#'+id).find('.tu_codigo_tienda').html()}`)
  $('#data_Origen').val(`${$('#'+id).find('.ori_codigo_origen').html()}`)
  $('#data_Nombre').val(`${$('#'+id).find('.Nombre').html()}`)
  $('#data_Telefono').val(`${$('#'+id).find('.Telefono').html()}`)
  $('#data_Correo').val(`${$('#'+id).find('.correo').html()}`)
  $('#data_DPI').val(`${$('#'+id).find('.dpi').html()}`)
  $('#data_Qeja').val(`${$('#'+id).find('.Comentario').html()}`)
})

$('#btn_mod_guardar').on('click', async () => {
  $('#btn_modificar').removeClass('invisible')
  $('#btnReaperturarCaso').removeClass('invisible')
  $('#btnCerrarCaso').removeClass('invisible')
  $('#btn_mod_cancelar').addClass('invisible')
  $('#btn_mod_guardar').addClass('invisible')
  $('#data_Nombre').prop('disabled', true)
  $('#data_Telefono').prop('disabled', true)
  $('#data_Correo').prop('disabled', true)
  $('#data_DPI').prop('disabled', true)
  $('#data_Tipo').prop('disabled', true)
  $('#data_Tienda').prop('disabled', true)
  $('#data_General').prop('disabled', true)
  $('#data_especifico').prop('disabled', true)
  $('#data_Origen').prop('disabled', true)
  $('#data_Qeja').prop('disabled', true)

  await $.ajax({ url: '/actualizar_caso', timeout: 150000, method: 'post',
      data: {
        codigo_caso:    $('#NumeroDeCaso').html(),
        cli_nombre:     $('#data_Nombre').val(),
        cli_telefono:   $('#data_Telefono').val(),
        cli_correo:     $('#data_Correo').val(),
        cli_dpi:        $('#data_DPI').val(),
        cso_ttienda:    $('#data_Tipo').val(),
        cso_tienda:     $('#data_Tienda').val(),
        cso_general:    $('#data_General').val(),
        cso_especifico: $('#data_especifico').val().split('_')[0],
        cso_origen:     $('#data_Origen').val(),
        cso_queja:      $('#data_Qeja').val()
      },
      success: (resul) => {
        console.log(resul)
        if(Number(resul.err) != 0){ return 0}
        let html_contenido =""
        $(resul.result).each((i, e)=>{html_contenido += `<tr> <td>${e.Seguimiento}</td> <td>${e.Usuario}</td> <td>${VerFechaReal(e.Fecha_Hora)}</td> </tr>`});
        $('#TB_Comentarios').html(html_contenido)
      }
  })
})