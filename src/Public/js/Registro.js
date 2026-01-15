$(document).ready(()=>{
    $.ajax({
        url: 'StartPage',
        timeout: 15000,
        method: 'get',
        success: (data)=>{
            $('#InputOrigen').html('')
            $('#InputTipificacion').html('')
            $('#InputCasoGeneral').html('')
            $('#InputTienda').html('')
            $('#InputCasoEspecifico').append(`<option value="0">Caso Especifico</option>`)
            $('#InputTienda').append(`<option value="0">-Seleccione tienda-</option>`)
            $('#InputOrigen').append(`<option value="0">-Seleccione origen-</option>`)
            $('#InputTipificacion').append(`<option value="0">Tipificacion</option>`)
            $('#InputCasoGeneral').append(`<option value="0">Caso General</option>`)
            $(data.General).each((i,e)=>{
                $('#InputCasoGeneral').append(`<option value="${e.Id}">${e.Caso_Genral}</option>`)
            });
            $(data.Origen).each((i,e)=>{
                $('#InputOrigen').append(`<option value="${e.Id}">${e.Origen}</option>`)
            });
            $(data.Tipificacion).each((i,e)=>{
                $('#InputTipificacion').append(`<option value="${e.Id}">${e.Tipificacion}</option>`)
            });
            $(data.Tienda).each((i,e)=>{
                $('#InputTienda').append(`<option value="${e.Id}">${e.Tienda}</option>`)
            });
        }
    });
});

function CasoEspecifico (){
    $.ajax({ url: '/get_Caso_Especifico', method: 'post', timeout: 15000,
        data:{ Id: $('#InputCasoGeneral').val() },
        success: (data)=>{
            $('#InputCasoEspecifico').html('')
            $(data).each((i,e)=>{
                $('#InputCasoEspecifico').append(`<option value="${e.Id}">${e.Caso_Especifico}</option>`)
            })
        }
    });
}


$('#Grabar_Caso').on('click',async () => {    
    $('#divNotificaciones').html('')
    let id=0;
    if($('#InputNombre').val() && $('#InputTelefono').val() && $('#InputTienda').val() != 0 && $('#InputCasoGeneral').val() != 0
        && $('#InputCasoEspecifico').val() != 0 && $('#InputOrigen').val() != 0 && $('#InputTipificacion').val() != 0 &&$('#InputComentario').val() && $('#inputTipo').val() !=0){
        $.ajax({
            url: "/GrabarCaso",
            method: 'POST',
            timeout: 150000,
            data:{
                Nombre: $('#InputNombre').val(),
                Telefono: $('#InputTelefono').val(),
                Correo: $('#InputCorreo').val(),
                DPI: $('#InputDpi').val(),
                Direccion: $('#InputDirrecion').val(),
                Factura: $('#InputFactura').val(),
                DateCompra: $('#InputFecha').val(),
                Tienda: $('#InputTienda').val(),
                Tipo: $('#inputTipo').val(),
                CasoGeneral: $('#InputCasoGeneral').val(),
                CasoEspecifico: $('#InputCasoEspecifico').val(),
                Origen: $('#InputOrigen').val(),
                Tipificacion: $('#InputTipificacion').val(),
                Comentario: $('#InputComentario').val(),
            },
            success:(data)=>{
                id = data[0].Id
                Mensaje('Se creo un nuevo caso.', `Caso #${id}`, 'bg-success text-white');
            }
        }).fail((description)=>{
            Mensaje('Error en la conexion.', `Problemas en la conexion a la base de datos`, 'bg-danger text-white');
        }).done(()=>{
            Mensaje('Se creo un nuevo caso.', `Caso #${id}`, 'bg-success text-white');
            $('#InputNombre').val('')
            $('#InputTelefono').val('')
            $('#InputCorreo').val('')
            $('#InputDpi').val('')
            $('#InputDirrecion').val('')
            $('#InputFactura').val('')
            $('#InputFecha').val('')
            $('#InputTienda').val(0)
            $('#InputCasoGeneral').val(0)
            $('#InputCasoEspecifico').html('')
            $('#InputCasoEspecifico').append(`<option value="0">Caso Especifico</option>`)
            $('#InputOrigen').val(0)
            $('#InputTipificacion').val(0)
            $('#InputComentario').val('')
        });
    }else{
        Mensaje('Error.', `Recuerda llenar todos los campos`, 'bg-danger text-white');
    }
});
