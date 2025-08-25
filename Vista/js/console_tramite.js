clearInterval(iniciar_chat);
clearInterval(iniciar_mensajes);
function combo_tipodocumento_externo(){
    $.ajax({
        url:'controlador/documento/controlador_combo_documento_listar.php',
        type:'POST',
        data:{
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);

        if (data.length > 0) {
            var cadena = "";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
            }
            $("#cmb_tipodocumento").html(cadena);
            traer_requisitos();
        }
        else{
            var cadena = "<option value='0'>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_tipodocumento").html(cadena);
        }
    })
}
function traer_requisitos(){
    var cmb_tipodocumento = $("#cmb_tipodocumento").val();
    $.ajax({
        url:'controlador/requisito/controlador_traer_requisitos.php',
        type:'POST',
        data:{
            cmb_tipodocumento:cmb_tipodocumento,
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);

        if (data.length > 0) {
            var cadena = "<table style='width:100%'><tr>";
            let cont=2;
            for (var i = 0; i < data.length; i++) {
                cadena += "<td  style='width:50%;border: 0px solid black;padding-left:10px;padding-right:10px;'><b style='color:black;font-size:18px'> - </b> "+data[i][0]+"<br></td>";
                if ((i+1)==cont) {
                    cadena += "</tr>";
                    cont=cont+2;
                }
            }
            cadena += '</table>';
            $("#div_requisitos").html(cadena);
        }
        else{
            var cadena = "NO NECESITA REQUISITOS";
            $("#div_requisitos").html(cadena);
        }
    })
}
function ValidacionInputRegistroTramite(dni,nombre,apepat,apemat,email,direccion,nrodocumento,folio,asunto,ruc,empresa,archivo){
	Boolean($("#"+dni).val().length>0) ? $("#"+dni).removeClass('is-invalid').addClass("is-valid") : $("#"+dni).removeClass('is-valid').addClass("is-invalid"); 
	Boolean($("#"+nombre).val().length>0) ? $("#"+nombre).removeClass('is-invalid').addClass("is-valid") : $("#"+nombre).removeClass('is-valid').addClass("is-invalid"); 
	Boolean($("#"+apepat).val().length>0) ? $("#"+apepat).removeClass('is-invalid').addClass("is-valid") : $("#"+apepat).removeClass('is-valid').addClass("is-invalid"); 
	Boolean($("#"+apemat).val().length>0) ? $("#"+apemat).removeClass('is-invalid').addClass("is-valid") : $("#"+apemat).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+email).val().length>0) ? $("#"+email).removeClass('is-invalid').addClass("is-valid") : $("#"+email).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+direccion).val().length>0) ? $("#"+direccion).removeClass('is-invalid').addClass("is-valid") : $("#"+direccion).removeClass('is-valid').addClass("is-invalid"); 
	//Boolean($("#"+nrodocumento).val().length>0) ? $("#"+nrodocumento).removeClass('is-invalid').addClass("is-valid") : $("#"+nrodocumento).removeClass('is-valid').addClass("is-invalid"); 
    //Boolean($("#"+folio).val().length>0) ? $("#"+folio).removeClass('is-invalid').addClass("is-valid") : $("#"+folio).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+asunto).val().length>0) ? $("#"+asunto).removeClass('is-invalid').addClass("is-valid") : $("#"+asunto).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+ruc).val().length>0) ? $("#"+ruc).removeClass('is-invalid').addClass("is-valid") : $("#"+ruc).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+empresa).val().length>0) ? $("#"+empresa).removeClass('is-invalid').addClass("is-valid") : $("#"+empresa).removeClass('is-valid').addClass("is-invalid"); 
    //Boolean($("#"+archivo).val().length>0) ? $("#"+archivo).removeClass('is-invalid').addClass("is-valid") : $("#"+archivo).removeClass('is-valid').addClass("is-invalid");
    //Boolean($("#"+cargo).val().length>0) ? $("#"+cargo).removeClass('is-invalid').addClass("is-valid") : $("#"+email).removeClass('is-valid').addClass("is-invalid"); 
    
}
document.addEventListener("DOMContentLoaded", function() {
    var elements = document.getElementsByTagName("INPUT");
    for (var i = 0; i < elements.length; i++) {
        elements[i].oninvalid = function(e) {
            e.target.setCustomValidity("");
            if (!e.target.validity.valid) {
                e.target.setCustomValidity("");
            }
        };
        elements[i].oninput = function(e) {
            e.target.setCustomValidity("");
        };
    }
})
function traer_idunico() {
    $.ajax({
        url:'controlador/documento/controlador_generar_codigo.php',
        type:'POST'
    })
    .done(function(resp){
        $("#postID").val(resp);
    })
}
function validar_email(email) {
    var regex = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    return regex.test(email) ? true : false;
}
function validarNumeroCelular(celular) {
    // Verifica que el número tenga exactamente 10 dígitos
    if (celular.length !== 10) {
        return false;
    }

    // Verifica que el número comience con "09"
    if (!celular.startsWith("09")) {
        return false;
    }

    // Verifica que el número solo contenga caracteres numéricos
    if (!/^\d+$/.test(celular)) {
        return false;
    }

    return true;
}


  function validarCedula2(cedula) {
    if (cedula.length !== 10) {
      return false;
    }

    const provincia = parseInt(cedula.substring(0, 2), 10);
    if (provincia < 1 || provincia > 24) {
      return false;
    }

    const tercerDigito = parseInt(cedula[2], 10);
    if (tercerDigito < 0 || tercerDigito > 6) {
      return false;
    }

    const coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    let total = 0;
    for (let i = 0; i < 9; i++) {
      let valor = parseInt(cedula[i]) * coeficientes[i];
      if (valor >= 10) {
        valor -= 9;
      }
      total += valor;
    }

    const digitoVerificador = (Math.ceil(total / 10) * 10) - total;
    const ultimoDigito = parseInt(cedula[9], 10);

    return digitoVerificador === ultimoDigito;
  }
  function validarRUC(ruc) {
    if (ruc.length != 13) {
        return false;
    }
    var provincia = parseInt(ruc.substring(0, 2));
    if (provincia < 1 || provincia > 24) {
        return false;
    }
    var tercerDigito = parseInt(ruc[2]);
    if (tercerDigito != 9 && tercerDigito != 6 && tercerDigito >= 6) {
        return false;
    }
    if (tercerDigito == 9) {
        return validarRUCJuridico(ruc);
    }
    if (tercerDigito == 6) {
        return validarRUCOrganizacion(ruc);
    }
    if (tercerDigito < 6) {
        return validarRUCNatural(ruc);
    }
    return false;
}

function validarRUCJuridico(ruc) {
    var coeficientes = [4, 3, 2, 7, 6, 5, 4, 3, 2];
    var suma = 0;
    for (var i = 0; i < coeficientes.length; i++) {
        suma += parseInt(ruc[i]) * coeficientes[i];
    }
    var verificador = 11 - (suma % 11);
    if (verificador == 11) {
        verificador = 0;
    } else if (verificador == 10) {
        verificador = 1;
    }
    return verificador == parseInt(ruc[9]);
}

function validarRUCOrganizacion(ruc) {
    var coeficientes = [3, 2, 7, 6, 5, 4, 3, 2];
    var suma = 0;
    for (var i = 0; i < coeficientes.length; i++) {
        suma += parseInt(ruc[i]) * coeficientes[i];
    }
    var verificador = 11 - (suma % 11);
    if (verificador == 11) {
        verificador = 0;
    } else if (verificador == 10) {
        verificador = 1;
    }
    return verificador == parseInt(ruc[8]);
}

function validarRUCNatural(ruc) {
    var coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    var suma = 0;
    for (var i = 0; i < coeficientes.length; i++) {
        var producto = parseInt(ruc[i]) * coeficientes[i];
        if (producto >= 10) {
            producto -= 9;
        }
        suma += producto;
    }
    var verificador = suma % 10 == 0 ? 0 : 10 - (suma % 10);
    return verificador == parseInt(ruc[9]);
}

