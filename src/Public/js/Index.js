$('#formLogin').on('submit', (e) => {
    e.preventDefault();
    $('#status').html('');
    $.ajax({
        url: '/login',
        method: 'POST',
        timeout: 10000,
        data: {
            usuario: $('#txt_usuario').val(),
            password: $('#txt_password').val()
        },
        success: (status) => {
            console.log(status)
            if (status == false) {
                $('#status').prepend(`<h6 class="text-danger">Usuario y contraseña incorrectos</h6>`);
                $('#txt_usuario').addClass('border-danger');
                $('#txt_password').addClass('border-danger');
            } else if (status == true) {
                this.location.href= '/Main'
            }
        }
    }).fail((Descripcion) => {
        $('#status').prepend(`<h6 class="text-danger">Hubo un problema con la conexion, intenta de nuevo</h6>`);
    });
});