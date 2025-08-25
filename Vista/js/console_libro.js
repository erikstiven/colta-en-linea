clearInterval(iniciar_chat);
clearInterval(iniciar_mensajes);
function traer_datos_editar(){
    $.ajax({
        url:'../controlador/libro/controlador_traer_datos.php',
        type:'POST',
        data:{
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);

        if (data.length > 0) {
            $('#text_descripcion').summernote("code", data[0][3]);
            $("#txt_titulo").val(data[0][2]);
            $("#txt_ruta").val(data[0][1]);
            $("#txt_id").val(data[0][0]);
        }
        else{
            var cadena = "<option value='0'>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_tipodocumento").html(cadena);
        }
    })
}
function actualizar_datos_libro() {
    let text_descripcion = $('#text_descripcion').val();
    let txt_titulo       = $("#txt_titulo").val();
    let txt_ruta         = $("#txt_ruta").val();
    let txt_id           = $("#txt_id").val();
    let txtformato       = $("#txtformato").val();

    if (txtformato.length==0) {
        //return Swal.fire("Mensaje de Advertencia","<b>seleccione una foto</b>","warning");
    }
    let form_data = new FormData();
    form_data.append("txt_archivo", $('#txt_archivo')[0].files[0]);
    form_data.append("txt_id", txt_id);
    form_data.append("txt_ruta", txt_ruta);
    form_data.append("txt_titulo", txt_titulo);
    form_data.append("txtformato", txtformato);
    form_data.append("text_descripcion", text_descripcion);
    form_data.append("validacion", '');
    $("#btn_guardar").attr("disabled", true);
    Swal.fire({
        icon: 'success',
        title: '',
        html: '<b style="color:#9B0000;">archivo procesandose...<br> espere unos momentos hasta finalizar</b>',
        heightAuto:false,
        showCancelButton: false,
        showConfirmButton: false,
        allowOutsideClick: false,
        allowEscapeKey:false,
        allowEnterKey:false,
        focusConfirm:false
    });
    $.ajax({
        url: '../controlador/libro/controlador_actualizar_datos.php',
        type: 'POST',
        contentType: false,
        processData: false,
        data: form_data,
    })
    .done(function (resp) {
        $("#btn_guardar").attr("disabled", false);
        if (resp != 0) {
            if (resp == 1) {
                Swal.fire("Mensaje de Confirmaci\u00F3n", "Datos correctamente actualizados, <b>informaci&oacute;n actualizada</b>", "success")
                .then((value) => {
                    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
                    $("#txtformato").val("");
                    $("#txt_archivo").val("");
                    $(".lb_archivo").html("Seleccionar Imagen");
                    traer_datos_editar();
                });
            }
        } else {
            Swal.fire("Mensaje de Error", "Lo sentimos no se pudo completar el registro", "error");
        }
    })
}
function traer_datos_page(){
    $.ajax({
        url:'controlador/libro/controlador_traer_datos.php',
        type:'POST',
        data:{
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);

        if (data.length > 0) {
            //$('#text_descripcion').summernote("code", data[0][3]);
            $("#lb_title_libro").html(data[0][2]);
            $("#lb_description_libro").html(data[0][3]);
            $("#img_libro").attr("src",'Vista/libro/'+data[0][1] );
        }
        else{
            var cadena = "<option value='0'>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_tipodocumento").html(cadena);
        }
    })
}
function ValidacionInput_reclamo(txt_dni,txt_nombre,txt_apellidopaterno,txt_apellidomaterno,txt_correo,txt_direccion,text_descripcion){
    Boolean($("#"+txt_dni).val().length>0) ? $("#"+txt_dni).removeClass('is-invalid').addClass("is-valid") : $("#"+txt_dni).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+txt_apellidopaterno).val().length>0) ? $("#"+txt_apellidopaterno).removeClass('is-invalid').addClass("is-valid") : $("#"+txt_apellidopaterno).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+txt_apellidomaterno).val().length>0) ? $("#"+txt_apellidomaterno).removeClass('is-invalid').addClass("is-valid") : $("#"+txt_apellidomaterno).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+txt_correo).val().length>0) ? $("#"+txt_correo).removeClass('is-invalid').addClass("is-valid") : $("#"+txt_correo).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+txt_direccion).val().length>0) ? $("#"+txt_direccion).removeClass('is-invalid').addClass("is-valid") : $("#"+txt_direccion).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+text_descripcion).val().length>0) ? $("#"+text_descripcion).removeClass('is-invalid').addClass("is-valid") : $("#"+text_descripcion).removeClass('is-valid').addClass("is-invalid"); 
}
function registrar_reclamo() {
    let tipodoc             = $("#combo_tipodocumento").val();
    let txt_dni             = $("#txt_dni").val();
    let txt_nombre          = $("#txt_nombre").val();
    let txt_apellidopaterno = $("#txt_apellidopaterno").val();
    let txt_apellidomaterno = $("#txt_apellidomaterno").val();
    let txt_correo          = $("#txt_correo").val();
    let txt_telefono        = $("#txt_telefono").val();
    let txt_celular         = $("#txt_celular").val();
    let txt_direccion       = $("#txt_direccion").val();
    let combo_tiporeclamo   = $("#combo_tiporeclamo").val();
    let text_descripcion    = $("#text_descripcion").val();

    let txtformato          = $("#txtformato").val();

    if (txtformato.length==0) {
        //return Swal.fire("Mensaje de Advertencia","<b>seleccione una foto</b>","warning");
    }
      
    if(txt_dni.length==0 || txt_nombre.length==0 || txt_apellidopaterno.length==0 || txt_apellidomaterno.length==0
         || txt_correo.length==0 || txt_direccion.length==0 || text_descripcion.length==0){
        ValidacionInput_reclamo("txt_dni","txt_nombre","txt_apellidopaterno","txt_apellidomaterno","txt_correo","txt_direccion","text_descripcion");
        return Swal.fire("Mensaje de advertencia","Tiene algunos campos vac&iacute;os","warning");
    }
    if (validar_email(txt_correo)) {
        $("#txt_correo").removeClass('is-invalid').addClass("is-valid"); 
    }else{
        $("#txt_correo").removeClass('is-valid').addClass("is-invalid");
        return Swal.fire("Lo sentimos, formato del correo no es valido.","", "error");
    }
    let form_data = new FormData();
    form_data.append("txt_archivo", $('#txt_archivo')[0].files[0]);
    form_data.append("tipodoc", tipodoc);
    form_data.append("txt_dni", txt_dni);
    form_data.append("txt_nombre", txt_nombre);
    form_data.append("txt_apellidopaterno", txt_apellidopaterno);
    form_data.append("txt_apellidomaterno", txt_apellidomaterno);
    form_data.append("txt_correo", txt_correo);
    form_data.append("txt_telefono", txt_telefono);
    form_data.append("txt_celular", txt_celular);
    form_data.append("txt_direccion", txt_direccion);
    form_data.append("combo_tiporeclamo", combo_tiporeclamo);
    form_data.append("text_descripcion", text_descripcion);
    form_data.append("txtformato", txtformato);
    form_data.append("validacion", '');
    $("#btn_guardar").attr("disabled", true);
    Swal.fire({
        icon: 'success',
        title: '',
        html: '<b style="color:#9B0000;">archivo procesandose...<br> espere unos momentos hasta finalizar</b>',
        heightAuto:false,
        showCancelButton: false,
        showConfirmButton: false,
        allowOutsideClick: false,
        allowEscapeKey:false,
        allowEnterKey:false,
        focusConfirm:false
    });
    $.ajax({
        url: 'controlador/libro/controlador_registrar_reclamo.php',
        type: 'POST',
        contentType: false,
        processData: false,
        data: form_data,
    })
    .done(function (resp) {
        $("#btn_guardar").attr("disabled", false);
        if (resp != 0) {
            if (resp == 1) {
                let men = "";
                if (combo_tiporeclamo == 'QUEJA') {
                    men=combo_tiporeclamo+" registrada";
                }else{
                    men=combo_tiporeclamo+" registrado";
                }
                Swal.fire("Mensaje de Confirmaci\u00F3n", "Datos correctamente registrados, <b>"+men+"</b>", "success")
                .then((value) => {
                    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
                    limpiar_registro_libro();
                });
            }
        } else {
            Swal.fire("Mensaje de Error", "Lo sentimos no se pudo completar el registro", "error");
        }
    })
}
function limpiar_archivo() {
    $("#txtformato").val("");
    $("#txt_archivo").val("");
    $(".lb_archivo").html("Seleccionar Imagen");
}
function limpiar_registro_libro(){
    $("#combo_tipodocumento").val("");
    $("#txt_dni").val("");
    $("#txt_nombre").val("");
    $("#txt_apellidopaterno").val("");
    $("#txt_apellidomaterno").val("");
    $("#txt_correo").val("");
    $("#txt_telefono").val("");
    $("#txt_celular").val("");
    $("#txt_direccion").val("");
    $("#combo_tiporeclamo").val("QUEJA").trigger("change");
    $("#text_descripcion").val("");
    $("#txtformato").val("");
    $("#txt_archivo").val("");
    $(".lb_archivo").html("Seleccionar Imagen");
}
var table;
function listar_reclamo(){
    let combo_tiporeclamo = $("#combo_tiporeclamo").val();
    table = $("#tabla_reclamos").DataTable({
        "ordering":false,   
        "pageLength":10,
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/libro/controlador_reclamos_listar.php",
            data:{
                combo_tiporeclamo:combo_tiporeclamo,
                validacion:''
            }
        },
        "columns":[
            {"defaultContent":""},
            {"data":"detli_tipo_reclamo"},
            {"data":"detli_tipo_documento"},
            {"data":"detli_dni"},
            {"data":"ciudadano"},
            {"data":"detli_correo"},
            
            {"data":"detli_fecharegistro"},
            {"data":null,
                render: function (data, type, row ) {
                    return "<button class='editar btn bg-gradient-orange  btn-sm'  type='button' ><b><i class='fas fa-folder-open' style='color:white'></i>&nbsp;</b></button>&nbsp";
                }
            }          
        ],
        "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
            $($(nRow).find("td")[0]).css('text-align', 'center' );
            $($(nRow).find("td")[1]).css('text-align', 'center' );
            $($(nRow).find("td")[1]).css('font-weight', 'bold' );
            $($(nRow).find("td")[2]).css('text-align', 'center' );
            $($(nRow).find("td")[3]).css('text-align', 'center' );
            $($(nRow).find("td")[6]).css('text-align', 'center' );
            $($(nRow).find("td")[7]).css('text-align', 'center' );
            $('td', nRow).css('vertical-align', 'middle' );
        },
        "language":idioma_espanol,
        select: true
    });
    table.on( 'draw.dt', function () {
        var PageInfo = $('#tabla_reclamos').DataTable().page.info();
        table.column(0, { page: 'current' }).nodes().each( function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        } );
    } );
}

$('#tabla_reclamos').on('click','.editar',function(){
    console.log(table);
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
    
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    $("#modal_ver").modal('show');
    $("#txt_tipodocumento").val(data.detli_tipo_documento);
    $("#txt_dni").val(data.detli_dni);
    $("#txt_nombre").val(data.ciudadano);
    $("#txt_correo").val(data.detli_correo);
    $("#txt_telefono").val(data.detli_telefono);
    $("#txt_celular").val(data.detli_celular);
    $("#txt_direccion").val(data.detli_direccion);

    $("#txt_tiporeclamo").val(data.detli_tipo_reclamo);
    $("#text_descripcion_ver").val(data.detli_descripcion);
    if (data.detli_archivo == "") {
        $("#div_archivo").html("<b>No se anexo archivo</b>");
    }else{
        let cadena =  '<object data="libro/'+data.detli_archivo+'"#zoom=100" type="application/pdf" style="width: 100%; height: 50%; min-height: 350px;">';
        $("#div_archivo").html(cadena);
    }
})
function validar_email(email) {
    var regex = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    return regex.test(email) ? true : false;
}