function registrar_tramite() {
    //$("#myBar_2").css("width", "0%");
    //var elem = document.getElementById("myBar_2");  
    //elem.style.width = '0%'; 
    //holi
    document.getElementById('div_progress').style.display = 'block';
    var cbm_representacion = "";
    var porrepresentacion = document.getElementsByName("r1");
    for (var i = 0; i < porrepresentacion.length; i++) {
        if (porrepresentacion[i].checked)
            cbm_representacion = porrepresentacion[i].value;
    }
    var txtdni        = $("#txtdni").val();
    var txtnombre     = $("#txtnombre").val();
    var txtapepat     = $("#txtapepat").val();
    var txtapemat     = $("#txtapemat").val();
    var txtcelular    = $("#txtcelular").val();
    var txtemail      = $("#txtemail").val();
    var txt_direccion = $("#txt_direccion").val();
    var txt_ruc       = $("#txt_ruc").val();
    var txt_empresa   = $("#txt_empresa").val();
    var txt_observa   = $("#txt_observacion").val();

    var cmb_tipodocumento = $('#cmb_tipodocumento').val();
    var txt_nrodocumentos = $('#txt_nrodocumentos').val();
    var txt_folios = $("#txt_folios").val();
    var txt_asunto = $("#txt_asunto").val();
    var txtformato = $("#txtformato").val();
    
    var postID     = $("#postID").val();
    var nombre_tipo = $('select[name="cmb_tipodocumento"] option:selected').text();
    var txtcargo      = $("#txtcargo").val();

	ValidacionInputRegistroTramite('txtdni','txtnombre','txtapepat','txtapemat','txtemail','txt_direccion','txt_nrodocumentos','','txt_asunto','txt_ruc','txt_empresa','');
	if (txtdni.length==0 || txtnombre.length==0 || txtapepat.length==0 || txtapemat.length==0 || txtemail.length==0 || txt_direccion.length==0||  txt_asunto.length==0) {
        return Swal.fire("Mensaje de Advertencia","Porfavor <b>llene los campos vacios (*)</b>","warning");
        
    }
    var input = document.getElementById('txtdni');
    if(input.value.length < 10) {
        $('#txtdni').focus();
        $("#txtdni").removeClass('is-valid').addClass("is-invalid");
        return Swal.fire("Mensaje de Advertencia","El campo <b>Cédula</b>  debe tener 10 d&iacute;gitos","warning");  
        
    }
    else{
        $("#txtdni").removeClass('is-invalid').addClass("is-valid");
    }
    if (cbm_representacion == "Persona Jurídica") {
        if (txt_ruc.length == 0 || txt_empresa.length == 0) {
            return Swal.fire("Mensaje de Advertencia", "Porfavor <b>llene los campos vacios (*)</b>", "warning");
        }
        if (!validarRUC(txt_ruc)) {
            $("#txt_ruc").removeClass('is-valid').addClass("is-invalid");
            return Swal.fire("Lo sentimos, el número de RUC no es valido.", "", "error");
        } else {
            $("#txt_ruc").removeClass('is-invalid').addClass("is-valid");
        }
    }
    if (txtemail.length>0) {
        if (validar_email(txtemail)) {
            $("#txtemail").removeClass('is-invalid').addClass("is-valid"); 
        }else{
            $("#txtemail").removeClass('is-valid').addClass("is-invalid");
            return Swal.fire("Lo sentimos, formato de email del remitente no es valido.","", "error");
        }   
    }
    if (txtcelular.length>0) {
        if (validarNumeroCelular(txtcelular)) {
            $("#txtcelular").removeClass('is-invalid').addClass("is-valid"); 
        }else{
            $("#txtcelular").removeClass('is-valid').addClass("is-invalid");
            return Swal.fire("Lo sentimos, el número de celular no es valido.","", "error");
        }   
    }
    if (txtdni.length>0) {
        if (validarCedula2(txtdni)) {
            $("#txtdni").removeClass('is-invalid').addClass("is-valid"); 
        }else{
            $("#txtdni").removeClass('is-valid').addClass("is-invalid");
            return Swal.fire("Lo sentimos, el número de cédula no es valido.","", "error");
        }   
    }
    if (arrayFiles.length>0) {
        if (txt_folios.length==0) {
            $("#txt_folios").removeClass('is-valid').addClass("is-invalid");
            //return Swal.fire("Mensaje de Advertencia","Lo sentimos, al seleccionar un archivo debe indicar la cantidad de folios que contiene", "error");
        }else{
            $("#txt_folios").removeClass('is-invalid').addClass("is-valid"); 
        }
    }else{
        return Swal.fire("Mensaje de Advertencia","<b>Para continuar debes seleccionar el archivo del tramite</b>","warning");
    }
    //$('#modal_procesar_datos_2').modal({backdrop: 'static', keyboard: false})
    //$("#modal_procesar_datos_2").modal('show');
    var cadena = "";
        cadena+='<div class="progress"  style="height: 30px;">'+
                    '<div class="progress-bar bg-primary progress-bar-striped" id="myBar_2" style="width: 0%;font-weight: bold;font-size: 15px" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" >'+
                      '<span class="sr-only">40% Complete (success)</span>'+
                      '<div class="progress-bar progress-bar-primary progress-bar-striped" id="">'+
                      '</div>'+
                   '</div>'+
                '</div>  ';
    $("#div_cadena_progress").html(cadena);
    var elem = document.getElementById("myBar_2");   
    var width = 0;
    var id = setInterval(frame, 200);
    
    function frame() {
        if (width >= 100) {
            clearInterval(id);                   
            $("#modal_procesar_datos_2").modal('hide');
        } else {
            if (width<99) {
                width++;
            }
            //elem.style.width = width + '%';
            //elem.innerHTML = "Procesando datos... ";
        }
    } 
    var form_data = new FormData();
    form_data.append("txt_archivo", $('#txt_archivo')[0].files[0]);
    form_data.append("txtdni", txtdni);
    form_data.append("txtnombre", txtnombre);
    form_data.append("txtapepat", txtapepat);
    form_data.append("txtapemat", txtapemat);
    form_data.append("txtcelular", txtcelular);
    form_data.append("txtemail", txtemail);
    form_data.append("txt_direccion", txt_direccion);
    form_data.append("txt_representacion", cbm_representacion);
    form_data.append("txt_ruc", txt_ruc);
    form_data.append("txt_empresa", txt_empresa);
    form_data.append("cmb_tipodocumento", cmb_tipodocumento);
    form_data.append("txt_nrodocumentos", txt_nrodocumentos);

    form_data.append("txt_folios", txt_folios);
    form_data.append("txt_asunto", txt_asunto);
    form_data.append("txtformato", txtformato);
    form_data.append("postID", postID);
    form_data.append("txt_observa", txt_observa);
    form_data.append("validacion", '');
    form_data.append("txtcargo", txtcargo);
    $("#btn_subir").addClass("disabled");
    Swal.fire({
        type: 'success',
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
        url: 'controlador/documento/controlador_documento_registro_externo.php',
        type: 'POST',
        contentType: false,
        processData: false,
        data: form_data,
        xhr: function() {
          var xhr = new window.XMLHttpRequest();

          xhr.upload.addEventListener("progress", function(evt) {
            if (evt.lengthComputable) {
              var percentComplete = evt.loaded / evt.total;
              percentComplete = parseInt(percentComplete * 100);
            //   console.log(percentComplete);
              var elem = document.getElementById("myBar_2"); 
              //elem.style.width = percentComplete + '%';
              //elem.innerHTML = ""+ percentComplete +"%";
              if (percentComplete<100) {
                elem.style.width = percentComplete + '%';
                elem.innerHTML = ""+ percentComplete +"%";
              }
              //$("#xprogress").html("Progreso: "+ percentComplete +"%");
              if (percentComplete === 100) {
              }
            }
          }, false);

          return xhr;
        }
        //beforeSend: function() {$('#ads_txt_add_loading').html('Procesando anuncio...')}
    }).always(function (){
        //$("#ads_txt_add_loading").html('')
    }).done(function (resp) {
        $("#btn_subir").removeClass("disabled");
        if (resp!=10) {
            $('body').removeClass('modal-open');
            document.querySelector('body').classList.remove('modal-open');
            $(".modal-backdrop").remove();
            document.getElementById('div_progress').style.display = 'none';
            $("#modal_procesar_datos_2").modal('hide');
            $('body').css('padding-right','0');
            if(resp!=0){
                if (resp==2) {
                    Swal.fire("Mensaje de Advertencia","Lo sentimos, el <b>nro de documento</b> ingresado ya se encuentra registrado en nuestra data","warning");             
                    $('#txt_nrodocumentos').removeClass("is-valid").addClass("is-invalid");
                    traer_idunico();
                    return ;
                }
                var dato_rest = resp.split("*");
                if (dato_rest[0]==3) {
                    Swal.fire("Mensaje de Advertencia","Lo sentimos, no se pudo procesar su tr&aacute;mite,<br><b> el horario de atenci&oacute;n de hoy es de "+dato_rest[1]+"</b>","warning");             
                    traer_idunico();
                    return ;
                }
                if (resp==4) {
                    Swal.fire("Mensaje de Advertencia","Lo sentimos, <b>no puede continuar el d&iacute;a de hoy es feriado</b>","warning")
                    .then ( ( value ) =>  {
                    });
                    $('#txt_nrodocumentos').removeClass("is-valid").addClass("is-invalid");
                    traer_idunico();
                    return ;
                }
                if (resp==5) {
                    Swal.fire("Mensaje de Advertencia","Lo sentimos, <b>no puede continuar el d&iacute;a de hoy es no laborable</b>","warning")
                    .then ( ( value ) =>  {
                    });
                    return ;
                }
                if (resp!=2 && dato_rest[0]!=3 && resp!=4 && resp!=5 ) {
                    $("#txt_archivo_comprobante").val("");
                    console.log(resp.substr(1));
                    console.log((resp.substr(1)).slice(0,-2));
                    var codigo = (resp.substr(1)).slice(0,-2);
                    for (var i = 0; i < arrayFiles.length; i++) {
                        var form_archivos = new FormData();
                        form_archivos.append("iddocumento", codigo);
                        form_archivos.append("file", arrayFiles[i]);
                        form_archivos.append("validacion", '');
                        
                        //Things[i]
                        $.ajax({
                            url:'controlador/documento/controlador_documento_archivos.php',
                            type:'POST',
                            data: form_archivos,
                            cache:false,
                            contentType: false,
                            processData: false,
                        })
                        .done(function(resp) {
                            
                        })
                        sleep(100);
                    }
                    myDropzone.removeAllFiles(true);
                    EnviarMensajeCorreoRegistroTramite(codigo);
                    EnviarMensajeCorreoRegistro(resp,txt_nrodocumentos,nombre_tipo,txtemail);
                    Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente registrados,<b> nuevo documento registrado</b><br><b>Nro Seguimiento:<b><label style='color:#9B0000;'>&nbsp; "+resp+"</label><br><b>Se Envio el nro de seguimiento al correo brindado</b>","success")
                    .then ( ( value ) =>  {
                    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
                    $('.form-control').val("");
                    document.getElementById("form_registro_tramite").reset();
                    document.getElementById('div_juridico').style.display = 'none';
                    traer_idunico();
                    combo_tipodocumento_externo();
                    $("#btn_subir").addClass("disabled");
                    limpiar_busqueda();
                    //EnviarMensajeCorreoRegistro(resp,txt_nrodocumentos,nombre_tipo,txtemail);
                });
                window.open("Vista/MPDF/REPORTES/imprimir_ticket_tramite.php?codigo="+codigo+"#zoom=100");
                }
            }else{
                Swal.fire("Mensaje de Error","Lo sentimos no se pudo completar el registro","error");
                traer_idunico();
            }
        }
    })
}
function EnviarMensajeCorreoRegistro(id_seguimiento,nro_tramite,tipo_tramite,email) {
    $.ajax({
        url:'controlador/documento/controlador_enviar_mensaje_exterior.php',
        type:'POST',
        data:{
            id_seguimiento:id_seguimiento,
             nro_tramite:nro_tramite,
            tipo_tramite:tipo_tramite,
            txtemail:email
        }
    })
    .done(function(resp){
    })
}
function EnviarMensajeCorreoRegistroTramite(idseguimiento) {
    $.ajax({
        url:'controlador/documento/controlador_enviar_mensaje_tramite.php',
        type:'POST',
        data:{
            id_seguimiento:idseguimiento
        }
    })
    .done(function(resp){
    })
}
function limpiarseguimiento() {
    $("#lb_dni").html("");
    $("#lb_datos").html("");
    $("#lb_direccion").html("");
    $("#lb_email").html("");
    $("#lb_representacion").html("");
    $("#lb_tipodocumento").html("");
    $("#lb_nrodocumento").html("");
    $("#lb_iddocumento").html("");
    $("#lb_asunto").html("");
    $('#div_historial').html("");
    $('#div_historial2').html("");
}
var table_externo;
function buscar_orden_interno_dni(){
    var txtnrodocumento = $("#txtnrodocumento").val();
    var cbm_anio        = $("#cbm_anio").val();
    if (txtnrodocumento.length==0) {
        Boolean($("#txtnrodocumento").val().length>0) ? $("#txtnrodocumento").removeClass('is-invalid').addClass("is-valid") : $("#txtnrodocumento").removeClass('is-valid').addClass("is-invalid"); 
        return Swal.fire("Mensaje de Advertencia","Falta Llenar datos","warning");
    }
    //$("#btn_buscar").prop("disabled", true);
    $('#txtnrodocumento').removeClass("is-invalid").removeClass("is-valid");
    document.getElementById('div_datostramite').style.display="block";
    document.getElementById('div_buscartramite').style.display="none";
    table_externo = $("#tabla_documento_interno").DataTable({
        "ordering":false,   
        "pageLength":10,
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/documento/controlador_documento_listar_interno.php",
            data:{
                txtnrodocumento:txtnrodocumento,
                cbm_anio:cbm_anio,
                validacion:''
            }
        },
        "columns":[
            {"data":"documento_id"},
            {"data":"tipodo_descripcion"},
            {"data":"doc_dniremitente"},       
            {"data":"empleado"},
            {"data":"origen_nombre"},
            {"data":"area_nombre"},
            {"data":"doc_estatus",
                render: function (data, type, row ) {
                    if (data=='PENDIENTE') {
                      return "<span class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                    }
                    if (data=='RECHAZADO') {
                      return "<span class='badge badge-danger m-r-5 m-b-5'>"+data+"</span>";
                    }
                    if (data=='ACEPTADO') {
                      return "<span class='badge badge-success m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='DERIVADO') {
                      return "<span style='background-color: #8900B0;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='FINALIZADO') {
                      return "<span style='background-color: black;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                }
            },
            {"defaultContent":"<button style='font-size:13px;' title='Ver Seguimiento' type='button' class='ver_seguimiento_interno btn btn-sm btn btn-primary'><span><i class='fa fa-search' style='color:white;' aria-hidden='true'></i></span></button>"},
            {"data":"doc_estatus",
                render: function (data, type, row ) {
                    if (data=='FINALIZADO') {
                        return "<button style='font-size:13px;' title='Notificar al Remitente' type='button' class='notificar btn btn-sm btn btn-primary'><span><i class='fa fa-envelope' style='color:white;' aria-hidden='true'></i></span></button>";                 
                    }else{
                        return "<button style='font-size:13px;' onclick='avisar()' title='Notificar al Remitente' type='button' class='btn btn-sm btn btn-dark'><span><i class='fa fa-envelope' style='color:white;' aria-hidden='true'></i></span></button>";
                    }
                }
            }
          ],
        "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
            $($(nRow).find("td")[0]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('font-weight', 'bold' );
            $($(nRow).find("td")[1]).css('text-align', 'left' );
            $($(nRow).find("td")[1]).css('font-weight', 'bold' );
            $($(nRow).find("td")[4]).css('text-align', 'left' );
            $($(nRow).find("td")[5]).css('text-align', 'left' );
            $($(nRow).find("td")[6]).css('text-align', 'center' );
            $($(nRow).find("td")[7]).css('text-align', 'center' );
            $($(nRow).find("td")[2]).css('text-align', 'center' );
            $($(nRow).find("td")[8]).css('text-align', 'center' );
            $($(nRow).find("td")[9]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[1]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[2]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[5]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[6]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[7]).css('word-wrap', 'break-word' );
         },
        "language":idioma_espanol,
         select: true
    });
     $("#txtnrodocumento").val("");
}
$('#tabla_documento_interno').on('click','.ver_seguimiento_interno',function(){
    var data = table_externo.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table_externo.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table_externo.row(this).data();
    }
    buscar_orden_interno(data.documento_id);
    $("#txt_nroseguimiento").html(data.documento_id);
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    $('#modal_ver_seguimiento').modal({backdrop: 'static', keyboard: false})
    $("#modal_ver_seguimiento").modal('show');
})
$('#tabla_documento_interno').on('click','.notificar',function(){
    var data = table_externo.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table_externo.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table_externo.row(this).data();
    }
  
    Swal.fire({
        title: "Mensaje de Advertencia",
        html: " <b>¿Seguro que desea notificar al remitente, enviandole el archivo Anexado?</b></b>",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: "<b>SI</b>",
        cancelButtonText: "<b>NO</b>"
    })
    .then((willDelete) => {
        if (willDelete.value) {
            EnviarMensajeCorreoRegistro_finalizar(data.documento_id);
            Swal.fire("Mensaje de Aviso","Notificaci&oacute;n enviada con &eacute;xito","success")
            .then((value) => {
            });
        }
    });
})
function avisar() {
    Swal.fire("Mensaje de Advertencia","Lo sentimos no se podra emitir la notificaci&oacute;n<b>, para proceder el tramite debe haber finalizado</b>","warning");
}
function buscar_orden_interno(txtnrodocumento) {
    //var txtnrodocumento = $("#txtnrodocumento").val();
    var cbm_anio        = $("#cbm_anio").val();
    if (txtnrodocumento.length==0) {
        Boolean($("#txtnrodocumento").val().length>0) ? $("#txtnrodocumento").removeClass('is-invalid').addClass("is-valid") : $("#txtnrodocumento").removeClass('is-valid').addClass("is-invalid"); 
        return Swal.fire("Mensaje de Advertencia","Falta Llenar datos","warning");
    }
    $("#btn_buscar").prop("disabled", true);
    $('#txtnrodocumento').removeClass("is-invalid").removeClass("is-valid");
    $.ajax({
        url:'../controlador/documento/controlador_documento_interno_buscar.php',
        type:'POST',
        data:{
            txtnrodocumento:txtnrodocumento,
            cbm_anio:cbm_anio,
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);
        limpiarseguimiento();
        $("#btn_buscar").prop("disabled", false);
        if (data.length > 0) {
            document.getElementById('div_datostramite').style.display="block";
            document.getElementById('div_buscartramite').style.display="none";
            $("#txtnrodocumento").val("");
            $("#lb_dni").html(data[0][1]);
            $("#lb_datos").html(data[0][2]+" "+data[0][3]+" "+data[0][4]);
            $("#lb_direccion").html(data[0][7]);
            $("#lb_email").html(data[0][6]);
            $("#lb_representacion").html(data[0][8]);
            $("#lb_tipodocumento").html(data[0][16]);
            $("#lb_nrodocumento").html(data[0][12]);
            $("#lb_iddocumento").html(txtnrodocumento);
            $("#lb_asunto").html(data[0][14]);
            $('#div_historial2').html("");
            var cadena_seguimiento = "";
            var cadena_seguimiento2 = "";
                      cadena_seguimiento+='<div class="time-label">';
                     cadena_seguimiento+=  ' <span class="bg-red">Fecha Inicio: '+data[0][18]+'</span>';
                    cadena_seguimiento+=  '</div>';
                    cadena_seguimiento+= ' <div>';
                     cadena_seguimiento+= '  <i class="fas fa-university bg-blue"></i>';
                      cadena_seguimiento+= ' <div class="timeline-item">';
                       cadena_seguimiento+= '  <span class="time"><i class="fas fa-clock"></i> '+data[0][20]+'</span>';
                        cadena_seguimiento+= ' <h3 class="timeline-header"> '+data[0][19]+'</h3>';
                        cadena_seguimiento+= ' <div class="timeline-body">';
                           cadena_seguimiento+=  'Su trámite ha sido recibido, será atendido o derivado a la oficina correspondiente en un plazo máximo de 2 día(s).';
                      cadena_seguimiento+= '  </div>';
                     cadena_seguimiento+=  ' </div>';
                   cadena_seguimiento+= ' </div>';
                   $('#div_historial2').append(cadena_seguimiento);
                   detalle_documento_interno(data[0][0]);
        }else{
            document.getElementById('div_buscartramite').style.display="block";
            document.getElementById('div_datostramite').style.display="none";
            Swal.fire("Mensaje de Advertencia","Lo sentimos, el <label>nro de documento</label> ingresado no se encuentra registrado en nuestra data","warning");
        }
    })
}
function buscar_orden_interno_seguimiento() {
    var txtnrodocumento = $("#txtnrodocumento_seguimiento").val();
    var cbm_anio        = $("#cbm_anio").val();
    if (txtnrodocumento.length==0) {
        Boolean($("#txtnrodocumento").val().length>0) ? $("#txtnrodocumento").removeClass('is-invalid').addClass("is-valid") : $("#txtnrodocumento").removeClass('is-valid').addClass("is-invalid"); 
        return Swal.fire("Mensaje de Advertencia","Falta Llenar datos","warning");
    }
    $("#btn_buscar").prop("disabled", true);
    $('#txtnrodocumento').removeClass("is-invalid").removeClass("is-valid");
    $.ajax({
        url:'../controlador/documento/controlador_documento_interno_buscar.php',
        type:'POST',
        data:{
            txtnrodocumento:txtnrodocumento,
            cbm_anio:cbm_anio,
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);
        limpiarseguimiento();
        $("#btn_buscar").prop("disabled", false);
        if (data.length > 0) {
            document.getElementById('div_datostramite').style.display="block";
            document.getElementById('div_buscartramite').style.display="none";
            $("#txtnrodocumento_seguimiento").val("");
            $("#lb_dni_2").html(data[0][1]);
            $("#lb_datos_2").html(data[0][2]+" "+data[0][3]+" "+data[0][4]);
            $("#lb_direccion_2").html(data[0][7]);
            $("#lb_email_2").html(data[0][6]);
            $("#lb_representacion_2").html(data[0][8]);
            $("#lb_tipodocumento_2").html(data[0][16]);
            $("#lb_nrodocumento_2").html(data[0][12]);
            $("#lb_iddocumento_2").html(txtnrodocumento);
            $("#lb_estado_2").html(data[0][23]);
            $("#lb_asunto_2").html(data[0][14]);
            $('#div_historial2_seguimiento').html("");
            var cadena_seguimiento = "";
            var cadena_seguimiento2 = "";
                      cadena_seguimiento+=  '<div class="time-label">';
                      cadena_seguimiento+=  ' <span class="bg-red">Fecha Inicio: '+data[0][18]+'</span>';
                      cadena_seguimiento+=  '</div>';
                      cadena_seguimiento+=  ' <div>';
                      cadena_seguimiento+=  '  <i class="fas fa-university bg-blue"></i>';
                      cadena_seguimiento+=  ' <div class="timeline-item">';
                      cadena_seguimiento+=  '  <span class="time"><i class="fas fa-clock"></i> '+data[0][20]+'</span>';
                      cadena_seguimiento+=  ' <h3 class="timeline-header"> '+data[0][19]+'</h3>';
                      cadena_seguimiento+=  ' <div class="timeline-body">';
                      cadena_seguimiento+=  'Su trámite ha sido recibido, será atendido o derivado a la oficina correspondiente en un plazo máximo de 2 día(s).';
                      cadena_seguimiento+=  '  </div>';
                      cadena_seguimiento+=  ' </div>';
                      cadena_seguimiento+=  ' </div>';
                   $('#div_historial2_seguimiento').append(cadena_seguimiento);
                   detalle_documento_interno(data[0][0]);
        }else{
            document.getElementById('div_buscartramite').style.display="block";
            document.getElementById('div_datostramite').style.display="none";
            Swal.fire("Mensaje de Advertencia","Lo sentimos, el <label>nro de documento</label> ingresado no se encuentra registrado en nuestra data","warning");
        }
    })
}
function detalle_documento_interno(iddocumento) {
    $.ajax({
        url:'../controlador/documento/controlador_documento_seguimiento_buscar.php',
        type:'POST',
        data:{
            iddocumento:iddocumento,
            validacion:''
        }
    })
    .done(function(resp2){
        //alert(resp2);
        var data2 = JSON.parse(resp2);
        if (data2.length > 0) {
            var cadena_seguimiento = "";
            for (var j = 0; j < data2.length; j++) {
                console.log(data2);
                cadena_seguimiento += '<div>';
                if (data2[j][6]=="DERIVADO") {
                    cadena_seguimiento += '<i class="fas fa-reply-all bg-yellow"></i>';
                }else{
                    if (data2[j][8]=="RECHAZADO") {
                        cadena_seguimiento += '<i class="fas fa-comments bg-danger"></i>';
                    }else{
                        if (data2[j][8]=="FINALIZADO") {
                            cadena_seguimiento += '<i class="fas fa-comments bg-purple"></i>';
                        }else{
                            cadena_seguimiento += '<i class="fas fa-comments bg-success"></i>';
                        }
                    }
                }
                    cadena_seguimiento += '<div class="timeline-item">';
                    cadena_seguimiento += ' <span class="time"><i class="fas fa-clock"></i> '+data2[j][5]+'</span>';
                    cadena_seguimiento += ' <h3 class="timeline-header"> '+data2[j][4]+'</h3>';
                    cadena_seguimiento += ' <div class="timeline-body">';
                    if (data2[j][6]=="DERIVADO") {
                        cadena_seguimiento +=  ' Su trámite ha sido derivado a <b>'+data2[j][0]+'</b>';
                    }else{
                        if (data2[j][8]=="RECHAZADO") {
                          cadena_seguimiento +=  ' Su trámite ha sido <b>'+data2[j][8]+' </b> en <b>'+data2[j][0]+'</b>';
                        }else{
                            //alert(data2[j][8]);
                            if (data2[j][8]=="FINALIZADO") {
                              cadena_seguimiento +=  ' Su trámite ha <b>'+data2[j][8]+' </b> en <b>'+data2[j][0]+'</b>';
                            }else{
                                cadena_seguimiento +=  ' Su trámite ha sido <b>'+data2[j][8]+' </b> en <b>'+data2[j][0]+'</b>, será atendido o derivado a la oficina correspondiente';
                            }
                        }
                    }
                    cadena_seguimiento += ' </div>';
                    cadena_seguimiento += ' <div class="timeline-footer" style="padding: 10px;">';
                    if (j==0) {
                       // cadena_seguimiento += ' " '+data2[j][1]+' mensaje enviado por '+data2[j][0]+'"';
                    }else{
                        if (data2[j][6]=="DERIVADO") {
                            cadena_seguimiento += ' " '+data2[j][1]+' <b>, mensaje enviado por '+data2[j-1][0]+'</b> "';
                        }else{
                            if (data2[j][8]=="RECHAZADO") {
                                cadena_seguimiento += ' " '+data2[j][1]+' "';
                            }else{
                                if (data2[j][8]=="FINALIZADO") {
                                    cadena_seguimiento += ' " '+data2[j][1]+'<b>, mensaje enviado por '+data2[j-1][0]+'</b> "';
                                }else{
                                    cadena_seguimiento += ' " '+data2[j][1]+' "';
                                }
                            }
                        }
                        
                    }
                   cadena_seguimiento += '  </div>';
                   cadena_seguimiento += ' </div>';
                   cadena_seguimiento += ' </div>';
                   cadena_seguimiento += '<div>';
                   cadena_seguimiento += '<i class="fas fa-clock bg-gray"></i>';
                   cadena_seguimiento += '</div>';
                console.log(j-1);
            }

            console.log(cadena_seguimiento);
            var buscar = $("#combo_buscar").val();
            if (buscar == 'seguimiento') {

                $('#div_historial_seguimiento').html(cadena_seguimiento);
                var txt_estado  = document.getElementById("lb_estado_2").innerHTML;
                if (txt_estado=="FINALIZADO") {
                    document.getElementById("ol_notificar").style.display="block";
                }else{
                    document.getElementById("ol_notificar").style.display="none";
                }
            }else{
                document.getElementById("ol_notificar").style.display="none";
                $('#div_historial').html(cadena_seguimiento);
            }
            
            //tercero();
        }
    })
}
function buscar_orden_externo() {
    var txtnrodocumento = $("#txtnrodocumento").val();
    var cbm_anio        = $("#cbm_anio").val();
    // var txt_dni         = $("#txt_dni").val();
    if (txtnrodocumento.length==0 ) {
    // if (txtnrodocumento.length==0 || txt_dni.length==0) {
        Boolean($("#txtnrodocumento").val().length>0) ? $("#txtnrodocumento").removeClass('is-invalid').addClass("is-valid") : $("#txtnrodocumento").removeClass('is-valid').addClass("is-invalid"); 
        // Boolean($("#txt_dni").val().length>0) ? $("#txt_dni").removeClass('is-invalid').addClass("is-valid") : $("#txt_dni").removeClass('is-valid').addClass("is-invalid"); 
        return Swal.fire("Mensaje de Advertencia","Falta Llenar datos","warning");
    }
    $("#btn_buscar").prop("disabled", true);
    $('#txtnrodocumento').removeClass("is-invalid").removeClass("is-valid");
    $.ajax({
        url:'controlador/documento/controlador_documento_externo_buscar.php',
        type:'POST',
        data:{
            txtnrodocumento:txtnrodocumento,
            cbm_anio:cbm_anio,
            // txt_dni:txt_dni,
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);
        limpiarseguimiento();
        $("#btn_buscar").prop("disabled", false);
        if (data.length > 0) {
            document.getElementById('div_datostramite').style.display="block";
            document.getElementById('div_buscartramite').style.display="none";
            $("#txtnrodocumento").val("");
            $("#txt_dni").val("");
            $("#lb_dni").html(data[0][1]);
            $("#lb_datos").html(data[0][2]+" "+data[0][3]+" "+data[0][4]);
            $("#lb_direccion").html(data[0][7]);
            $("#lb_email").html(data[0][6]);
            $("#lb_representacion").html(data[0][8]);
            $("#lb_tipodocumento").html(data[0][16]);
            $("#lb_nrodocumento").html(data[0][12]);
            $("#lb_iddocumento").html(txtnrodocumento);
            $("#lb_asunto").html(data[0][14]);
            $('#div_historial2').html("");
            var cadena_seguimiento = "";
            var cadena_seguimiento2 = "";
                     cadena_seguimiento+= '<div class="time-label">';
                     cadena_seguimiento+= ' <span class="bg-red">Fecha Inicio: '+data[0][18]+'</span>';
                     cadena_seguimiento+= '</div>';
                     cadena_seguimiento+= ' <div>';
                     cadena_seguimiento+= '  <i class="fas fa-university bg-blue"></i>';
                     cadena_seguimiento+= ' <div class="timeline-item">';
                     cadena_seguimiento+= '  <span class="time"><i class="fas fa-clock"></i> '+data[0][20]+'</span>';
                     cadena_seguimiento+= ' <h3 class="timeline-header"> '+data[0][19]+'</h3>';
                     cadena_seguimiento+= ' <div class="timeline-body">';
                     cadena_seguimiento+= ' Su trámite ha sido recibido, será atendido o derivado a la oficina correspondiente en un plazo máximo de 2 día(s).';
                     cadena_seguimiento+= ' </div>';
                     cadena_seguimiento+= ' </div>';
                     cadena_seguimiento+= ' </div>';
                   $('#div_historial2').append(cadena_seguimiento);
                   detalle_documento(data[0][0]);
        }else{
            document.getElementById('div_buscartramite').style.display="block";
            document.getElementById('div_datostramite').style.display="none";
            Swal.fire("Mensaje de Advertencia","Lo sentimos, el <label>nro de documento</label> ingresado no se encuentra registrado en nuestra data","warning");
        }
    })
}
function detalle_documento(iddocumento) {
    $.ajax({
        url:'controlador/documento/controlador_documento_seguimiento_buscar.php',
        type:'POST',
        data:{
            iddocumento:iddocumento,
            validacion:''
        }
    })
    .done(function(resp2){
        //alert(resp2);
        var data2 = JSON.parse(resp2);
        if (data2.length > 0) {
            var cadena_seguimiento = "";
            for (var j = 0; j < data2.length; j++) {
                console.log(data2);
                cadena_seguimiento += '<div>';
                if (data2[j][6]=="DERIVADO") {
                    cadena_seguimiento += '<i class="fas fa-reply-all bg-yellow"></i>';
                }else{
                    if (data2[j][8]=="RECHAZADO") {
                        cadena_seguimiento += '<i class="fas fa-comments bg-danger"></i>';
                    }else{
                        if (data2[j][8]=="FINALIZADO") {
                            cadena_seguimiento += '<i class="fas fa-comments bg-purple"></i>';
                        }else{
                            cadena_seguimiento += '<i class="fas fa-comments bg-success"></i>';
                        }
                    }
                }
                  cadena_seguimiento += '<div class="timeline-item">';
                    cadena_seguimiento += ' <span class="time"><i class="fas fa-clock"></i> '+data2[j][5]+'</span>';
                    cadena_seguimiento += ' <h3 class="timeline-header"> '+data2[j][4]+'</h3>';
                    cadena_seguimiento += ' <div class="timeline-body">';
                    if (data2[j][6]=="DERIVADO") {
                        cadena_seguimiento +=  ' Su trámite ha sido derivado a <b>'+data2[j][0]+'</b>';
                    }else{
                        if (data2[j][8]=="RECHAZADO") {
                          cadena_seguimiento +=  ' Su trámite ha sido <b>'+data2[j][8]+' </b> en <b>'+data2[j][0]+'</b>';
                        }else{
                            //alert(data2[j][8]);
                            if (data2[j][8]=="FINALIZADO") {
                              cadena_seguimiento +=  ' Su trámite ha <b>'+data2[j][8]+' </b> en <b>'+data2[j][0]+'</b>';
                            }else{
                                cadena_seguimiento +=  ' Su trámite ha sido <b>'+data2[j][8]+' </b> en <b>'+data2[j][0]+'</b>, será atendido o derivado a la oficina correspondiente';
                            }
                        }
                    }
                    cadena_seguimiento += ' </div>';
                    cadena_seguimiento += ' <div class="timeline-footer" style="padding: 10px;">';
                    if (j==0) {
                       // cadena_seguimiento += ' " '+data2[j][1]+' mensaje enviado por '+data2[j][0]+'"';
                    }else{
                        if (data2[j][6]=="DERIVADO") {
                            cadena_seguimiento += ' " '+data2[j][1]+' <b>, mensaje enviado por '+data2[j-1][0]+'</b> "';
                        }else{
                            if (data2[j][8]=="RECHAZADO") {
                                cadena_seguimiento += ' " '+data2[j][1]+' "';
                            }else{
                                if (data2[j][8]=="FINALIZADO") {
                                    cadena_seguimiento += ' " '+data2[j][1]+'<b>, mensaje enviado por '+data2[j-1][0]+'</b> "';
                                }else{
                                    cadena_seguimiento += ' " '+data2[j][1]+' "';
                                }
                            }
                        }
                        
                    }
                   cadena_seguimiento += '  </div>';
                  cadena_seguimiento += ' </div>';
                cadena_seguimiento += ' </div>';
                cadena_seguimiento += '<div>';
                cadena_seguimiento += '<i class="fas fa-clock bg-gray"></i>';
              cadena_seguimiento += '</div>';
                console.log(j-1);
            }

            console.log(cadena_seguimiento);
            $('#div_historial').html(cadena_seguimiento);
            //tercero();
        }
    })
}
var derivada = new  Array();
var seguimiento = new  Array();
function segundo(iddocumento) {
    derivada = [];
    seguimiento = [];
    $.ajax({
        url:'controlador/documento/controlador_documento_seguimiento_buscar.php',
        type:'POST',
        data:{
            iddocumento:iddocumento
        }
    })
    .done(function(resp2){
        var data2 = JSON.parse(resp2);
        if (data2.length > 0) {
            for (var j = 0; j < data2.length; j++) {
                var cadena_seguimiento = "";
                cadena_seguimiento += '<div>';
                  cadena_seguimiento += '<i class="fas fa-reply-all bg-yellow"></i>';
                  cadena_seguimiento += '<div class="timeline-item">';
                    cadena_seguimiento += ' <span class="time"><i class="fas fa-clock"></i> '+data2[j][6]+'</span>';
                    cadena_seguimiento += ' <h3 class="timeline-header"> '+data2[j][5]+'</h3>';
                    cadena_seguimiento += ' <div class="timeline-body">';
                      cadena_seguimiento +=  ' Su trámite ha sido derivado a <b>'+data2[j][10]+'</b>';
                    cadena_seguimiento += ' </div>';
                    cadena_seguimiento += ' <div class="timeline-footer" style="padding: 10px;">';
                      cadena_seguimiento += ' " '+data2[j][7]+' "';
                   cadena_seguimiento += '  </div>';
                  cadena_seguimiento += ' </div>';
                cadena_seguimiento += ' </div>';
                derivada[j] = cadena_seguimiento;
                seguimiento[j] = data2[j][0];
            }
            tercero();
        }
    })
}
function tercero() {
    var cont = 0;
    for (var k = 0; k < derivada.length; k++) {
        var id_movimiento = seguimiento[k];
        $.ajax({
            url:'controlador/documento/controlador_documento_seguimiento_accion_buscar.php',
            type:'POST',
            data:{
                idmovimiento:parseInt(id_movimiento),
                validacion:''
            }
        })
        .done(function(resp3){
            var data3 = JSON.parse(resp3);
            if (data3.length > 0) {
                var cadena_seguimiento = "";
                cadena_seguimiento += derivada[cont];
                $('#div_historial').append(cadena_seguimiento);
                console.log(seguimiento[k]);
                for (var i = 0; i < data3.length; i++) {
                    var cadena_seguimiento = "";
                    cadena_seguimiento += '<div>';
                      cadena_seguimiento += '<i class="fas fa-comments bg-success"></i>';
                      cadena_seguimiento += '<div class="timeline-item">';
                        cadena_seguimiento += ' <span class="time"><i class="fas fa-clock"></i> '+data3[i][7]+'</span>';
                        cadena_seguimiento += ' <h3 class="timeline-header"> '+data3[i][6]+'</h3>';
                        cadena_seguimiento += ' <div class="timeline-body">';
                        if (data3[i][3]=="RECHAZADO") {
                          cadena_seguimiento +=  ' Su trámite ha sido <b>'+data3[i][3]+' </b> en <b>'+data3[i][8]+'</b>';
                        }else{
                            if (data3[i][3]=="FINALIZADO") {
                              cadena_seguimiento +=  ' Su trámite ha <b>'+data3[i][3]+' </b> en <b>'+data3[i][8]+'</b>';
                            }else{
                                cadena_seguimiento +=  ' Su trámite ha sido <b>'+data3[i][3]+' </b> en <b>'+data3[i][8]+'</b>, será atendido o derivado a la oficina correspondiente';
                            }
                        }
                        cadena_seguimiento += ' </div>';
                        cadena_seguimiento += ' <div class="timeline-footer" style="padding: 10px;">';
                          cadena_seguimiento += ' " '+data3[i][2]+' "';
                       cadena_seguimiento +=   '</div>';
                      cadena_seguimiento += ' </div>';
                    cadena_seguimiento += ' </div>';
                  $('#div_historial').append(cadena_seguimiento);
                 console.log(cadena_seguimiento);
                }
            }else{
                var cadena_seguimiento = "";
                    cadena_seguimiento += derivada[cont];
                $('#div_historial').append(cadena_seguimiento);
            }
            cont++;
        })
    }
}
function nueva_busqueda() {
    document.getElementById('div_buscartramite').style.display="block";
    document.getElementById('div_datostramite').style.display="none";
}
function nueva_busqueda_interna() {
    document.getElementById('div_buscartramite').style.display="block";
    document.getElementById('div_datostramite').style.display="none";
    document.getElementById('ol_notificar').style.display="none";

}
//============================================================================================
//============================================================================================
//================================LISTADO DOCUEMENTOS=========================================
//============================================================================================
//============================================================================================
var idioma_espanol = {
  select: {
    rows: "%d fila seleccionada"
  },
  "sProcessing":     "Procesando...",
  "sLengthMenu":     "Mostrar _MENU_ registros",
  "sZeroRecords":    "No se encontraron resultados",
  "sEmptyTable":     "Ningún dato disponible en esta tabla",
  "sInfo":           "Registros del (_START_ al _END_) total de _TOTAL_ registros",
  "sInfoEmpty":      "Registros del (0 al 0) total de 0 registros",
  "sInfoFiltered":   "(filtrado de un total de _MAX_ registros)",
  "sInfoPostFix":    "",
  "sSearch":         "Buscar:",
  "sUrl":            "",
  "sInfoThousands":  ",",
  "sLoadingRecords": "<b>No se encontraron datos</b>",
  "oPaginate": {
          "sFirst":    "Primero",
          "sLast":     "Último",
          "sNext":     "Siguiente",
          "sPrevious": "Anterior"
  },
  "oAria": {
          "sSortAscending":  ": Activar para ordenar la columna de manera ascendente",
          "sSortDescending": ": Activar para ordenar la columna de manera descendente"
  }
}
var table;
function listar_documentos_admin(){
    var tipo_usuario  = $("#txt_tipousuario").val();
    var txtidarea     = $("#txtidarea_principal").val();
    var combo_estado  = $("#combo_estado").val();
    if (tipo_usuario=="ADMINISTRADOR") {
        txtidarea = "%";
    }
    table = $("#tabla_documento").DataTable({
        "ordering":true,   
        "pageLength":10,
        "order":[[ 0, 'desc' ]],
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/documento/controlador_documento_listar.php",
            data:{
                txtidarea:txtidarea,
                combo_estado:combo_estado,
                validacion:''
            }
        },
        "columns":[
            {"data":"doc_fecharegistro2",visible:false},
            {"data":"documento_id"},
            {"data":"tipodo_descripcion"},
            {"data":"doc_dniremitente"},       
            {"data":"empleado"},
            {"defaultContent":"<button style='font-size:13px;' type='button' class='ver_datosdocumento btn btn-sm btn-danger'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
            {"defaultContent":"<button style='font-size:13px;' type='button' class='ver_datosseguimiento btn btn-sm btn-warning'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
            {"data":"origen_nombre"},
            {"data":"area_nombre"},
            {"data":"doc_estatus",
                render: function (data, type, row ) {
                    if (data=='PENDIENTE') {
                      return "<span class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                    }
                    if (data=='RECHAZADO') {
                      return "<span class='badge badge-danger m-r-5 m-b-5'>"+data+"</span>";
                    }
                    if (data=='ACEPTADO') {
                      return "<span class='badge badge-success m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='DERIVADO') {
                      return "<span style='background-color: #8900B0;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='FINALIZADO') {
                      return "<span style='background-color: black;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                }
            },
            {"data":"doc_estatus",
                render: function (data, type, row ) {
                    return "<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>"+
                            "&nbsp;<button style='font-size:13px;' type='button' class='editar_tramite btn btn-sm btn-success'><span><i class='fa fa-pen-alt' aria-hidden='true'></i></span></button>";
                }
            },
          ],
        "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
            $($(nRow).find("td")[0]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('font-weight', 'bold' );
            $($(nRow).find("td")[1]).css('text-align', 'center' );
            $($(nRow).find("td")[1]).css('font-weight', 'bold' );
            $($(nRow).find("td")[1]).css('font-size', '12px');
            $($(nRow).find("td")[4]).css('text-align', 'left' );
            $($(nRow).find("td")[5]).css('text-align', 'center' );
            $($(nRow).find("td")[6]).css('text-align', 'left' );
            $($(nRow).find("td")[7]).css('text-align', 'left' );
            $($(nRow).find("td")[8]).css('text-align', 'center' );
            $($(nRow).find("td")[9]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[1]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[2]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('text-align', 'left' );
            $($(nRow).find("td")[3]).css('font-size', '12px');
            $($(nRow).find("td")[5]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[6]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[7]).css('font-size', '12px');
            $($(nRow).find("td")[7]).css('word-wrap', 'break-word' );
         },
        "language":idioma_espanol,
         select: true
    });
}

$('#tabla_documento').on('click','.editar_tramite',function(){
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
    $('#modal_editar_tramite').modal({backdrop: 'static', keyboard: false})
    $("#modal_editar_tramite").modal("show");
    buscar_tramites(data.documento_id);
});
function listar_documentos_enviados(){
    var tipo_usuario  = $("#txt_tipousuario").val();
    var txtidarea     = $("#txtidarea_principal").val();
    var combo_estado  = $("#combo_estado").val();
    if (tipo_usuario=="Administrador") {
        txtidarea = "%";
    }
    table = $("#tabla_documento").DataTable({
        "ordering":true,   
        "pageLength":10,
        "order":[[ 0, 'desc' ]],
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/documento/controlador_documento_listar.php",
            data:{
                txtidarea:txtidarea,
                combo_estado:combo_estado,
                validacion:''
            }
        },
        "columns":[
            {"data":"doc_fecharegistro2",visible:false},
            {"data":"documento_id"},
            {"data":"doc_nrodocumento"},
            {"data":"tipodo_descripcion"},
            {"data":"doc_dniremitente"},       
            {"data":"empleado"},
           // {"defaultContent":"<button style='font-size:13px;' type='button' class='ver_remitente btn btn-sm btn-primary'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
            {"defaultContent":"<button style='font-size:13px;' type='button' class='ver_datosdocumento btn btn-sm btn-danger'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
            {"defaultContent":"<button style='font-size:13px;' type='button' class='ver_datosseguimiento btn btn-sm btn-warning'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
            {"data":"origen_nombre"},
            {"data":"area_nombre"},
            {"data":"doc_estatus",
                render: function (data, type, row ) {
                    if (data=='PENDIENTE') {
                      return "<span class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                    }
                    if (data=='RECHAZADO') {
                      return "<span class='badge badge-danger m-r-5 m-b-5'>"+data+"</span>";
                    }
                    if (data=='ACEPTADO') {
                      return "<span class='badge badge-success m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='DERIVADO') {
                      return "<span style='background-color: #8900B0;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='FINALIZADO') {
                      return "<span style='background-color: black;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                }
            },
            {"defaultContent":"<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>"},
            //{"defaultContent":"<button style='font-size:13px;' title='Derivar Documento' type='button' class='ver_derivar btn btn-sm btn bg-gradient-orange'><span><i class='fa fa-share-square' style='color:white;' aria-hidden='true'></i></span></button>"}
          ],
        "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
            $($(nRow).find("td")[0]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('font-weight', 'bold' );
            $($(nRow).find("td")[1]).css('text-align', 'center' );
            $($(nRow).find("td")[1]).css('font-weight', 'bold' );
            $($(nRow).find("td")[4]).css('text-align', 'left' );
            $($(nRow).find("td")[5]).css('text-align', 'center' );
            $($(nRow).find("td")[6]).css('text-align', 'center' );
            $($(nRow).find("td")[7]).css('text-align', 'left' );
            $($(nRow).find("td")[8]).css('text-align', 'left' );
            $($(nRow).find("td")[9]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[1]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[2]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[5]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[6]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[7]).css('word-wrap', 'break-word' );
         },
        "language":idioma_espanol,
         select: true
    });
}
function verificar_sesion() {
    var inicio = $("#txt_tipousuario").val();
    if (inicio!="" ) {
    }else{
        sesion();
    }
}
$('#tabla_documento').on('click','.ver_datosdocumento',function(){
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
    txt_idseguimiento =  data.documento_id,
    cmb_tipodocumento_ver =  data.tipodo_descripcion,
    txt_nrodocumentos_ver =  data.doc_nrodocumento,
    txt_folios_ver        =  data.doc_folio,
    txt_archivo           = data.doc_archivo,
    txt_archivo_respuesta = data.doc_archivo_respuesta,
    txtdni       =  data.doc_dniremitente,
    txtcelular   =  data.doc_celularremitente,
    txtemail     =  data.doc_emailremitente,
    txtdireccion =  data.doc_direccionremitente,
    txtruc       =  data.doc_ruc,
    txtempresa   =  data.doc_empresa,
    txtrepresentacion =  data.doc_representacion,
    txtdatos     =  data.empleado
    txt_tipodocumento = data.tipodocumento_id,
    txt_estado = data.doc_estatus,
    txt_asunto_ver        =  data.doc_asunto;
    txtcargo     =  data.doc_cargoremitente,
    verificar_sesion();
    $(".form-control").val("");
    var formato = txt_archivo.split(".");
    var formato_respuesta = txt_archivo_respuesta.split(".");
    var cadena_formato = "";
    var cadena_formato_respuesta = "";
    if (formato[1]=="png" || formato[1]=="jpg" || formato[1]=="jpeg" || formato[1]=="PNG" || formato[1]=="JPG" || formato[1]=="JPEG") {
        cadena_formato+= '<i style="color:green" class="fas fa-photo-video"></i>';
    }
    if (formato[1]=="xlsx" || formato[1]=="xls" || formato[1]=="XLSX" || formato[1]=="XLS") {
        cadena_formato+= '<i style="color:green" class="fa fa-file-excel"></i>';
    }
    if (formato[1]=="zip" || formato[1]=="rar" || formato[1]=="ZIP" || formato[1]=="RAR") {
        cadena_formato+= '<i style="color:#9B0000;" class="fa fa-file-archive"></i>';
    }
    if (formato[1]=="docx" || formato[1]=="DOCX") {
        cadena_formato+= '<i style="color:#0072FF;" class="fa fa-file-word"></i>';
    }
    if (formato[1]=="pdf" || formato[1]=="PDF") {
        cadena_formato+= '<i style="color:#9B0000;" class="fas fa-file-pdf"></i>';
    }
    if (formato_respuesta[1]=="pdf" || formato_respuesta[1]=="PDF") {
        cadena_formato_respuesta+= '<i style="color:#9B0000;" class="fas fa-file-pdf"></i>';
    }
    if (formato_respuesta[1]=="png" || formato_respuesta[1]=="jpg" || formato_respuesta[1]=="jpeg" || formato_respuesta[1]=="PNG" || formato_respuesta[1]=="JPG" || formato_respuesta[1]=="JPEG") {
        cadena_formato_respuesta+= '<i style="color:green" class="fas fa-photo-video"></i>';
    }
    if (formato_respuesta[1]=="xlsx" || formato_respuesta[1]=="xls" || formato_respuesta[1]=="XLSX" || formato_respuesta[1]=="XLS") {
        cadena_formato_respuesta+= '<i style="color:green" class="fa fa-file-excel"></i>';
    }
    if (formato_respuesta[1]=="zip" || formato_respuesta[1]=="rar" || formato_respuesta[1]=="ZIP" || formato_respuesta[1]=="RAR") {
        cadena_formato_respuesta+= '<i style="color:#9B0000;" class="fa fa-file-archive"></i>';
    }
    if (formato_respuesta[1]=="docx" || formato_respuesta[1]=="DOCX") {
        cadena_formato_respuesta+= '<i style="color:#0072FF;" class="fa fa-file-word"></i>';
    }
    if (txt_archivo!="") {
        var cadena = "";
        if (txt_estado!='FINALIZADO') {
            if (formato[1]=="pdf" || formato[1]=="PDF") {
                //cadena =  '<object data="documento/'+txt_archivo+'"#zoom=100" type="application/pdf" style="width: 100%; height: 50%; min-height: 350px;">';
            }else{
                if (formato[1]=="png" || formato[1]=="jpg" || formato[1]=="jpeg" || formato[1]=="PNG" || formato[1]=="JPG" || formato[1]=="JPEG") {
                    cadena = '<div style="text-align: center;" align="center"><a  name="'+txt_archivo+"*"+formato[1]+'" style="cursor:pointer" onclick="abrirarchivo(this)"><img src="documento/'+txt_archivo+'" style="width:50%;height:auto;text-align:center"><a><div>';
                }else{
                    cadena += cadena_formato;
                    cadena += '<a style="cursor:pointer" name="'+txt_archivo+"*"+formato[1]+'" onclick="abrirarchivo(this)">&nbsp;&nbsp;Descargar archivo</a>';                
                }
            }
        }else{
            //cadena += cadena_formato;
            //cadena += '<a style="cursor:pointer" name="'+txt_archivo+"*"+formato[1]+'" onclick="abrirarchivo(this)">&nbsp;&nbsp;Clic aqu&iacute; para Descargar el archivo Principal</a><br>';
            if (txt_archivo_respuesta!="") {
                cadena += cadena_formato_respuesta;
                cadena += '<a style="cursor:pointer" name="'+txt_archivo_respuesta+"*"+formato[1]+'" onclick="abrirarchivo(this)">&nbsp;&nbsp;Clic aqu&iacute; para Descargar el archivo de Respuesta</a>';
            }else{
                cadena += '<b style="font-size:20px;color:#9B0000">- </b><a style="cursor:pointer" >&nbsp;&nbsp;Archivo de Respuesta (La Unidad que finalizo el tramite no anexo un documento)</a><br>';
            }
            //cadena += cadena_formato_respuesta;
            //cadena += '<a style="cursor:pointer" name="'+txt_archivo_respuesta+"*"+formato[1]+'" onclick="abrirarchivo(this)">&nbsp;&nbsp;Descargar archivo de Respuesta</a>';
        }
        $("#div_archivo").html(cadena);
    }else{
        var cadena = "";
            //cadena += cadena_formato;
        if (txt_estado=='FINALIZADO') {
            //cadena += '<b style="font-size:20px;color:#9B0000">- </b><a style="cursor:pointer" >&nbsp;&nbsp;Archivo Principal (El remitente no anexo un documento)</a><br>';
            if (txt_archivo_respuesta!="") {
                cadena += cadena_formato_respuesta;
                cadena += '<a style="cursor:pointer" name="'+txt_archivo_respuesta+"*"+formato[1]+'" onclick="abrirarchivo(this)">&nbsp;&nbsp;Clic aqu&iacute; para Descargar el archivo de Respuesta</a>';
            }else{
                cadena += '<b style="font-size:20px;color:#9B0000">- </b><a style="cursor:pointer" >&nbsp;&nbsp;Archivo de Respuesta (La Unidad que finalizo el tramite no anexo un documento)</a><br>';
            }
        }else{
            //cadena += '<b style="font-size:20px;color:#9B0000">- </b><a style="cursor:pointer" >&nbsp;&nbsp;Archivo Principal (El remitente no anexo un documento)</a><br>';
        }
        //var cadena =  '<br><br><br><br><br><br><br><br><br><br><label>NO EXISTE ARCHIVO</label><br><br><br><br><br><br><br>';
        $("#div_archivo").html(cadena);
    } 
    $('#lb_idseguimiento').html(txt_idseguimiento);
    $('#lb_estado').html(txt_estado);
    $('#cmb_tipodocumento_ver').html("<option>"+cmb_tipodocumento_ver+"</option>");
    $('#txt_nrodocumentos_ver').val(txt_nrodocumentos_ver);
    $("#txt_folios_ver").val(txt_folios_ver);
    $("#txt_asunto_ver").val(txt_asunto_ver);
    $("#txtdni").val(txtdni);
    $("#txtdatos").val(txtdatos);
    $("#txtcelular").val(txtcelular);
    $("#txtemail").val(txtemail);
    $("#txt_direccion").val(txtdireccion);
    $("#txt_ruc").val(txtruc);
    $("#txt_empresa").val(txtempresa);
    $("#txtcargo").val(txtcargo);
    if (txtrepresentacion=="A Nombre Propio") {
        document.getElementById('div_juridico').style.display = 'none';
        $('#rad_representacion1').prop('checked', true);
    }
    if (txtrepresentacion=="A otra Persona Natural") {
        document.getElementById('div_juridico').style.display = 'none';
        $('#rad_representacion2').prop('checked', true);
    }
    if (txtrepresentacion=="Persona Jurídica") {
        document.getElementById('div_juridico').style.display = 'block';
        $('#rad_representacion3').prop('checked', true);
    }
    traer_requisitos_info(txt_tipodocumento);
    listar_anexos_principales(txt_idseguimiento);
    $('#modal_ver_documento').modal({backdrop: 'static', keyboard: false})
    $("#modal_ver_documento").modal("show");
});
function traer_requisitos_info(idtipodocumento){
    $.ajax({
        url:'../controlador/requisito/controlador_traer_requisitos.php',
        type:'POST',
        data:{
            cmb_tipodocumento:idtipodocumento,
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);
        if (data.length > 0) {
            var cadena = "<table style='width:100%'><tr>";
            let cont=3;
            for (var i = 0; i < data.length; i++) {
                cadena += "<td  style='width:33.33%;border: 0px solid black;padding-left:10px;padding-right:10px;text-align:justify'><b style='color:black;font-size:18px'> - </b> "+data[i][0]+"<br></td>";

                if ((i+1)==cont) {
                    cadena += "</tr>";
                    cont=cont+3;
                }
            }

            cadena += '</table>';
            $("#div_requisitos").html(cadena);
        }
        else{
            var cadena = "NO NECESITA REQUISITOS";
            $("#div_requisitos").html(cadena);
        }
    })
}
function abrirarchivo(archivo){
    var datos_split = archivo.name;
    var datos = datos_split.split("*");
    //alert(datos[0]);
    //window.open("documento/"+archivo); 
    //window.open("REPORTE/excel/generar_excel_checker.php?idempresa="+idempresa+"&origen="+origen
    window.open("documento/descargar.php?file="+datos[0]+"&extension="+datos[1]); 
    //href="download.php?file=fichero.png"
}
$('#tabla_documento').on('click','.ver_derivar',function(){
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
    verificar_sesion();
    area_id          =  data.area_id,
    doc_nrodocumento =  data.doc_nrodocumento,
    area_nombre      =  data.area_nombre,
    movimiento_id    =  data.movimiento_id,
    txt_iddocumento  =  data.documento_id,
    cargo_nombre      =  data.cargo_nombre,
    cargo_id         =  data.cargo_id;

    // combo_area_derivar(area_id);
    combo_direccion_derivar();
    // combo_cargo_derivar(area_id);
    $("#txt_descripcion_derivar").val("");
    $('#txt_descripcion_derivar').removeClass("is-invalid").removeClass("is-valid");
    $('#txt_iddocumento_derivar').val(txt_iddocumento);
    $('#txt_area_origen_derivar').val(area_nombre);
    $('#txt_cargo_origen_derivar').val(cargo_nombre);
    $('#txt_idmovimiento_derivar').val(movimiento_id);
    $('#txt_idarea_derivar').val(area_id);
    $('#txt_idcargo_derivar').val(cargo_id);
    $('#lb_nrodocumento_derivar').html(txt_iddocumento);
    var f = new Date();
    var mes = (f.getMonth() +1);
    var mes_nuevo = "";
    if (mes<10) {
        mes_nuevo = "0"+mes;
    }else{
        mes_nuevo = mes;
    }
    var dia = f.getDate() ;
    var dia_nuevo = "";
    if (dia<10) {
        dia_nuevo = "0"+dia;
    }else{
        dia_nuevo = dia;
    }
    $("#txtformato").val("");
    $("#txt_archivo").val("");
    $("#lb_archivo").html("Seleccionar Archivo");
    //var elem = document.getElementById("myBar");  
      //  elem.style.width = '0%'; 
    $("#myBar").css("width", "0");
    $("#combo_estatus_derivar").val("DERIVADO").trigger("change");
    $("#txt_fecharegistro").val(dia_nuevo + "/" + mes_nuevo + "/" + f.getFullYear());
     // Aplicar la lógica para el usuario principal
     function aplicarLogicaUsuario() {
        var usuarioPrincipal = document.getElementById('txtidusuario_principal_usuario');
        if (usuarioPrincipal && usuarioPrincipal.value === '2') {
            document.getElementById('txt_direccion_cod_derivar').value = '1';
            document.getElementById('txt_area_cod_derivar').value = '2';
            document.getElementById('txt_cargo_cod_derivar').value = '3';
            
            var selects = ['cb_direccion_derivar', 'cmb_area_derivar', 'cmb_cargo_derivar'];
            selects.forEach(function(id) {
                var select = document.getElementById(id);
                if (select) {
                    select.disabled = true;
                    select.classList.add('readonly-select');
                }
            });
        }
    }

    // Ejecutar la lógica del usuario principal
    aplicarLogicaUsuario();


    $('#modal_registrar_derivar').modal({backdrop: 'static', keyboard: false})
    $("#modal_registrar_derivar").modal("show");

});
$('#tabla_documento').on('click','.ver_datosseguimiento',function(){
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
    txt_iddocumento =  data.documento_id;
    $("#txt_nroseguimiento").html(txt_iddocumento);
    verificar_sesion();
    listar_seguimiento(txt_iddocumento); 
    $("#txtidseguimiento_tramite").val(data.documento_id);   
    $('#modal_datos_seguimiento').modal({backdrop: 'static', keyboard: false})
    $("#modal_datos_seguimiento").modal("show");
});
function ProcesarDatosTest() {
    $('#modal_procesar_datos').modal({backdrop: 'static', keyboard: false})
    $("#modal_procesar_datos").modal('show');
    var elem = document.getElementById("myBar");   
    var width = 10;
    var id = setInterval(frame, 200);
    function frame() {
      if (width >= 100) {
        clearInterval(id);                   
        $("#modal_procesar_datos").modal('hide');
      } else {
        width++; 
        elem.style.width = width + '%'; 
          elem.innerHTML = "Procesando cuestionario... " + width * 1  + '%';
      }
    } 
}


function derivar_finalizar_tramite() {
    verificar_sesion();
    document.getElementById('div_progress').style.display = 'block';
    var txt_iddocumento   = $("#txt_iddocumento_derivar").val();
    var txt_idareaactual  = $("#txt_idarea_derivar").val();
    var txt_idareadestino = $("#cmb_area_derivar").val();
    var txt_descripcion   = $("#txt_descripcion_derivar").val();
    var txt_estado        = $("#combo_estatus_derivar").val();
    var txt_idusuario     = $("#txtidusuario_principal_usuario").val();
    var txt_idmovimiento  = $("#txt_idmovimiento_derivar").val();
    var txtformato        = $("#txtformato").val();
    var txt_ruta          = $("#txt_ruta").val();
    var idusuario         = $("#cmb_cargo_derivar").val();
    var postID            = $("#postID").val();
    let check_firma = '';
    if( $('#txt_anexar').is(':checked') ) {
        check_firma = "SI";
    }else{
        check_firma = "NO";
    }
    if (txt_descripcion.length==0) {
        Boolean($("#txt_descripcion_derivar").val().length>0) ? $("#txt_descripcion_derivar").removeClass('is-invalid').addClass("is-valid") : $("#txt_descripcion_derivar").removeClass('is-valid').addClass("is-invalid"); 
        Swal.fire("Mensaje de Advertencia","Porfavor llene los campos vacios (*)","warning");
        var form = document.getElementById("form_derivar_finalizar_tramite");
        form.onsubmit = function(e){
            e.preventDefault();
        }
        return false;
    }

    if (txtformato.length > 0) {
        //if (txt_estado == "DERIVADO") {
            //$('#modal_procesar_datos').modal({backdrop: 'static', keyboard: false})
            //$("#modal_procesar_datos").modal('show');
            var cadena = "";
            cadena+='<div class="progress"  style="height: 30px;">'+
                        '<div class="progress-bar bg-primary progress-bar-striped" id="myBar" style="width: 0%;font-weight: bold;font-size: 15px" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" >'+
                          '<span class="sr-only">40% Complete (success)</span>'+
                          '<div class="progress-bar progress-bar-primary progress-bar-striped" id="">'+
                          '</div>'+
                       '</div>'+
                    '</div>  ';
            $("#div_cadena_progress").html(cadena);
            var elem = document.getElementById("myBar");
            var width = 0;
            var id = setInterval(frame, 200);

            function frame() {
                if (width >= 100) {
                    clearInterval(id);
                    $("#modal_procesar_datos").modal('hide');
                } else {
                    if (width<99) {
                        width++;
                    }
                }
            }
        //}
        var form_data = new FormData();
        form_data.append("txt_archivo", $('#txt_archivo')[0].files[0]);
        form_data.append("txt_iddocumento_derivar", txt_iddocumento);
        form_data.append("txt_idarea_derivar", txt_idareaactual);
        form_data.append("combo_area_derivar", txt_idareadestino);
        form_data.append("txt_descripcion_derivar", txt_descripcion);
        form_data.append("combo_estatus_derivar", txt_estado);
        form_data.append("txtidusuario_derivar", txt_idusuario);
        form_data.append("txt_idmovimiento_derivar", txt_idmovimiento);
        form_data.append("txt_ruta", txt_ruta);
        form_data.append("txtformato", txtformato);

        form_data.append("postID", postID);
        form_data.append("validacion", "");
        form_data.append("check_firma", check_firma);
        form_data.append("idusuario", idusuario);
        $("#btn_subir").attr("disabled", true);
        Swal.fire({
            type: 'success',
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
            url: '../controlador/documento/controlador_derivar_finalizar_registro_con_archivo.php',
            type: 'POST',
            contentType: false,
            processData: false,
            data: form_data,
            xhr: function() {
              var xhr = new window.XMLHttpRequest();

              xhr.upload.addEventListener("progress", function(evt) {
                if (evt.lengthComputable) {
                  var percentComplete = evt.loaded / evt.total;
                  percentComplete = parseInt(percentComplete * 100);
                  console.log(percentComplete);
                  var elem = document.getElementById("myBar"); 
                  //elem.style.width = percentComplete + '%';
                  //elem.innerHTML = ""+ percentComplete +"%";
                  if (percentComplete<100) {
                    elem.style.width = percentComplete + '%';
                    elem.innerHTML = ""+ percentComplete +"%";
                  }
                  //$("#xprogress").html("Progreso: "+ percentComplete +"%");
                  if (percentComplete === 100) {
                  }
                }
              }, false);

              return xhr;
            }
            //beforeSend: function() {$('#ads_txt_add_loading').html('Procesando anuncio...')}
        }).always(function (){
            //$("#ads_txt_add_loading").html('')
        }).done(function (resp) {
            $("#btn_subir").attr("disabled", false);
            $('body').css('padding-right', '0');
            $("#modal_procesar_datos").modal('hide');
            document.querySelector('body').classList.remove('modal-open');
            $(".modal-backdrop").remove();
            document.getElementById('div_progress').style.display = 'none';
            if (resp != 10) {
                if (resp != 0) {
                    //if (txt_estado == "DERIVADO") {
                        $("#modal_procesar_datos").modal('hide');
                    //}
                    if (resp == 1) {
                        $("#txt_archivo_comprobante").val("");
                        $("#modal_procesar_datos").modal('hide');
                        if (txt_estado == "FINALIZADO") {
                            Swal.fire({
                                title: "Mensaje de Confirmaci\u00F3n",
                                html: "Datos correctamente registrados, <b>el documento fue " + txt_estado + " con &eacute;xito</b><br><b style='color:#9B0000'>¿Deseas notificar al remitente, enviandole el archivo Anexado?</b>",
                                type: "success",
                                showCancelButton: true,
                                confirmButtonColor: '#3085d6',
                                cancelButtonColor: '#d33',
                                confirmButtonText: "<b>SI</b>",
                                cancelButtonText: "<b>NO</b>"
                            })
                            .then((willDelete) => {
                                if (willDelete.value) {
                                    //Swal.fire("Mensaje de Advertencia","Opci&oacute;n bloqueada para la demo","warning");
                                    //return;
                                    EnviarMensajeCorreoRegistro_finalizar(txt_iddocumento);
                                    Swal.fire("Mensaje de Aviso","Notificaci&oacute;n enviada con &eacute;xito","success")
                                    .then((value) => {
                                        $('.form-control').removeClass("is-invalid").removeClass("is-valid");
                                        $('.form-control').val("");
                                        $("#modal_procesar_datos").modal('hide');
                                        traer_idunico_interno();
                                        var tipousuario = $("#txt_tipousuario").val();
                                        if (tipousuario == "Administrador") {
                                            listar_documentos_admin();
                                        } else {
                                            listar_documentos_secre();
                                        }
                                        $("#txtformato").val("");
                                        $("#txt_archivo").val("");
                                        $("#lb_archivo").html("Seleccionar Archivo");
                                        $("#modal_registrar_derivar").modal('hide');
                                    });
                                }else{
                                    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
                                    $('.form-control').val("");
                                    $("#modal_procesar_datos").modal('hide');
                                    traer_idunico_interno();
                                    var tipousuario = $("#txt_tipousuario").val();
                                    if (tipousuario == "Administrador") {
                                        listar_documentos_admin();
                                    } else {
                                        listar_documentos_secre();
                                    }
                                    $("#txtformato").val("");
                                    $("#txt_archivo").val("");
                                    $("#lb_archivo").html("Seleccionar Archivo");
                                    $("#modal_registrar_derivar").modal('hide');
                                }
                            });
                        }else{
                            Swal.fire("Mensaje de Confirmaci\u00F3n", "Datos correctamente registrados, <b>el documento fue " + txt_estado + " con &eacute;xito</b>", "success")
                            .then((value) => {
                                $('.form-control').removeClass("is-invalid").removeClass("is-valid");
                                $('.form-control').val("");
                                $("#modal_procesar_datos").modal('hide');
                                traer_idunico_interno();
                                var tipousuario = $("#txt_tipousuario").val();
                                if (tipousuario == "Administrador") {
                                    listar_documentos_admin();
                                } else {
                                    listar_documentos_secre();
                                }
                                $("#txtformato").val("");
                                $("#txt_archivo").val("");
                                $("#lb_archivo").html("Seleccionar Archivo");
                                $("#modal_registrar_derivar").modal('hide');
                            });
                        }
                    }
                } else {
                    $("#modal_procesar_datos").modal('hide');
                    Swal.fire("Mensaje de Error", "Lo sentimos no se pudo completar el registro", "error");
                    traer_idunico_interno();
                }
            }
        })
    } else {
        $("#btn_subir").attr("disabled",true);
        var postID = $("#postID").val();
        $.ajax({
            url:'../controlador/documento/controlador_derivar_finalizar_registro.php',
            type:'POST',
            data:{
                txt_iddocumento:txt_iddocumento,
                txt_idareaactual:txt_idareaactual,
                txt_idareadestino:txt_idareadestino,
                txt_descripcion:txt_descripcion,
                txt_estado:txt_estado,
                txt_idusuario:txt_idusuario,
                txt_idmovimiento:txt_idmovimiento,
                postID:postID,
                idusuario:idusuario,
                validacion:''
            }
        })
        .done(function(resp){
            if (resp!=10) {
                if (resp > 0) {
                    if (txt_estado == "FINALIZADO") {
                            Swal.fire({
                                title: "Mensaje de Confirmaci\u00F3n",
                                html: "Datos correctamente registrados, <b>el documento fue " + txt_estado + " con &eacute;xito</b><br><b style='color:#9B0000'>¿Deseas notificar al remitente, enviandole el archivo Anexado?</b>",
                                type: "success",
                                showCancelButton: true,
                                confirmButtonColor: '#3085d6',
                                cancelButtonColor: '#d33',
                                confirmButtonText: "<b>SI</b>",
                                cancelButtonText: "<b>NO</b>"
                            })
                            .then((willDelete) => {
                                if (willDelete.value) {
                                    EnviarMensajeCorreoRegistro_finalizar(txt_iddocumento);
                                    //Swal.fire("Mensaje de Advertencia","Opci&oacute;n bloqueada para la demo","warning");
                                    //return;
                                    Swal.fire("Mensaje de Aviso","Notificaci&oacute;n enviada con &eacute;xito","success")
                                    .then((value) => {
                                        $('.form-control').removeClass("is-invalid").removeClass("is-valid");
                                        $('.form-control').val("");
                                        $("#modal_procesar_datos").modal('hide');
                                        traer_idunico_interno();
                                        var tipousuario = $("#txt_tipousuario").val();
                                        if (tipousuario == "Administrador") {
                                            listar_documentos_admin();
                                        } else {
                                            listar_documentos_secre();
                                        }
                                        $("#txtformato").val("");
                                        $("#txt_archivo").val("");
                                        $("#lb_archivo").html("Seleccionar Archivo");
                                        $("#modal_registrar_derivar").modal('hide');
                                    });
                                }else{
                                    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
                                    $('.form-control').val("");
                                    $("#modal_procesar_datos").modal('hide');
                                    traer_idunico_interno();
                                    var tipousuario = $("#txt_tipousuario").val();
                                    if (tipousuario == "Administrador") {
                                        listar_documentos_admin();
                                    } else {
                                        listar_documentos_secre();
                                    }
                                    $("#txtformato").val("");
                                    $("#txt_archivo").val("");
                                    $("#lb_archivo").html("Seleccionar Archivo");
                                    $("#modal_registrar_derivar").modal('hide');
                                }
                            });
                        }else{
                            Swal.fire("Mensaje de Confirmaci\u00F3n", "Datos correctamente registrados, <b>el documento fue " + txt_estado + " con &eacute;xito</b>", "success")
                            .then((value) => {
                                $('.form-control').removeClass("is-invalid").removeClass("is-valid");
                                $('.form-control').val("");
                                $("#modal_procesar_datos").modal('hide');
                                traer_idunico_interno();
                                var tipousuario = $("#txt_tipousuario").val();
                                if (tipousuario == "Administrador") {
                                    listar_documentos_admin();
                                } else {
                                    listar_documentos_secre();
                                }
                                $("#txtformato").val("");
                                $("#txt_archivo").val("");
                                $("#lb_archivo").html("Seleccionar Archivo");
                                $("#modal_registrar_derivar").modal('hide');
                            });
                        }
                }else{
                  Swal.fire("Mensaje de Error","Lo sentimos, no se pudo completar el registro","error")
                }
            }
            $("#btn_subir").attr("disabled",false);
        })
    }
}
function EnviarMensajeCorreoRegistro_finalizar(id_seguimiento) {
    $.ajax({
        url:'../controlador/documento/controlador_enviar_mensaje_finalizacion.php',
        type:'POST',
        data:{
            id_seguimiento:id_seguimiento
        }
    })
    .done(function(resp){
    })
}
function notificar_remitente() {
    var ndocumento  = document.getElementById("lb_iddocumento_2").innerHTML;
    Swal.fire({
        title: "Mensaje de Advertencia",
        html: " <b>¿Seguro que desea notificar al remitente, enviandole el archivo Anexado?</b></b>",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: "<b>SI</b>",
        cancelButtonText: "<b>NO</b>"
    })
    .then((willDelete) => {
        if (willDelete.value) {
            EnviarMensajeCorreoRegistro_finalizar(ndocumento);
            Swal.fire("Mensaje de Aviso","Notificaci&oacute;n enviada con &eacute;xito","success")
            .then((value) => {
            });
        }
    });
}
function combo_direccion_derivar(){
	$.ajax({
		url:'../controlador/direccion2/controlador_combo_direccion_listar.php',
		type:'POST',
		data:{
			validacion:''
		}
	})
    .done(function(resp) {
		var data = JSON.parse(resp);
  
		if (data.length > 0) {
		  var cadena = "";
		  for (var i = 0; i < data.length; i++) {
			cadena += "<option value='" + data[i][0] + "'>" + data[i][1] + "</option>";
		  }
		  $("#cb_direccion_derivar").html(cadena);
  
		  // Mostrar datos del primer elemento en los inputs al cargar la página
		  var primeraDireccion = data[0];
		  $("#txt_direccion_cod_derivar").val(primeraDireccion.direccion_cod);
  
		  // Llamar combo_area con el id de la primera dirección
		  combo_area_derivar(primeraDireccion.direccion_cod);
  
		  // Actualizar datos al cambiar la selección de la dirección
		  $("#cb_direccion_derivar").change(function() {
			var direccionSeleccionada = $(this).val();
			var direccion = data.find(function(direccion) {
			  return direccion.direccion_cod == direccionSeleccionada;
			});
			// Mostrar en inputs de solo lectura
			$("#txt_direccion_cod_derivar").val(direccion.direccion_cod);
			combo_area_derivar(direccion.direccion_cod);
		  });
		} else {
		  var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
		  $("#cb_direccion_derivar").html(cadena);
		}
	  });
	
}
function combo_area_derivar(iddireccion) {
    var iddireccion = $("#txt_direccion_cod_derivar").val();
    $.ajax({
        url: '../controlador/usuario/controlador_combo_area_listar.php',
        type: 'POST',
        data: {
            validacion: '',
            iddireccion: iddireccion
        }
    })
    .done(function(resp) {
        var data = JSON.parse(resp);

        if (data.length > 0) {
            var cadena = "";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i].area_cod + "'>" + data[i].area_nombre + "</option>";
            }
            $("#cmb_area_derivar").html(cadena);

            // Mostrar datos del primer elemento en los inputs al cargar la página
            var primerarea = data[0];
            $("#txt_area_cod_derivar").val(primerarea.area_cod);

            // Llamar combo_cargo_derivar con el id de la primera área
            combo_cargo_derivar(primerarea.area_cod);

            // Actualizar datos al cambiar la selección del área
            $("#cmb_area_derivar").change(function() {
                var areaSeleccionada = $(this).val();
                var area = data.find(function(area) {
                    return area.area_cod == areaSeleccionada;
                });
                
                if (area) {
                    // Mostrar en inputs de solo lectura
                    $("#txt_area_cod_derivar").val(area.area_cod);
                    combo_cargo_derivar(area.area_cod);
                }
            });
        } else {
            var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_area_derivar").html(cadena);
        }
    });
}

function combo_cargo_derivar(idunidad){
	var idunidad_id = $("#txt_area_cod_derivar").val();
    var idusuario = $("#txtidusuario_principal_usuario").val();
	$.ajax({
		url: '../controlador/documento/controlador_combo_usuario_area_derivar_listar.php',
		type:'POST',
		data:{
			validacion:'',
			idunidad_id : idunidad_id,
            idusuario : idusuario
		}
	})
	.done(function(resp){
		var data = JSON.parse(resp);

		if (data.length > 0) {
			cadena = "";
			for (var i = 0; i < data.length; i++) {
				cadena += "<option value='"+data[i][0]+"'>"+data[i][2]+"</option>";
			}
			$("#cmb_cargo_derivar").html(cadena);
            // Mostrar datos del primer elemento en los inputs al cargar la página
			var primerCargo = data[0];
			$("#txt_cargo_cod_derivar").val(primerCargo.cargo_id);
			// Actualizar datos al cambiar la selección del empleado
			$("#cmb_cargo_derivar").change(function() {
				var CargoSeleccionado = $(this).val ();
				var cargo = data.find(function(cargo){
					return cargo.cargo_id == CargoSeleccionado;
				});
				// Mostrar en inputs de solo lectura
				$("#txt_cargo_cod_derivar").val(cargo.cargo_id);
			});
		}
		else{
			var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
			$("#cmb_cargo_derivar").html(cadena);
		}
	})
	
}
// function combo_area_derivar(area_id){
//     $.ajax({
//         url:'../controlador/documento/controlador_combo_area_derivar_listar.php',
//         type:'POST',
//         data:{
//             area_id:area_id,
//             validacion:''
//         }
//     })
//     .done(function(resp){
//         var data = JSON.parse(resp);

//         if (data.length > 0) {
//             cadena = "<option value=''>Seleccionar Area</option>";
//             for (var i = 0; i < data.length; i++) {
//                 cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
//             }
//             $("#combo_area_derivar").html(cadena);
//             let id = $("#combo_area_derivar").val();
//             combo_usuario_area_derivar(id);
//         }
//         else{
//             var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
//             $("#combo_area_derivar").html(cadena);
//         }
//     })
// }
function combo_usuario_area_derivar(area_id){
    $.ajax({
        url:'../controlador/documento/controlador_combo_usuario_area_derivar_listar.php',
        type:'POST',
        data:{
            area_id:area_id,
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);

        if (data.length > 0) {
            cadena = "";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='"+data[i][0]+"'>Usuario: "+data[i][1]+" - Cargo:  "+data[i][2]+" </option>";
            }
            $("#combo_area_usuario_derivar").html(cadena);
        }
        else{
            var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
            $("#combo_area_usuario_derivar").html(cadena);
        }
    })
}

var table2;
function listar_seguimiento(idseguimiento){
    table2 = $("#tabla_documento_seguimiento").DataTable({
        "ordering":false,   
        "pageLength":10,
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/documento/controlador_documento_seguimiento_listar.php",
            data:{
                idseguimiento:idseguimiento,
                validacion:''
            }
        },
        "columns":[
            {"defaultContent":""},
            {"data":"area_nombre"},
            {"data":"cargo_nombre"},
            {"data":"fecharegistro"},
            {"data":"mov_descripcion_original"},
            {"data":"mov_archivo",
                render: function (data, type, row ) {
                    if (data!="") {
                        return ""+
                        '<button class="btn btn-warning  btn-xs" title="Clic para descargar Archivo Anexado" type="button" ><a style="cursor:pointer" name="'+row.mov_archivo+"*"+(row.mov_archivo.split(".")[1])+'" onclick="abrirarchivo(this)"><i style="color:" class="fas fa-2x fa-file-pdf"></i></a></button>';
                    }else{
                        return "<button class='btn btn-default  btn-xs' title='Archivo no Anexado' type='button' ><i class='fas fa-2x fa-file-pdf'></i></button>";
                    }
                }
            }
        ],
        "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
            $($(nRow).find("td")[0]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('font-weight', 'bold' );
            $($(nRow).find("td")[1]).css('text-align', 'left' );
            $($(nRow).find("td")[1]).css('font-size', '12px');
            $($(nRow).find("td")[1]).css('font-weight', 'bold' );
            $($(nRow).find("td")[2]).css('text-align', 'center' );
            $($(nRow).find("td")[2]).css('font-size', '12px');
            $($(nRow).find("td")[2]).css('font-weight', 'bold' );
            $($(nRow).find("td")[3]).css('text-align', 'left' );
            $($(nRow).find("td")[3]).css('font-size', '12px');
            $($(nRow).find("td")[4]).css('text-align', 'center' );
            $($(nRow).find("td")[7]).css('text-align', 'center' );
            $($(nRow).find("td")[8]).css('text-align', 'center' );
            $($(nRow).find("td")[9]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[1]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[2]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[5]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[6]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[7]).css('word-wrap', 'break-word' );
         },
        "language":idioma_espanol,
         select: true
    });
    table2.on( 'draw.dt', function () {
        var PageInfo = $('#tabla_documento_seguimiento').DataTable().page.info();
        table2.column(0, { page: 'current' }).nodes().each( function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        } );
    } );
}
$('#tabla_documento_seguimiento').on('click','.pdf',function(){
    var data = table2.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
      var data = table2.row(this).data();
    }

    window.open("documento/"+data.mov_archivo+"#zoom=100");
})
function listar_documentos_secre(){
    var tipo_usuario  = $("#txt_tipousuario").val();
    var txtidarea     = $("#txtidarea_principal").val();
    var combo_estado  = $("#combo_estado").val();
    if (tipo_usuario=="ADMINISTRADOR") {
        txtidarea = "%";
    }
    table = $("#tabla_documento").DataTable({
        "ordering":true,   
        "pageLength":10,
        "order":[[ 0, 'desc' ]],
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/documento/controlador_documento_secretaria_listar.php",
            data:{
                txtidarea:txtidarea,
                combo_estado:combo_estado,
                validacion:'',
                tipo_usuario:tipo_usuario
            }
        },
        "columns":[
            {"data":"doc_fecharegistro2",visible:false},
            {"data":"documento_id"},
            // {"data":"doc_nrodocumento"},
            {"data":"tipodo_descripcion"},
            {"data":"doc_dniremitente"},       
            {"data":"empleado"},
           // {"defaultContent":"<button style='font-size:13px;' type='button' class='ver_remitente btn btn-sm btn-primary'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
            {"defaultContent":"<button style='font-size:13px;' type='button' class='ver_datosdocumento btn btn-sm btn-danger'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
            {"defaultContent":"<button style='font-size:13px;' type='button' class='ver_datosseguimiento btn btn-sm btn-warning'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
            {"data":"origen_nombre"},
            {"data":"mov_estatus",
                render: function (data, type, row ) {
                    if (data=='PENDIENTE') {
                        if(row.cant_dias==0){
                            return "<span style='background-color:black;color:white;' class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                        }
                        if(row.cant_dias==1){
                            return "<span style='background-color:black;color:white;' class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                        }
                        if(row.cant_dias==2){
                            return "<span class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                        }
                        if(row.cant_dias==3){
                            return "<span style='background-color: #ff7e00;color:white;' class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                        }
                        if(row.cant_dias>=4){
                            return "<span class='badge badge-danger m-r-5 m-b-5'>"+data+"</span>";
                        }
                    }
                    if (data=='RECHAZADO') {
                      return "<span class='badge badge-primary m-r-5 m-b-5'>"+data+"</span>";
                    }
                    if (data=='ACEPTADO') {
                      return "<span style='background-color:#ff851b' class='badge badge-success m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='DERIVADO') {
                      return "<span style='background-color: #8900B0;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='FINALIZADO') {
                      return "<span style='background-color: black;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                }
            },  
            {"data":"mov_estatus",
                render: function (data, type, row ) {
                    if (data=="PENDIENTE") {
                        if (row.area_id==1) {
                            return "<button style='font-size:10px;' title='Derivar Documento' type='button' class='ver_derivar btn btn-sm btn-success  btn bg-gradient-orange'><span><i class='fa fa-share-square' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                        }else{
                            return "<button style='font-size:13px;' title='Aceptar o Rechazar Documento' type='button' class='ver_aceptar_rechazar btn btn-sm btn-success btn bg-gradient-danger'><span><i class='fa fa-check' style='color:white;' aria-hidden='true'></i>&nbsp;<i class='fa fa-times' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-primary'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                        }
                    }
                    if (data=="ACEPTADO") {
                        return "<button style='font-size:13px;' title='Derivar Documento' type='button' class='ver_derivar btn btn-sm btn-success btn bg-gradient-orange'><span><i class='fa fa-share-square' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                    }
                    if (data=="RECHAZADO") {
                        return "<button disabled style='font-size:13px;background-color:black' title='Documento Rechazado' type='button' class='btn btn-sm btn-success btn bg-gradient-black'><span><i class='fa fa-user-times' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                    }
                    if (data=="DERIVADO") {
                        return "<button disabled style='font-size:13px;background-color:black' title='Documento Derivado' type='button' class='btn btn-sm btn-success btn bg-gradient-black'><span><i class='fa fa-retweet' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                    }
                    if (data=="FINALIZADO") {
                        return "<button disabled style='font-size:13px;background-color:black' title='Documento Finalizado' type='button' class='btn btn-sm btn-success btn bg-gradient-black'><span><i class='fa fa-sign-out-alt' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                    }
                }
            }, 
          ],
        "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
            $($(nRow).find("td")[0]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('font-weight', 'bold' );
            $($(nRow).find("td")[1]).css('text-align', 'center' );
            $($(nRow).find("td")[1]).css('font-weight', 'bold' );
            $($(nRow).find("td")[4]).css('text-align', 'left' );
            $($(nRow).find("td")[5]).css('text-align', 'center' );
            $($(nRow).find("td")[6]).css('text-align', 'center' );
            $($(nRow).find("td")[7]).css('text-align', 'center' );
            $($(nRow).find("td")[7]).css('font-weight', 'bold' );
            $($(nRow).find("td")[8]).css('text-align', 'center' );
            $($(nRow).find("td")[9]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[1]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[2]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[5]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[6]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[7]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[8]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[9]).css('word-wrap', 'break-word' );
         },
        "language":idioma_espanol,
         select: true
    });
}
function mantenimiento() {
    Swal.fire("Mensaje de Aviso","Opci&oacute;n en Mantenimiento","info");
}
$('#tabla_documento').on('click','.ver_aceptar_rechazar',function(){
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
    txt_idmovimiento =  data.movimiento_id,
    txt_nrodocumento =  data.doc_nrodocumento,
    txt_tipodocumento =  data.tipodo_descripcion,
    txt_iddocumento =  data.documento_id;
    verificar_sesion();
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn_swal btn btn-sm btn-success',
        cancelButton: 'btn_swal btn btn-sm btn-outline-danger',
        actions: 'orientacion_swal',
      },
      buttonsStyling: false
    });
    traer_idunico_interno();
    swalWithBootstrapButtons.fire({
        title: "<label>Mensaje de advertencia</label>",
        html: "<label>¿Desea <b style='color:#9B0000;'>ACEPTAR</b> o <b style='color:#9B0000;'>RECHAZAR</b> el Tr&aacute;mite derivado a su Unidad - Acepte solo si recibió los expedientes derivados que correspondan a su unidad.</label>"+
              "<br><br><table class='table_swal' style='width:100%;color:black!important' align='center'>"+
              "<tr><td style='width:5%'></td><td colspan='2' style='border: 2px solid black;font-weight:bold;text-align:center;font-weight: bold;background-color: #E4E4E4'>DATOS TR&Aacute;MITE"+
              "<input type='text' hidden name='postID'  id='postID'><input type='text' value='"+txt_idmovimiento+"' hidden id='txt_idmovimiento'><input hidden type='text' value='"+txt_iddocumento+"' id='txt_iddocumento'></td><td style='width:5%'></td></tr>"+
              "<tr><td style='width:5%'></td><td style='border: 2px solid black;font-weight:bold;text-align:left;width: 20%;font-weight: bold;background-color: #E4E4E4'>NRO SEGUIMIENTO</td><td style='border: 2px solid black;text-align:left;width:70%;'>"+txt_iddocumento+"</td><td style='width:5%'></td></tr>"+
              "<tr><td style='width:5%'></td><td style='border: 2px solid black;font-weight:bold;text-align:left;width: 20%;font-weight: bold;background-color: #E4E4E4'>NRO TR&Aacute;MITE</td><td  style='border: 2px solid black;text-align:left;width:70%;'>"+txt_nrodocumento+"</td><td style='width:5%'></td></tr>"+
              "<tr><td style='width:5%'></td><td style='border: 2px solid black;font-weight:bold;text-align:left;width: 20%;font-weight: bold;background-color: #E4E4E4'>TIPO DOCUMENTO</td><td  style='border: 2px solid black;text-align:left;width:70%;'>"+txt_tipodocumento+"</td><td style='width:5%'></td></tr>"+
              "<tr><td style='width:5%'></td><td style='border: 2px solid black;text-align:left;width: 20%;'><label>DESCRIPCI&Oacute;N</label></td><td style='border: 2px solid black;'><textarea autofocus='autofocus' rows='2'  onkeypress='return soloNumerosyletras(event)' id='txt_asunto' class='form-control' style='resize: none' maxlength='150' placeholder='Descripci&oacute;n del tr&aacute;mite'></textarea></td><td style='width:5%'></td></tr> "+
              "<tr><td style='width:5%'></td><td style='width: 20%;'></td>"+
              "<td colspan='2' style='text-align:right'>"+
              "<button class='btn_swal btn btn-sm btn-outline-danger btn_cerrar'><i class='fa fa-times'></i>&nbsp;CERRAR</button> "+
              "<button class='btn_swal btn btn-sm btn-danger btn_rechazar'><i class='fa fa-ban'></i>&nbsp;RECHAZAR</button> "+
              "<button class='btn_swal btn btn-sm btn-success btn_aceptar'><i class='fa fa-check'></i>&nbsp;ACEPTAR</button>"+
              "</td></tr></table>",
        type: "warning",
        showCancelButton: false,
        showConfirmButton: false,
        allowOutsideClick: false,
        allowEscapeKey:false,
        allowEnterKey:false,
        focusConfirm:false
    });
    $("#txt_asunto").focus();


    $(document).on( "click",".btn_aceptar",  function(e){
        var txt_asunto = $("#txt_asunto").val();
        if (txt_asunto.length==0) {
            $("#txt_asunto").focus();
            Boolean($("#txt_asunto").val().length>0) ? $("#txt_asunto").removeClass('is-invalid').addClass("is-valid") : $("#txt_asunto").removeClass('is-valid').addClass("is-invalid"); 
            return;
        }
        var txt_idmovimiento  =  $("#txt_idmovimiento").val();
        var txt_iddocumento   =  $("#txt_iddocumento").val();
        var postID            =  $("#postID").val();

        $.ajax({
            url:'../controlador/documento/controlador_aceptar_rechazar_docomento.php',
            type:'POST',
            data:{
                txt_idmovimiento:txt_idmovimiento,
                txt_iddocumento:txt_iddocumento,
                txt_asunto:txt_asunto,
                txt_tipo:'ACEPTADO',
                postID:postID,
                validacion:''
            }
        })
        .done(function(resp) {
            if (resp!=10) {
                if (resp==1) {
                    Swal.fire("Mensaje de Confirmaci&oacute;n","Tr&aacute;mite <b>aceptado</b> con &eacute;xito!","success")
                    .then ( ( value ) =>  {
                        verificar_sesion();
                        listar_documentos_secre();
                        traer_idunico_interno();
                    }); 
                }
            }
        })

    });
    $(document).on( "click",".btn_rechazar",  function(e){
        var txt_asunto = $("#txt_asunto").val();
        if (txt_asunto.length==0) {
            $("#txt_asunto").focus();
            Boolean($("#txt_asunto").val().length>0) ? $("#txt_asunto").removeClass('is-invalid').addClass("is-valid") : $("#txt_asunto").removeClass('is-valid').addClass("is-invalid"); 
            //return Swal.fire("Falta datos","","error");
            return;
        }
        var txt_idmovimiento  =  $("#txt_idmovimiento").val();
        var txt_iddocumento   =  $("#txt_iddocumento").val();
        var postID            =  $("#postID").val();

        $.ajax({
            url:'../controlador/documento/controlador_aceptar_rechazar_docomento.php',
            type:'POST',
            data:{
                txt_idmovimiento:txt_idmovimiento,
                txt_iddocumento:txt_iddocumento,
                txt_asunto:txt_asunto,
                txt_tipo:'RECHAZADO',
                postID:postID,
                validacion:''
            }
        })
        .done(function(resp) {
            if (resp!=10) {
                if (resp==1) {
                    Swal.fire("Mensaje de Confirmaci&oacute;n","Tr&aacute;mite <b>rechazado</b> con &eacute;xito!","success")
                    .then ( ( value ) =>  {
                        verificar_sesion();
                        listar_documentos_secre();
                        traer_idunico_interno();
                    }); 
                }
            }
        })
    });
    $(document).on( "click",".btn_cerrar",  function(e){
        swal.close();
    });
});
function Generar_Reporte(){
    var ndocumento  = document.getElementById("lb_iddocumento").innerHTML;
    window.open("Vista/MPDF/REPORTES/imprimir_ticket_tramite.php?codigo="+ndocumento+"#zoom=100");
}
function Generar_Reporte_interno(){
    var ndocumento  = document.getElementById("lb_iddocumento_2").innerHTML;
    window.open("MPDF/REPORTES/imprimir_ticket_tramite.php?codigo="+ndocumento+"#zoom=100");
}
//=====================================================================================
//=====================================================================================
//==========================REGISTRAR DOCUMENTO INTERNO================================
//=====================================================================================
//=====================================================================================
function traer_idunico_interno() {
    $.ajax({
        url:'../controlador/documento/controlador_generar_codigo.php',
        type:'POST'
    })
    .done(function(resp){
        $("#postID").val(resp);
    })
}
function combo_tipodocumento_interno(){
    $.ajax({
        url:'../controlador/documento/controlador_combo_documento_listar.php',
        type:'POST',
        data:{
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);

        if (data.length > 0) {
            var cadena = "";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
            }
            $("#cmb_tipodocumento").html(cadena);
            traer_requisitos_interno();
        }
        else{
            var cadena = "<option value='0'>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_tipodocumento").html(cadena);
        }
    })
}
function traer_requisitos_interno(){
    var cmb_tipodocumento = $("#cmb_tipodocumento").val();
    $.ajax({
        url:'../controlador/requisito/controlador_traer_requisitos.php',
        type:'POST',
        data:{
            cmb_tipodocumento:cmb_tipodocumento,
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);

        if (data.length > 0) {
            var cadena = "<table style='width:100%'><tr>";
            let cont=2;
            for (var i = 0; i < data.length; i++) {
                cadena += "<td  style='width:50%;border: 0px solid black;padding-left:10px;padding-right:10px;'><b style='color:black;font-size:18px'> - </b> "+data[i][0]+"<br></td>";
                if ((i+1)==cont) {
                    cadena += "</tr>";
                    cont=cont+2;
                }
            }
            cadena += '</table>';
            $("#div_requisitos").html(cadena);
        }
        else{
            var cadena = "NO NECESITA REQUISITOS";
            $("#div_requisitos").html(cadena);
        }
    })
}
function registrar_tramite_interno() {
    var inicio = $("#txt_verificar").val();
    if (inicio != "") {
    } else {
        sesion();
        return ;
    }

    document.getElementById('div_progress').style.display = 'block';
    var cbm_representacion = "";
    var porrepresentacion = document.getElementsByName("r1");
    for (var i = 0; i < porrepresentacion.length; i++) {
        if (porrepresentacion[i].checked)
            cbm_representacion = porrepresentacion[i].value;
    }
    var txtdni = $("#txtdni").val();
    var txtnombre = $("#txtnombre").val();
    var txtapepat = $("#txtapepat").val();
    var txtapemat = $("#txtapemat").val();
    var txtcelular = $("#txtcelular").val();
    var txtemail = $("#txtemail").val();
    var txt_direccion = $("#txt_direccion").val();
    var txt_ruc = $("#txt_ruc").val();
    var txt_empresa = $("#txt_empresa").val();
    var txt_observacion = $("#txt_observacion").val();

    var cmb_procedenciadocumento = $('#cmb_procedenciadocumento').val();
    var cmb_tipodocumento = $('#cmb_tipodocumento').val();
    var txt_nrodocumentos = $('#txt_nrodocumentos').val();
    var txt_folios = $("#txt_folios").val();
    var txt_asunto = $("#txt_asunto").val();
    var txtformato = $("#txtformato").val();
    var postID     = $("#postID").val();
    var nombre_tipo    = $('select[name="cmb_tipodocumento"] option:selected').text();
    var area_destino   = $("#cmb_area_destino").val();
    let cmb_area_copia = $("#cmb_area_copia").val();
    var txt_cargo_cod_destino = $("#txt_cargo_cod_destino").val();
    ValidacionInputRegistroTramite('txtdni', 'txtnombre', 'txtapepat', 'txtapemat', 'txtemail', 'txt_direccion', 'txt_nrodocumentos', '', 'txt_asunto', 'txt_ruc', 'txt_empresa', '');
    if (txtdni.length == 0 || txtnombre.length == 0 || txtapepat.length == 0 || txtapemat.length == 0 || txtemail.length == 0 || txt_direccion.length == 0 ) {
        Swal.fire("Mensaje de Advertencia", "Porfavor <b>llene los campos vacios (*)</b>", "warning");
        return ;
    }
    if (txt_cargo_cod_destino.length == 0) {
        Swal.fire("Mensaje de Advertencia", "Porfavor <b>seleccione un cargo destino </b>", "warning");
        return ;
    }
    if (cmb_procedenciadocumento == 0) {
        Swal.fire("Mensaje de Advertencia", "Porfavor <b>seleccione una unidad de procedencia (*)</b>", "warning");
        return ;
    }
    if ( area_destino == 0) {
        Swal.fire("Mensaje de Advertencia", "Porfavor <b>seleccione una unidad de destino (*)</b>", "warning");
        return ;
    }
    var input = document.getElementById('txtdni');
    if(input.value.length < 8) {
        $('#txtdni').focus();
        Swal.fire("Mensaje de Advertencia","El campo <b>dni</b>  debe tener como minimo 8 d&iacute;gitos","warning");  
        $("#txtdni").removeClass('is-valid').addClass("is-invalid");
        return ;
    }else{
        $("#txtemail").removeClass('is-invalid').addClass("is-valid");
    }
    if (cbm_representacion == "Persona Jurídica") {
        if (txt_ruc.length == 0 || txt_empresa.length == 0) {
            Swal.fire("Mensaje de Advertencia", "Porfavor <b>llene los campos vacios (*)</b>", "warning");
            return ;
        }
    }
    if (cmb_tipodocumento==0) {
        Swal.fire("Mensaje de Advertencia", "Porfavor <b>Seleccione un tipo de documento(*)</b>", "warning");
        return ;
    }
    if (txtemail.length>0) {
        if (validar_email(txtemail)) {
            $("#txtemail").removeClass('is-invalid').addClass("is-valid");
        }else{
            $("#txtemail").removeClass('is-valid').addClass("is-invalid");
            Swal.fire("Lo sentimos, formato de email del remitente no es valido.","", "error");
            return;
        }   
    }
    // if (arrayFiles.length>0) {
    //     if (txt_folios.length==0) {
    //         $("#txt_folios").removeClass('is-valid').addClass("is-invalid");
    //         return Swal.fire("Mensaje de Advertencia","Lo sentimos, al seleccionar un archivo debe indicar la cantidad de folios que contiene", "error");
    //     }else{
    //         $("#txt_folios").removeClass('is-invalid').addClass("is-valid"); 
    //     }
    // }else{
        //$("#txt_folios").removeClass('is-invalid').removeClass("is-valid");
    //}
    //$('#modal_procesar_datos').modal({backdrop: 'static', keyboard: false})
    //$("#modal_procesar_datos").modal('show');
    var cadena = "";
        cadena+='<div class="progress"  style="height: 30px;">'+
                    '<div class="progress-bar bg-primary progress-bar-striped" id="myBar_2" style="width: 0%;font-weight: bold;font-size: 15px" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" >'+
                      '<span class="sr-only">40% Complete (success)</span>'+
                      '<div class="progress-bar progress-bar-primary progress-bar-striped" id="">'+
                      '</div>'+
                   '</div>'+
                '</div>  ';
    $("#div_cadena_progress").html(cadena);
    var elem = document.getElementById("myBar_2");
    var width = 0;
    var id = setInterval(frame, 200);

    function frame() {
        if (width >= 100) {
            clearInterval(id);
            $("#modal_procesar_datos").modal('hide');
        } else {
            if (width<99) {
                width++;
            }
            //elem.style.width = width + '%';
            //elem.innerHTML = "Procesando datos... ";
        }
    }
    var form_data = new FormData();
    form_data.append("txt_archivo", $('#txt_archivo')[0].files[0]);
    form_data.append("txtdni", txtdni);
    form_data.append("txtnombre", txtnombre);
    form_data.append("txtapepat", txtapepat);
    form_data.append("txtapemat", txtapemat);
    form_data.append("txtcelular", txtcelular);
    form_data.append("txtemail", txtemail);
    form_data.append("txt_direccion", txt_direccion);

    form_data.append("txt_representacion", cbm_representacion);
    form_data.append("txt_ruc", txt_ruc);
    form_data.append("txt_empresa", txt_empresa);
    form_data.append("cmb_procedenciadocumento", cmb_procedenciadocumento);
    form_data.append("cmb_area_destino", area_destino);
    form_data.append("cmb_tipodocumento", cmb_tipodocumento);
    form_data.append("txt_observacion", txt_observacion);

    form_data.append("txt_nrodocumentos", txt_nrodocumentos);
    form_data.append("txt_folios", txt_folios);
    form_data.append("txt_asunto", txt_asunto);
    form_data.append("txtformato", txtformato);
    form_data.append("postID", postID);
    form_data.append("txt_cargo_cod_destino", txt_cargo_cod_destino);

    form_data.append("cmb_area_copia", cmb_area_copia);
    form_data.append("validacion", "");
    $("#btn_subir").addClass("disabled");
    Swal.fire({
        type: 'success',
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
        url: '../controlador/documento/controlador_documento_registro_interno.php',
        type: 'POST',
        contentType: false,
        processData: false,
        data: form_data,
        xhr: function() {
          var xhr = new window.XMLHttpRequest();

          xhr.upload.addEventListener("progress", function(evt) {
            if (evt.lengthComputable) {
              var percentComplete = evt.loaded / evt.total;
              percentComplete = parseInt(percentComplete * 100);
              console.log(percentComplete);
              var elem = document.getElementById("myBar_2"); 
              if (percentComplete<100) {
                elem.style.width = percentComplete + '%';
                elem.innerHTML = ""+ percentComplete +"%";
              }
              
              //$("#xprogress").html("Progreso: "+ percentComplete +"%");
              if (percentComplete === 100) {
              }
            }
          }, false);

          return xhr;
        }
        //beforeSend: function() {$('#ads_txt_add_loading').html('Procesando anuncio...')}
    }).always(function (){
        //$("#ads_txt_add_loading").html('')
    }).done(function (resp) {
        $('body').removeClass('modal-open');
        document.querySelector('body').classList.remove('modal-open');
        $(".modal-backdrop").remove();
        document.getElementById('div_progress').style.display = 'none'; 
        $('body').css('padding-right','0');
        $("#modal_procesar_datos").modal('hide');
        //$("#modal_procesar_datos_2").modal('hide');
        if (resp != 10) {
            if (resp != 0) {
                if (resp == 2) {
                    $("#modal_procesar_datos").modal('hide');
                    Swal.fire("Mensaje de Advertencia", "Lo sentimos, el <b>nro de documento</b> ingresado ya se encuentra registrado en nuestra data", "warning");
                    $('#txt_nrodocumentos').removeClass("is-valid").addClass("is-invalid");
                    traer_idunico_interno();
                    //Swal.fire("Mensaje de Advertencia", "Porfavor <b>llene los campos vacios (*)</b>", "warning");
                } else {
                    $("#modal_procesar_datos").modal('hide');
                    $("#txt_archivo_comprobante").val("");
                    var codigo = (resp.substr(1)).slice(0,-2);
                    for (var i = 0; i < arrayFiles.length; i++) {
                        var form_archivos = new FormData();
                        form_archivos.append("iddocumento", codigo);
                        form_archivos.append("file", arrayFiles[i]);
                        form_archivos.append("validacion", '');
                        
                        //Things[i]
                        $.ajax({
                            url:'../controlador/documento/controlador_documento_archivos.php',
                            type:'POST',
                            data: form_archivos,
                            cache:false,
                            contentType: false,
                            processData: false,
                        })
                        .done(function(resp) {
                            
                        })
                        sleep(100);
                    }
                    myDropzone.removeAllFiles(true);
                    EnviarMensajeCorreoRegistroTramite_interno(codigo);
                    EnviarMensajeCorreoRegistro_interno(resp,txt_nrodocumentos,nombre_tipo,txtemail);
                    Swal.fire("Mensaje de Confirmaci\u00F3n", "Datos correctamente registrados,<b> nuevo documento registrado</b><br><b>Nro Seguimiento:<b><label style='color:#9B0000;'>&nbsp; " + resp + "</label><br><b>Se Envio el nro de seguimiento al correo brindado</b>", "success")
                        .then((value) => {
                            $('.form-control').removeClass("is-invalid").removeClass("is-valid");
                            $('.form-control').val("");
                            $("#cmb_area_copia option[value]").remove();  
                            combo_areas_copias();
                            //document.getElementById("form_registro_tramite").reset();
                            $(".check_opcion").prop('checked', false); 
                            $("#cmb_area_destino").val(0).trigger("change");
                            $("#cmb_tipodocumento").val(0).trigger("change");
                            document.getElementById('div_juridico').style.display = 'none';
                            traer_idunico_interno();
                            traer_datosremitente();
                            combo_area_interno();
                            combo_tipodocumento_interno();
                            $("#btn_subir").addClass("disabled");
                            //EnviarMensajeCorreoRegistro_interno(resp,txt_nrodocumentos,nombre_tipo,txtemail);

                            $("#txtformato").val("");
                            $("#txt_archivo").val("");
                            $("#lb_archivo").html("Seleccionar Archivo");
                            //location.reload();
                        });
                    window.open("MPDF/REPORTES/imprimir_ticket_tramite.php?codigo="+codigo+"#zoom=100");
                }

            } else {
                Swal.fire("Mensaje de Error", "Lo sentimos no se pudo completar el registro", "error");
                traer_idunico_interno();
            }
        }
    })
}
function combo_area_interno(){
    $.ajax({
        url:'../controlador/usuario/controlador_combo_area_listar_interno.php',
        type:'POST',
        data:{
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);

        if (data.length > 0) {
            cadena = "";
            cadena += "<option value='0'>SELECCIONE UNA PROCEDENCIA</option>";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
            }
            $("#cmb_procedenciadocumento").html(cadena);
            var area = $("#txtidarea_principal").val();
            if (area!="") {
                $("#cmb_procedenciadocumento").attr("readonly","readonly");
                $("#cmb_procedenciadocumento").val(area).trigger("change");
            }else{
                $("#cmb_procedenciadocumento").val(0).trigger("change");
            }
        }
        else{
            var cadena = "<option value='0'>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_procedenciadocumento").html(cadena);
        }
    })
}

function combo_direccion_destino_interno() {
    $.ajax({
        url: '../controlador/direccion2/controlador_combo_direccion_listar.php',
        type: 'POST',
        data: {
            validacion: ''
        }
    })
    .done(function(resp) {
        var data = JSON.parse(resp);

        if (data.length > 0) {
            var cadena = "";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i][0] + "'>" + data[i][1] + "</option>";
            }
            $("#cmd_direccion_destino").html(cadena);

            // Mostrar datos del primer elemento en los inputs al cargar la página
            var primeraDireccion = data[0];
            $("#txt_direccion_cod_destino").val(primeraDireccion.direccion_cod);

            // Llamar combo_area_destino_interno con el id de la primera dirección
            combo_area_destino_interno(primeraDireccion.direccion_cod);

            // Actualizar datos al cambiar la selección de la dirección
            $("#cmd_direccion_destino").change(function() {
                var direccionSeleccionada = $(this).val();
                var direccion = data.find(function(direccion) {
                    return direccion.direccion_cod == direccionSeleccionada;
                });
                // Mostrar en inputs de solo lectura
                $("#txt_direccion_cod_destino").val(direccion.direccion_cod);
                combo_area_destino_interno(direccion.direccion_cod);
            });
        } else {
            var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmd_direccion_destino").html(cadena);
        }
    });
}

function combo_area_destino_interno(iddireccion) {
    $.ajax({
        url: '../controlador/usuario/controlador_combo_area_listar.php',
        type: 'POST',
        data: {
            validacion: '',
            iddireccion: iddireccion
        }
    })
    .done(function(resp) {
        var data = JSON.parse(resp);

        if (data.length > 0) {
            var cadena = "";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i].area_cod + "'>" + data[i].area_nombre + "</option>";
            }
            $("#cmb_area_destino").html(cadena);

            // Mostrar datos del primer elemento en los inputs al cargar la página
            var primerarea = data[0];
            $("#txt_area_cod_destino").val(primerarea.area_cod);

            // Llamar combo_cargo_derivar con el id de la primera área
            combo_cargo_destino_interno(primerarea.area_cod);

            // Actualizar datos al cambiar la selección del área
            $("#cmb_area_destino").change(function() {
                var areaSeleccionada = $(this).val();
                var area = data.find(function(area) {
                    return area.area_cod == areaSeleccionada;
                });
                
                if (area) {
                    // Mostrar en inputs de solo lectura
                    $("#txt_area_cod_destino").val(area.area_cod);
                    combo_cargo_destino_interno(area.area_cod);
                }
            });
        } else {
            var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_area_destino").html(cadena);
        }
    });
}


function combo_cargo_destino_interno(idunidad_id) {
    var idusuario = $("#txtidusuario_principal_usuario").val();
    var idunidad_id = $("#txt_area_cod_destino").val();
    $.ajax({
        url: '../controlador/documento/controlador_combo_usuario_area_derivar_listar.php',
        type: 'POST',
        data: {
            validacion: '',
            idunidad_id: idunidad_id,
            idusuario : idusuario
        }
    })
    .done(function(resp) {
        var data = JSON.parse(resp);

        if (data.length > 0) {
            var cadena = "";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i][0] + "'>" + data[i][2] + "</option>";
            }
            $("#cmb_cargo_destino").html(cadena);

            // Mostrar datos del primer elemento en los inputs al cargar la página
            var primerCargo = data[0];
            $("#txt_cargo_cod_destino").val(primerCargo.usu_id);

            // Actualizar datos al cambiar la selección del cargo
            $("#cmb_cargo_destino").off('change').on('change', function() {
                var CargoSeleccionado = $(this).val();
                var cargo = data.find(function(cargo) {
                    return cargo.usu_id == CargoSeleccionado;
                });
                // Mostrar en inputs de solo lectura
                $("#txt_cargo_cod_destino").val(cargo.usu_id);
            });
        } else {
            var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_cargo_destino").html(cadena);
            $("#txt_cargo_cod_destino").val(''); // Vaciar el input si no se encontraron registros
        }
    });
}
function EnviarMensajeCorreoRegistro_interno(id_seguimiento,nro_tramite,tipo_tramite,email) {
    $.ajax({
        url:'../controlador/documento/controlador_enviar_mensaje_exterior.php',
        type:'POST',
        data:{
            id_seguimiento:id_seguimiento,
            nro_tramite:nro_tramite,
            tipo_tramite:tipo_tramite,
            txtemail:email
        }
    })
    .done(function(resp){
    })
}
function EnviarMensajeCorreoRegistroTramite_interno(idseguimiento) {
    $.ajax({
        url:'../controlador/documento/controlador_enviar_mensaje_tramite.php',
        type:'POST',
        data:{
            id_seguimiento:idseguimiento
        }
    })
    .done(function(resp){
    })
}
function traer_datosremitente() {
    var usuario = $("#txtnombre_principal_usuario").val();
    $.ajax({
        url:'../controlador/usuario/controlador_administrador_buscar.php',
        type:'POST',
        data:{
            buscar:usuario,
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);
        if (data.length > 0) {
            $("#txtdni").val(data[0][15]);
            $("#txtnombre").val(data[0][10]);
            $("#txtapepat").val(data[0][11]);
            $("#txtapemat").val(data[0][12]);
            $("#txtemail").val(data[0][17]);     
            $("#txtcelular").val(data[0][16]);
            $("#txt_direccion").val(data[0][23]);
        }
    })
}
// function Buscar_reniec() {
//     var dni = $("#txtdni").val();
//     var input = document.getElementById('txtdni');
//     if (localStorage.getItem('_token') == null) {
//         Swal.fire({
//             title: "Mensaje de Advertencia",
//             html: "<b style='color:#9B0000;font-size:20px'>Acceso no autorizado!!!</b><br><b style='font-size:14px'><b style='color:#9B0000;'>Membres&iacute;a vencida</b>, para mayor informaci&oacute;n comun&iacute;quese con su proveedor</b>",
//             imageUrl: "Vista/img/reniec.png",
//             imageWidth: 120,
//             imageHeight: 115,
//             imageAlt: "Cargando...",
//         });
//         return;
//     }
//     if(input.value.length < 8) {
//         $('#txtdni').focus();
//         $("#txtdni").removeClass('is-valid').addClass("is-invalid");
//         return Swal.fire("Mensaje de Advertencia","El campo <b>dni</b>  debe tener como minimo 8 d&iacute;gitos","warning");  
//     }
//     else{
//         $("#txtdni").removeClass('is-invalid').addClass("is-valid");
//     }
//     $.ajax({
//         url:'https://www.reniec.softnetpe.com/api/auth/dni',
//         type:'POST',
//         headers: { 
//             'Authorization':'Bearer '+localStorage.getItem('_token'),
//             'Content-Type': 'application/json' ,
//             'X-Requested-With': 'XMLHttpRequest'
//         },
//         data:JSON.stringify({
//             num_documento : dni,
//         })
//     })
//     .done(function(resp) {
//         console.log(resp);
//         //let resp1 = resp['data'];
//         //if (resp['success']!=false) {
//         if (resp['nombres']!=undefined) {
//             $("#txtdni").prop('disabled',true);
//             $("#btn_reniec").prop('disabled',true);
//             $("#txtnombre").val(resp['nombres'].replace("'", ""));
//             $("#txtapepat").val(resp['apellidoPaterno'].replace("'", ""));
//             $("#txtapemat").val(resp['apellidoMaterno'].replace("'", ""));
//             //$("#txt_direccion").val(resp1['direccion'].replace("'", ""));
//         }
//         else{
//             $("#txtnombre").val("");
//             $("#txtapepat").val("");
//             $("#txtapemat").val("");
//             //$("#txt_direccion").val("");
//             Swal.fire("Mensaje de Advertencia","<b style='color:#9B0000'>EL N° DOCUMENTO INGRESADO NO ES VALIDO O PERTENECE A UN MENOR DE EDAD</b>","warning");
//         }
//     })
//     .fail(function( jqXHR, textStatus, errorThrown){
//         if (jqXHR.status === 0) {
//             Swal.fire("Mensaje de Error","<b>No se pudo procesar la solicitud,</b><b style='color:#9B0000;'>SIN ACCESO A INTERNET</b>","error");
//         }
//         if (jqXHR.status === 401) {
//             Swal.fire({
//                 title: "Mensaje de Advertencia",
//                 html: "<b style='color:#9B0000;font-size:20px'>Acceso no autorizado!!!</b><br><b style='font-size:14px'><b style='color:#9B0000;'>Membres&iacute;a vencida</b>, Para mayor informaci&oacute;n comun&iacute;quese con su proveedor</b>",
//                 imageUrl: "img/reniec.png",
//                 imageWidth: 120,
//                 imageHeight: 115,
//                 imageAlt: "Cargando...",
//             });
//         }
//     })
// }

function limpiar_busqueda() {
    $('#txtdni').removeClass("is-invalid").removeClass("is-valid");
    $("#txtdni").prop('disabled',false);
    $("#btn_reniec").prop('disabled',false);
    $("#txtdni").val("");
    $("#txtnombre").val("");
    $("#txtapepat").val("");
    $("#txtapemat").val("");
    //$("#txt_direccion").val("");
}
// function Buscar_reniec_interno() {
//     var dni = $("#txtdni").val();
//     var input = document.getElementById('txtdni');
//     if (localStorage.getItem('_token') == null) {
//         Swal.fire({
//             title: "Mensaje de Advertencia",
//             html: "<b style='color:#9B0000;font-size:20px'>Acceso no autorizado!!!</b><br><b style='font-size:14px'><b style='color:#9B0000;'>Membres&iacute;a vencida</b>, para mayor informaci&oacute;n comun&iacute;quese con su proveedor</b>",
//             imageUrl: "img/reniec.png",
//             imageWidth: 120,
//             imageHeight: 115,
//             imageAlt: "Cargando...",
//         });
//         return;
//     }
//     if(input.value.length < 8) {
//         $('#txtdni').focus();
//         $("#txtdni").removeClass('is-valid').addClass("is-invalid");
//         return Swal.fire("Mensaje de Advertencia","El campo <b>dni</b>  debe tener como minimo 8 d&iacute;gitos","warning");  
//     }
//     else{
//         $("#txtdni").removeClass('is-invalid').addClass("is-valid");
//     }
//     $.ajax({
//         url:'https://www.reniec.softnetpe.com/api/auth/dni',
//         type:'POST',
//         headers: { 
//             'Authorization':'Bearer '+localStorage.getItem('_token'),
//             'Content-Type': 'application/json' ,
//             'X-Requested-With': 'XMLHttpRequest'
//         },
//         data:JSON.stringify({
//             num_documento : dni,
//         })
//     })
//     .done(function(resp) {
//         console.log(resp);
//         //alert(resp.length);
//         //let resp1 = resp['data'];
//         //if (resp1['nombres']!=undefined) {
//         if (resp['nombres']!=undefined) {
//             $("#txtdni").prop('disabled',false);
//             $("#btn_reniec").prop('disabled',false);
//             $("#txtnombre").val(resp['nombres'].replace("'", ""));
//             $("#txtapepat").val(resp['apellidoPaterno'].replace("'", ""));
//             $("#txtapemat").val(resp['apellidoMaterno'].replace("'", ""));
//             //$("#txt_direccion").val(resp1['direccion'].replace("'", ""));
//         }
//         else{
//             $("#txtnombre").val("");
//             $("#txtapepat").val("");
//             $("#txtapemat").val("");
//             //$("#txt_direccion").val("");

//             Swal.fire("Mensaje de Advertencia","<b style='color:#9B0000'>EL N° DOCUMENTO INGRESADO NO ES VALIDO O PERTENECE A UN MENOR DE EDAD</b>","warning");
//         }
//     })
//     .fail(function( jqXHR, textStatus, errorThrown){
//         if (jqXHR.status === 0) {
//             Swal.fire("Mensaje de Error","<b>No se pudo procesar la solicitud,</b><b style='color:#9B0000;'>SIN ACCESO A INTERNET</b>","error");
//         } 
//         Swal.fire({
//             title: "Mensaje de Advertencia",
//             html: "<b style='color:#9B0000;font-size:20px'>Acceso no autorizado!!!</b><br><b style='font-size:14px'><b style='color:#9B0000;'>Membres&iacute;a vencida</b>, para mayor informaci&oacute;n comun&iacute;quese con su proveedor</b>",
//             imageUrl: "img/reniec.png",
//             imageWidth: 120,
//             imageHeight: 115,
//             imageAlt: "Cargando...",
//         });
//     })
// }
//=====================================================================================
//=====================================================================================
//=========================FUNCIONES PARA ENVIAR COPIA DE TRAMITE======================
//=====================================================================================
//=====================================================================================
function combo_areas_copias(){
    $.ajax({
        url:'../controlador/usuario/controlador_combo_area_listar_interno.php',
        type:'POST',
        data:{
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);
        if (data.length > 0) {
            cadena = "";
            cadena += "<option disabled value='0'>SELECCIONE UNA UNIDAD</option>";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
            }
            $("#cmb_area_copia").html(cadena);
        }
        else{
            var cadena = "<option value='0'>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_area_copia").html(cadena);
        }
    })
}
function listar_documentos_secre_copias(){
    var tipo_usuario  = $("#txt_tipousuario").val();
    var txtidarea     = $("#txtidarea_principal").val();
    var combo_estado  = $("#combo_estado").val();
    if (tipo_usuario=="Administrador") {
        txtidarea = "%";
    }
    table = $("#tabla_documento").DataTable({
        "ordering":true,   
        "pageLength":10,
        "order":[[ 0, 'desc' ]],
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/enviar_copia/controlador_documento_secretaria_listar_copias.php",
            data:{
                txtidarea:txtidarea,
                combo_estado:combo_estado,
                validacion:''
            }
        },
        "columns":[
            {"data":"doc_fecharegistro2",visible:false},
            {"data":"documento_id"},
            {"data":"doc_nrodocumento"},
            {"data":"tipodo_descripcion"},
            {"data":"doc_dniremitente",
                render: function (data, type, row ) {
                    if (data!='') {
                        return data;
                    }else{
                        return  row.doc_ruc;
                    }
                }
            },       
            {"data":"empleado",
                render: function (data, type, row ) {
                    if (data!='  ') {
                        return data;
                    }else{
                        return  row.doc_empresa;
                    }
                }
            },
           // {"defaultContent":"<button style='font-size:13px;' type='button' class='ver_remitente btn btn-sm btn-primary'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
            {"defaultContent":"<button style='font-size:13px;' type='button' class='ver_datosdocumento btn btn-sm btn-danger'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
            {"defaultContent":"<button style='font-size:13px;' type='button' class='ver_datosseguimiento btn btn-sm btn-warning'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
            {"data":"origen_nombre"},
            {"data":"doc_estatus",
                render: function (data, type, row ) {
                    if (data=='PENDIENTE') {
                        if(row.cant_dias==0){
                            return "<span style='background-color:black;color:white;' class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                        }
                        if(row.cant_dias==1){
                            return "<span style='background-color:black;color:white;' class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                        }
                        if(row.cant_dias==2){
                            return "<span class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                        }
                        if(row.cant_dias==3){
                            return "<span style='background-color: #ff7e00;color:white;' class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                        }
                        if(row.cant_dias>=4){
                            return "<span class='badge badge-danger m-r-5 m-b-5'>"+data+"</span>";
                        }
                    }
                    if (data=='RECHAZADO') {
                      return "<span class='badge badge-primary m-r-5 m-b-5'>"+data+"</span>";
                    }
                    if (data=='ACEPTADO') {
                      return "<span style='background-color:#ff851b' class='badge badge-success m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='DERIVADO') {
                      return "<span style='background-color: #8900B0;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='FINALIZADO') {
                      return "<span style='background-color: black;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                }
            },  
            {"data":"doc_estatus",
                render: function (data, type, row ) {
                    if (data=="PENDIENTE") {
                        if (row.area_id==1) {
                            return "&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                        }else{
                            return "&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                        }
                    }
                    if (data=="ACEPTADO") {
                        return "&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                    }
                    if (data=="RECHAZADO") {
                        return ">&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                    }
                    if (data=="DERIVADO") {
                        return "&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                    }
                    if (data=="FINALIZADO") {
                        return "&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                    }
                }
            }, 
            {"data":"doc_asunto",visible:false}
            //{"defaultContent":"<button style='font-size:13px;' type='button' class='ver_datosdocumento btn btn-sm btn-danger'><span><i class='fa fa-search' aria-hidden='true'></i></span></button>"},
          ],
        "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
            $($(nRow).find("td")[0]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('font-weight', 'bold' );
            $($(nRow).find("td")[1]).css('text-align', 'center' );
            $($(nRow).find("td")[1]).css('font-weight', 'bold' );
            $($(nRow).find("td")[4]).css('text-align', 'left' );
            $($(nRow).find("td")[5]).css('text-align', 'center' );
            $($(nRow).find("td")[6]).css('text-align', 'center' );
            $($(nRow).find("td")[7]).css('text-align', 'center' );
            $($(nRow).find("td")[7]).css('font-weight', 'bold' );
            $($(nRow).find("td")[8]).css('text-align', 'center' );
            $($(nRow).find("td")[9]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[1]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[2]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[5]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[6]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[7]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[8]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[9]).css('word-wrap', 'break-word' );
         },
        "language":idioma_espanol,
         select: true
    });
}
$('#tabla_documento').on('click','.imprimir_pdf',function(){
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
    window.open("MPDF/REPORTES/generar_pdf_tramites_unico.php?documento_id="+data.documento_id+"#zoom=100");
});
var table2_anexos;
function listar_anexos_principales(idseguimiento){
    table2_anexos = $("#tabla_archivos_anexados").DataTable({
        "ordering":false,   
        "pageLength":10,
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/documento/controlador_listar_archivos.php",
            data:{
                idseguimiento:idseguimiento,
                validacion:''
            }
        },
        "columns":[
            {"defaultContent":""},
            {"data":"detar_archivo",
                render: function (data, type, row ) {
                    if (data!="") {
                        return ""+
                        '<button class="btn btn-warning  btn-xs" title="Clic para descargar Archivo Anexado" type="button" ><a style="cursor:pointer" name="'+row.detar_archivo+"*"+(row.detar_archivo.split(".")[1])+'" onclick="abrirarchivo(this)"><i style="color:" class="fas fa-2x fa-file-pdf"></i></a></button>'+
                        '<button class="btn"  onclick="verarchivo(this)" name="'+row.detar_archivo+"*"+(row.detar_archivo.split(".")[1])+'"> <i class="fa fa-eye"></i> </button>';
                    }else{
                        return "<button class='btn btn-default  btn-xs' title='Archivo no Anexado' type='button' ><i class='fas fa-2x fa-file-pdf'></i></button>";
                    }
                }
            }
        ],
        "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
            $($(nRow).find("td")[0]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('font-weight', 'bold' );
            $($(nRow).find("td")[1]).css('text-align', 'center' );
            $($(nRow).find("td")[2]).css('text-align', 'center' );
            $($(nRow).find("td")[3]).css('text-align', 'left' );
            $($(nRow).find("td")[4]).css('text-align', 'center' );
            $($(nRow).find("td")[7]).css('text-align', 'center' );
            $($(nRow).find("td")[8]).css('text-align', 'center' );
            $($(nRow).find("td")[9]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[1]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[2]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[5]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[6]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[7]).css('word-wrap', 'break-word' );
         },
        "language":idioma_espanol,
         select: true
    });
    table2_anexos.on( 'draw.dt', function () {
        var PageInfo = $('#tabla_archivos_anexados').DataTable().page.info();
        table2_anexos.column(0, { page: 'current' }).nodes().each( function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        } );
    } );
}
function verarchivo(archivo){
    var datos_split = archivo.name;
    var datos = datos_split.split("*");
    $("#modal_archivo_ver").modal("show");
    $("#div_pdf").html('<object data="documento/'+datos[0]+'"#zoom=100" type="application/pdf" style="width: 100%; height: 50%; min-height: 350px;">');
    //window.open("documento/descargar.php?file="+datos[0]+"&extension="+datos[1]); 
    //href="download.php?file=fichero.png"
}
function sleep(milliseconds) {
    var start = new Date().getTime();
    for (var i = 0; i < 1e7; i++) {
        if ((new Date().getTime() - start) > milliseconds) {
           break;
        }
    }
}
//==========================================================================
//================================EDITAR TRAMITE============================
//==========================================================================
function buscar_tramites_boton() {
    let txtnrodocumento = $("#txt_nroseguimiento").val();
    buscar_tramites(txtnrodocumento);
}
function buscar_tramites(txtnrodocumento) {
    $.ajax({
        url:'../controlador/documento/controlador_documento_buscar.php',
        type:'POST',
        data:{
            txtnrodocumento:txtnrodocumento,
            validacion:''
        }
    })
    .done(function(resp) {
        console.log(resp);
        let data = JSON.parse(resp);
        if (data.length>0) {
            $("#txt_nroseguimiento").val("");
            $("#div_buscar").hide();
            $("#div_contenido").show();
            $("#lb_idseguimiento_editar").html(data[0][0]);
            $("#lb_idseguimiento2_editar").html(data[0][0]);
            $("#txt_nroseguimiento_actual").val(txtnrodocumento);
            $("#txtdni_editar").val(data[0][1]);
            $("#txtnombre_editar").val(data[0][2]);
            $("#txtapepat_editar").val(data[0][3]);
            $("#txtapemat_editar").val(data[0][4]);
            $("#txtcelular_editar").val(data[0][5]);
            $("#txtemail_editar").val(data[0][6]);
            $("#txt_direccion_editar").val(data[0][7]);
            $("#txt_representacion_editar").val(data[0][8]);
            $("#txt_ruc_editar").val(data[0][9]);
            $("#txt_empresa_editar").val(data[0][10]);
            $("#txt_nrodocumentos_editar").val(data[0][11]);
            $("#txt_folios_editar").val(data[0][12]);
            $("#txt_asunto_editar").val(data[0][13]);
            $("#cmb_area_destino_editar").html("<option value='"+data[0][16]+"'>"+data[0][17]+"</option>");
            $("#cmb_procedenciadocumento_editar").html("<option value='"+data[0][25]+"'>"+data[0][20]+"</option>");
            //$("#cmb_tipodocumento_editar").val(data[0][23]).trigger("change");
            combo_tipodocumento_editar(data[0][23],data[0][18])
            let txtrepresentacion = data[0][8];
            if (txtrepresentacion=="A Nombre Propio") {
                document.getElementById('div_juridico_editar').style.display = 'none';
                $('#rad_representacion1_editar').prop('checked', true);
            }
            if (txtrepresentacion=="A otra Persona Natural") {
                document.getElementById('div_juridico_editar').style.display = 'none';
                $('#rad_representacion2_editar').prop('checked', true);
            }
            if (txtrepresentacion=="Persona Jurídica") {
                document.getElementById('div_juridico_editar').style.display = 'block';
                $('#rad_representacion3_editar').prop('checked', true);
            }
        }
        else{
            Swal.fire("Mensaje de Advertencia","<b>No se encontro el tr&aacute;mite</b>","warning");
            limpiar_campos_editar();
        }
        listar_anexos_principales_2(txtnrodocumento);
    })
}
function limpiar_campos_editar() {
    $("#txt_nroseguimiento_actual").val("");
    $("#div_buscar").show();
    $("#div_contenido").hide();
    $("#lb_idseguimiento_editar").html("");
    $("#lb_idseguimiento2_editar").html("");
    $("#txtdni_editar").val("");
    $("#txtnombre_editar").val("");
    $("#txtapepat_editar").val("");
    $("#txtapemat_editar").val("");
    $("#txtcelular_editar").val("");
    $("#txtemail_editar").val("");
    $("#txt_direccion_editar").val("");
    $("#txt_representacion_editar").val("");
    $("#txt_ruc_editar").val("");
    $("#txt_empresa_editar").val("");
    $("#txt_nrodocumentos_editar").val("");
    $("#txt_folios_editar").val("");
    $("#txt_asunto_editar").val("");
    $("#cmb_area_destino_editar").html("");
    $("#cmb_procedenciadocumento_editar").html("");
}
function combo_tipodocumento_editar(id,nombre){
    $.ajax({
        url:'../controlador/documento/controlador_combo_documento_listar_editar.php',
        type:'POST',
        data:{
            id:id,
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);
        var cadena = "";
        cadena += "<option value='"+id+"'>"+nombre+"</option>";
        if (data.length > 0) {
            
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
            }
        }
        $("#cmb_tipodocumento_editar").html(cadena);
        $("#cmb_tipodocumento_editar").val(id).trigger("change");
    })
}
// function Buscar_reniec_editar() {
//     var dni = $("#txtdni_editar").val();
//     var input = document.getElementById('txtdni_editar');
//     if (localStorage.getItem('_token') == null) {
//         Swal.fire({
//             title: "Mensaje de Advertencia",
//             html: "<b style='color:#9B0000;font-size:20px'>Acceso no autorizado!!!</b><br><b style='font-size:14px'><b style='color:#9B0000;'>Membres&iacute;a vencida</b>, para mayor informaci&oacute;n comun&iacute;quese con su proveedor</b>",
//             imageUrl: "img/reniec.png",
//             imageWidth: 120,
//             imageHeight: 115,
//             imageAlt: "Cargando...",
//         });
//         return;
//     }
//     if(input.value.length < 8) {
//         $('#txtdni_editar').focus();
//         $("#txtdni_editar").removeClass('is-valid').addClass("is-invalid");
//         return Swal.fire("Mensaje de Advertencia","El campo <b>dni</b>  debe tener como minimo 8 d&iacute;gitos","warning");  
//     }
//     else{
//         $("#txtdni_editar").removeClass('is-invalid').addClass("is-valid");
//     }
//     $.ajax({
//         url:'https://www.reniec.softnetpe.com/api/auth/dni',
//         type:'POST',
//         headers: { 
//             'Authorization':'Bearer '+localStorage.getItem('_token'),
//             'Content-Type': 'application/json' ,
//             'X-Requested-With': 'XMLHttpRequest'
//         },
//         data:JSON.stringify({
//             num_documento : dni,
//         })
//     })
//     .done(function(resp) {
//         console.log(resp);
//         //alert(resp.length);
//         if (resp['nombres']!=undefined) {
//             $("#txtdni_editar").prop('disabled',false);
//             $("#btn_reniec").prop('disabled',false);
//             $("#txtnombre_editar").val(resp['nombres'].replace("'", ""));
//             $("#txtapepat_editar").val(resp['apellidoPaterno'].replace("'", ""));
//             $("#txtapemat_editar").val(resp['apellidoMaterno'].replace("'", ""));
//         }else{
//             $("#txtnombre_editar").val("");
//             $("#txtapepat_editar").val("");
//             $("#txtapemat_editar").val("");
//             Swal.fire("Mensaje de Advertencia","<b style='color:#9B0000'>EL N° DOCUMENTO INGRESADO NO ES VALIDO O PERTENECE A UN MENOR DE EDAD</b>","warning");
//         }
//     })
//     .fail(function( jqXHR, textStatus, errorThrown){
//         if (jqXHR.status === 0) {
//             Swal.fire("Mensaje de Error","<b>No se pudo procesar la solicitud,</b><b style='color:#9B0000;'>SIN ACCESO A INTERNET</b>","error");
//         } 
//         Swal.fire({
//             title: "Mensaje de Advertencia",
//             html: "<b style='color:#9B0000;font-size:20px'>Acceso no autorizado!!!</b><br><b style='font-size:14px'><b style='color:#9B0000;'>Membres&iacute;a vencida</b>, para mayor informaci&oacute;n comun&iacute;quese con su proveedor</b>",
//             imageUrl: "img/reniec.png",
//             imageWidth: 120,
//             imageHeight: 115,
//             imageAlt: "Cargando...",
//         });
//     })
// }
function limpiar_busqueda_editar() {
    $('#txtdni_editar').removeClass("is-invalid").removeClass("is-valid");
    $("#txtdni_editar").prop('disabled',false);
    $("#btn_reniec").prop('disabled',false);
    $("#txtdni_editar").val("");
    $("#txtnombre_editar").val("");
    $("#txtapepat_editar").val("");
    $("#txtapemat_editar").val("");
    $(".form-control").removeClass('is-invalid').removeClass("is-valid");
    $("#txt_nroseguimiento").focus();
}
function Editar_datos_tramite() {
    var inicio = $("#txt_verificar").val();
    if (inicio !== "") {
    } else {
        sesion();
        return ;
    }
    let txt_nroseguimiento = $("#txt_nroseguimiento_actual").val();
    let txtdni     = $("#txtdni_editar").val();
    let txtnombre  = $("#txtnombre_editar").val();
    let txtapepat  = $("#txtapepat_editar").val();
    let txtapemat  = $("#txtapemat_editar").val();
    let txtcelular = $("#txtcelular_editar").val();
    let txtemail   = $("#txtemail_editar").val();
    let txt_direccion      = $("#txt_direccion_editar").val();
    let txt_representacion = $("#txt_representacion_editar").val();
    let txt_ruc            = $("#txt_ruc_editar").val();
    let txt_empresa        = $("#txt_empresa_editar").val();
    let txt_nrodocumentos  = $("#txt_nrodocumentos_editar").val();
    let txt_folios = $("#txt_folios_editar").val();
    let txt_asunto = $("#txt_asunto_editar").val();

    var cmb_tipodocumento = $('#cmb_tipodocumento_editar').val();
    var input = document.getElementById('txtdni_editar');
    if(input.value.length < 10) {
        $('#txtdni_editar').focus();
        Swal.fire("Mensaje de Advertencia","El campo <b>dni</b>  debe tener como minimo 8 d&iacute;gitos","warning");  
        $("#txtdni_editar").removeClass('is-valid').addClass("is-invalid");
        return ;
    }else{
        $("#txtdni_editar").removeClass('is-invalid').addClass("is-valid");
    }
    ValidacionInputRegistroTramite('txtdni_editar', 'txtnombre_editar', 'txtapepat_editar', 'txtapemat_editar', 'txtemail_editar', 'txt_direccion_editar', 'txt_nrodocumentos_editar', '', 'txt_asunto_editar', 'txt_ruc_editar', 'txt_empresa_editar', '');
    if (txtdni.length == 0 || txtnombre.length == 0 || txtapepat.length == 0 || txtapemat.length == 0 || txtemail.length == 0 || txt_direccion.length == 0 || txt_nrodocumentos.length == 0) {
        Swal.fire("Mensaje de Advertencia", "Porfavor <b>llene los campos vac&iacute;os (*)</b>", "warning");
        return ;
    }    
    if (txt_representacion == "Persona Jurídica") {
        if (txt_ruc.length == 0 || txt_empresa.length == 0) {
            Swal.fire("Mensaje de Advertencia", "Porfavor <b>llene los campos vacios (*)</b>", "warning");
            return ;
        }
    }
    if (cmb_tipodocumento==0) {
        Swal.fire("Mensaje de Advertencia", "Porfavor <b>Seleccione un tipo de documento(*)</b>", "warning");
        return ;
    }
    if (txtemail.length>0) {
        if (validar_email(txtemail)) {
            $("#txtemail").removeClass('is-invalid').addClass("is-valid");
        }else{
            $("#txtemail").removeClass('is-valid').addClass("is-invalid");
            Swal.fire("Lo sentimos, formato de email del remitente no es valido.","", "error");
            return;
        }   
    }
    $.ajax({
        url:'../controlador/documento/controlador_editar_datos_tramite.php',
        type:'POST',
        data:{
            txt_nroseguimiento:txt_nroseguimiento,
            txtdni:txtdni,
            txtnombre:txtnombre,
            txtapepat:txtapepat,
            txtapemat:txtapemat,
            txtcelular:txtcelular,
            txtemail:txtemail,
            txt_direccion:txt_direccion,
            txt_representacion:txt_representacion,
            txt_ruc:txt_ruc,
            txt_empresa:txt_empresa,

            cmb_tipodocumento:cmb_tipodocumento,
            txt_nrodocumentos:txt_nrodocumentos,
            txt_folios:txt_folios,
            txt_asunto:txt_asunto,
            validacion:''
        }
    })
    .done(function(resp) {
        if (resp>0) {
            Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente actualizados, <b>datos del tr&aacute;mite modificados</b>","success");
            $(".form-control").removeClass('is-invalid').removeClass("is-valid");
        }
        else{
            Swal.fire("Mensaje de Error","Lo sentimos la actualizaci\u00F3n no se pudo completar","error");
        }
    })
}
function registrar_archivo() {
    let txtnrodocumento = $("#txt_nroseguimiento_actual").val();
    //let txtnrodocumento = $("#txt_nroseguimiento_actual").val();
    let dtTable = $('#tabla_archivos_anexados_2').DataTable();
    let rows    = $("#tabla_archivos_anexados_2").dataTable().fnGetNodes();

    var form_archivos = new FormData();
    form_archivos.append("iddocumento", txtnrodocumento);
    //form_archivos.append("file", arrayFiles[i]);
    form_archivos.append("file", $('#txt_archivo')[0].files[0]);
    form_archivos.append("validacion", '');
    if ($('#txt_archivo')[0].files[0]==undefined) {
        Swal.fire("Mensaje de Advertencia","Debe selecionar un archivo","warning");  
        $("#txt_archivo").removeClass('is-valid').addClass("is-invalid");
        return ; 
    }
    let count = 0;
    for(var i=0;i<rows.length;i++){
        count++;
    }
    if (count > 0 ) {
        return Swal.fire("Mensaje de Advertencia","Ya tiene registrado un archivo, <b>antes de subir otro archivo elimine el que ya existe</b>","warning");  
         
    }
    $.ajax({
        url:'../controlador/documento/controlador_documento_archivos.php',
        type:'POST',
        data: form_archivos,
        cache:false,
        contentType: false,
        processData: false,
    })
    .done(function(resp) {
        if (resp>0) {
            Swal.fire("Mensaje de Confirmaci&oacute;n","<b>Archivo registrado</b>","success")
            .then((value) => {
                table2_anexos.ajax.reload();
                $("#txtformato").val("");
                $("#txt_archivo").val("");
                $("#lb_archivo").html("Seleccionar Archivo");
                $("#txt_archivo").removeClass('is-valid').removeClass("is-invalid");
            })
        }
        else{
            Swal.fire("Mensaje de Error","<b>No se pudo completar el registro</b>","error");
        }
    })
}
function listar_anexos_principales_2(idseguimiento){
    table2_anexos = $("#tabla_archivos_anexados_2").DataTable({
        "ordering":false,   
        "pageLength":10,
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/documento/controlador_listar_archivos.php",
            data:{
                idseguimiento:idseguimiento,
                validacion:''
            }
        },
        "columns":[
            {"defaultContent":""},
            {"data":"detar_archivo",
                render: function (data, type, row ) {
                    if (data!="") {
                        return ""+
                        '<button class="btn btn-warning  btn-xs" title="Clic para descargar Archivo Anexado" type="button" ><a style="cursor:pointer" name="'+row.detar_archivo+"*"+(row.detar_archivo.split(".")[1])+'" onclick="abrirarchivo(this)"><i style="color:" class="fas fa-2x fa-file-pdf"></i></a></button>'+
                        '<button class="btn"  onclick="verarchivo(this)" name="'+row.detar_archivo+"*"+(row.detar_archivo.split(".")[1])+'"> <i class="fa fa-eye"></i> </button>';
                    }else{
                        return "<button class='btn btn-default  btn-xs' title='Archivo no Anexado' type='button' ><i class='fas fa-2x fa-file-pdf'></i></button>";
                    }
                }
            },
            {"data":"detar_archivo",
                render: function (data, type, row ) {
                    return '<button class="btn btn-danger"  onclick="eliminar_archivo(this)" name="'+row.detar_archivo+"*"+(row.detar_archivo.split(".")[1])+"*"+row.detallearchivo_id+'"> <i class="fa fa-trash"></i> </button>';
                }
            }
        ],
        "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
            $($(nRow).find("td")[0]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('font-weight', 'bold' );
            $($(nRow).find("td")[1]).css('text-align', 'center' );
            $($(nRow).find("td")[2]).css('text-align', 'center' );
            $($(nRow).find("td")[3]).css('text-align', 'left' );
            $($(nRow).find("td")[4]).css('text-align', 'center' );
            $($(nRow).find("td")[7]).css('text-align', 'center' );
            $($(nRow).find("td")[8]).css('text-align', 'center' );
            $($(nRow).find("td")[9]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[1]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[2]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[5]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[6]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[7]).css('word-wrap', 'break-word' );
         },
        "language":idioma_espanol,
         select: true
    });
    table2_anexos.on( 'draw.dt', function () {
        var PageInfo = $('#tabla_archivos_anexados_2').DataTable().page.info();
        table2_anexos.column(0, { page: 'current' }).nodes().each( function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        } );
    } );
}
function eliminar_archivo(archivo){
    var datos_split = archivo.name;
    var datos = datos_split.split("*");
    //return alert(datos[0]+" - "+datos[1]+" - "+datos[2]);
    //$("#div_pdf").html('<object data="documento/'+datos[0]+'"#zoom=100" type="application/pdf" style="width: 100%; height: 50%; min-height: 350px;">');
    Swal.fire({
        title: "Mensaje de advertencia",
        html: "¿Seguro que deseas <label style='color:#9B0000;'>eliminar</label> el archivo ?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: "<b>SI</b>",
        cancelButtonText: "<b>NO</b>"
    })
    .then((willDelete) => {
        if (willDelete.value) {
            eliminar_archivo_parte2(datos[0],datos[2]);
        }
    });
}
function eliminar_archivo_parte2(ruta,id) {
    $.ajax({
        url:'../controlador/documento/controlador_eliminar_archivo.php',
        type:'POST',
        data:{
            ruta:ruta,
            id:id,
            validacion:''
        }
    })
    .done(function(resp) {
        if (resp>0) {
            Swal.fire("Mensaje de Confirmaci&oacute;n","<b>Archivo eliminado</b>","success")
            .then((value) => {
                table2_anexos.ajax.reload();
            })
        }
        else{
            Swal.fire("Mensaje de Error","<b>No se pudo completar</b>","error");
        }
    })
}

function GenerarPdfSeguimiento(){
    let idseguimiento = document.getElementById('txtidseguimiento_tramite').value;
    window.open("../vista/MPDF/REPORTES/seguimiento_tramite.php?documento_id="+idseguimiento+"#zoom=100");
}
function buscar_orden_externo_dni(){
    var txtnrodocumento = $("#txtnrodocumento_cedula").val();
    var cbm_anio        = $("#cbm_anio").val();
    if (txtnrodocumento.length==0) {
        Boolean($("#txtnrodocumento").val().length>0) ? $("#txtnrodocumento").removeClass('is-invalid').addClass("is-valid") : $("#txtnrodocumento").removeClass('is-valid').addClass("is-invalid"); 
        return Swal.fire("Mensaje de Advertencia","Falta Llenar datos","warning");
    }
    $('#txtnrodocumento').removeClass("is-invalid").removeClass("is-valid");
    document.getElementById('div_datostramite').style.display="block";
    document.getElementById('div_buscartramite').style.display="none";
    table_externo = $("#tabla_documento_externo").DataTable({
        "ordering":false,   
        "pageLength":10,
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"controlador/documento/controlador_documento_listar_interno.php",
            data:{
                txtnrodocumento:txtnrodocumento,
                cbm_anio:cbm_anio,
                validacion:''
            }
        },
        "columns":[
            {"data":"documento_id"},
            {"data":"tipodo_descripcion"},
            {"data":"doc_dniremitente"},       
            {"data":"empleado"},
            {"data":"origen_nombre"},
            {"data":"area_nombre"},
            {"data":"doc_estatus",
                render: function (data, type, row ) {
                    if (data=='PENDIENTE') {
                      return "<span class='badge badge-success m-r-5 m-b-5'>"+data+"</span>";
                    }
                    if (data=='RECHAZADO') {
                      return "<span class='badge badge-danger m-r-5 m-b-5'>"+data+"</span>";
                    }
                    if (data=='ACEPTADO') {
                      return "<span class='badge badge-success m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='DERIVADO') {
                      return "<span style='background-color: #8900B0;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                    if (data=='FINALIZADO') {
                      return "<span style='background-color: black;color:white;' class='badge badge-purple m-b-5'>"+data+"</span>";                 
                    }
                }
            },
            {"defaultContent":"<button style='font-size:13px;' title='Ver Seguimiento' type='button' class='ver_seguimiento_interno btn btn-sm btn btn-primary'><span><i class='fa fa-search' style='color:white;' aria-hidden='true'></i></span></button>"},
         
          ],
        "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
            $($(nRow).find("td")[0]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('font-weight', 'bold' );
            $($(nRow).find("td")[1]).css('text-align', 'left' );
            $($(nRow).find("td")[1]).css('font-weight', 'bold' );
            $($(nRow).find("td")[4]).css('text-align', 'left' );
            $($(nRow).find("td")[5]).css('text-align', 'left' );
            $($(nRow).find("td")[6]).css('text-align', 'center' );
            $($(nRow).find("td")[7]).css('text-align', 'center' );
            $($(nRow).find("td")[2]).css('text-align', 'center' );
            $($(nRow).find("td")[8]).css('text-align', 'center' );
            $($(nRow).find("td")[9]).css('text-align', 'center' );
            $($(nRow).find("td")[0]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[1]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[2]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[5]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[6]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[7]).css('word-wrap', 'break-word' );
         },
        "language":idioma_espanol,
         select: true
    });
     $("#txtnrodocumento").val("");
}
$('#tabla_documento_externo').on('click','.ver_seguimiento_interno',function(){
    var data = table_externo.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table_externo.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table_externo.row(this).data();
    }
    buscar_orden_externo_cedula(data.documento_id);
    $("#txt_nroseguimiento").html(data.documento_id);
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    $('#modal_ver_seguimiento').modal({backdrop: 'static', keyboard: false})
    $("#modal_ver_seguimiento").modal('show');
})

function buscar_orden_externo_cedula(txtnrodocumento) {
    //var txtnrodocumento = $("#txtnrodocumento").val();
    var cbm_anio        = $("#cbm_anio").val();
    if (txtnrodocumento.length==0) {
        Boolean($("#txtnrodocumento").val().length>0) ? $("#txtnrodocumento").removeClass('is-invalid').addClass("is-valid") : $("#txtnrodocumento").removeClass('is-valid').addClass("is-invalid"); 
        return Swal.fire("Mensaje de Advertencia","Falta Llenar datos","warning");
    }
    $("#btn_buscar").prop("disabled", true);
    $('#txtnrodocumento').removeClass("is-invalid").removeClass("is-valid");
    $.ajax({
        url:'controlador/documento/controlador_documento_externo_buscar.php',
        type:'POST',
        data:{
            txtnrodocumento:txtnrodocumento,
            cbm_anio:cbm_anio,
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);
        limpiarseguimiento();
        $("#btn_buscar").prop("disabled", false);
        if (data.length > 0) {
            document.getElementById('div_datostramite').style.display="block";
            document.getElementById('div_buscartramite').style.display="none";
            $("#txtnrodocumento").val("");
            $("#lb_dni_modal").html(data[0][1]);
            $("#lb_datos_modal").html(data[0][2]+" "+data[0][3]+" "+data[0][4]);
            $("#lb_direccion_modal").html(data[0][7]);
            $("#lb_email_modal").html(data[0][6]);
            $("#lb_representacion_modal").html(data[0][8]);
            $("#lb_tipodocumento_modal").html(data[0][16]);
            $("#lb_nrodocumento_modal").html(data[0][12]);
            $("#lb_iddocumento_modal").html(txtnrodocumento);
            $("#lb_asunto_modal").html(data[0][14]);
            $('#div_historial2_modal').html("");
            var cadena_seguimiento = "";
            var cadena_seguimiento2 = "";
                      cadena_seguimiento+='<div class="time-label">';
                      cadena_seguimiento+=  ' <span class="bg-red">Fecha Inicio: '+data[0][18]+'</span>';
                      cadena_seguimiento+=  '</div>';
                      cadena_seguimiento+= ' <div>';
                      cadena_seguimiento+= '  <i class="fas fa-university bg-blue"></i>';
                      cadena_seguimiento+= ' <div class="timeline-item">';
                      cadena_seguimiento+= '  <span class="time"><i class="fas fa-clock"></i> '+data[0][20]+'</span>';
                      cadena_seguimiento+= ' <h3 class="timeline-header"> '+data[0][19]+'</h3>';
                      cadena_seguimiento+= ' <div class="timeline-body">';
                      cadena_seguimiento+=  'Su trámite ha sido recibido, será atendido o derivado a la oficina correspondiente en un plazo máximo de 2 día(s).';
                      cadena_seguimiento+= '  </div>';
                      cadena_seguimiento+=  ' </div>';
                      cadena_seguimiento+= ' </div>';
                   $('#div_historial2_modal').append(cadena_seguimiento);
                   detalle_documento_externo(data[0][0]);
        }else{
            document.getElementById('div_buscartramite').style.display="block";
            document.getElementById('div_datostramite').style.display="none";
            Swal.fire("Mensaje de Advertencia","Lo sentimos, el <label>nro de documento</label> ingresado no se encuentra registrado en nuestra data","warning");
        }
    })
}
function detalle_documento_externo(iddocumento) {
    $.ajax({
        url:'controlador/documento/controlador_documento_seguimiento_buscar.php',
        type:'POST',
        data:{
            iddocumento:iddocumento,
            validacion:''
        }
    })
    .done(function(resp2){
        //alert(resp2);
        var data2 = JSON.parse(resp2);
        if (data2.length > 0) {
            var cadena_seguimiento = "";
            for (var j = 0; j < data2.length; j++) {
                console.log(data2);
                cadena_seguimiento += '<div>';
                if (data2[j][6]=="DERIVADO") {
                    cadena_seguimiento += '<i class="fas fa-reply-all bg-yellow"></i>';
                }else{
                    if (data2[j][8]=="RECHAZADO") {
                        cadena_seguimiento += '<i class="fas fa-comments bg-danger"></i>';
                    }else{
                        if (data2[j][8]=="FINALIZADO") {
                            cadena_seguimiento += '<i class="fas fa-comments bg-purple"></i>';
                        }else{
                            cadena_seguimiento += '<i class="fas fa-comments bg-success"></i>';
                        }
                    }
                }
                    cadena_seguimiento += '<div class="timeline-item">';
                    cadena_seguimiento += ' <span class="time"><i class="fas fa-clock"></i> '+data2[j][5]+'</span>';
                    cadena_seguimiento += ' <h3 class="timeline-header"> '+data2[j][4]+'</h3>';
                    cadena_seguimiento += ' <div class="timeline-body">';
                    if (data2[j][6]=="DERIVADO") {
                        cadena_seguimiento +=  ' Su trámite ha sido derivado a <b>'+data2[j][0]+'</b>';
                    }else{
                        if (data2[j][8]=="RECHAZADO") {
                          cadena_seguimiento +=  ' Su trámite ha sido <b>'+data2[j][8]+' </b> en <b>'+data2[j][0]+'</b>';
                        }else{
                            //alert(data2[j][8]);
                            if (data2[j][8]=="FINALIZADO") {
                              cadena_seguimiento +=  ' Su trámite ha <b>'+data2[j][8]+' </b> en <b>'+data2[j][0]+'</b>';
                            }else{
                                cadena_seguimiento +=  ' Su trámite ha sido <b>'+data2[j][8]+' </b> en <b>'+data2[j][0]+'</b>, será atendido o derivado a la oficina correspondiente';
                            }
                        }
                    }
                    cadena_seguimiento += ' </div>';
                    cadena_seguimiento += ' <div class="timeline-footer" style="padding: 10px;">';
                    if (j==0) {
                       // cadena_seguimiento += ' " '+data2[j][1]+' mensaje enviado por '+data2[j][0]+'"';
                    }else{
                        if (data2[j][6]=="DERIVADO") {
                            cadena_seguimiento += ' " '+data2[j][1]+' <b>, mensaje enviado por '+data2[j-1][0]+'</b> "';
                        }else{
                            if (data2[j][8]=="RECHAZADO") {
                                cadena_seguimiento += ' " '+data2[j][1]+' "';
                            }else{
                                if (data2[j][8]=="FINALIZADO") {
                                    cadena_seguimiento += ' " '+data2[j][1]+'<b>, mensaje enviado por '+data2[j-1][0]+'</b> "';
                                }else{
                                    cadena_seguimiento += ' " '+data2[j][1]+' "';
                                }
                            }
                        }
                        
                    }
                   cadena_seguimiento += '  </div>';
                   cadena_seguimiento += ' </div>';
                   cadena_seguimiento += ' </div>';
                   cadena_seguimiento += '<div>';
                   cadena_seguimiento += '<i class="fas fa-clock bg-gray"></i>';
                   cadena_seguimiento += '</div>';
                console.log(j-1);
            }

            console.log(cadena_seguimiento);
            var buscar = $("#combo_buscar").val();
            if (buscar == 'seguimiento') {

                $('#div_historial_seguimiento').html(cadena_seguimiento);
                var txt_estado  = document.getElementById("lb_estado_2").innerHTML;
                if (txt_estado=="FINALIZADO") {
                    document.getElementById("ol_notificar").style.display="block";
                }else{
                    document.getElementById("ol_notificar").style.display="none";
                }
            }else{
                document.getElementById("ol_notificar").style.display="none";
                $('#div_historial_modal').html(cadena_seguimiento);
            }
            
            //tercero();
        }
    })
}