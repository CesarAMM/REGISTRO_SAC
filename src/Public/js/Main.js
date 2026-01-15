$(document).ready(()=>{
    $.ajax({
        url: 'Start_Page_Main',
        timeout: 150000,
        method: 'get',
        success: (data) => {
            $('#Total_Casos').html(`${data.dato1}`)
            $('#Total_Casos_Abiertos').html(`${data.dato2}`)
            $('#Total_Casos_Mes_Abiertos').html(`${data.dato3}`)
            $('#Total_Casos_Mes_Cerrados').html(`${data.dato4}`)
        }
    });
})