clearInterval(iniciar_chat);
clearInterval(iniciar_mensajes);
function combo_tipodocumento_externo(){
    $.ajax({
        url:'controlador/documento/controlador_combo_documento_listar.php',
        type:'POST'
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
            cmb_tipodocumento:cmb_tipodocumento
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
	Boolean($("#"+nrodocumento).val().length>0) ? $("#"+nrodocumento).removeClass('is-invalid').addClass("is-valid") : $("#"+nrodocumento).removeClass('is-valid').addClass("is-invalid"); 
    //Boolean($("#"+folio).val().length>0) ? $("#"+folio).removeClass('is-invalid').addClass("is-valid") : $("#"+folio).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+asunto).val().length>0) ? $("#"+asunto).removeClass('is-invalid').addClass("is-valid") : $("#"+asunto).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+ruc).val().length>0) ? $("#"+ruc).removeClass('is-invalid').addClass("is-valid") : $("#"+ruc).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+empresa).val().length>0) ? $("#"+empresa).removeClass('is-invalid').addClass("is-valid") : $("#"+empresa).removeClass('is-valid').addClass("is-invalid"); 
    //Boolean($("#"+archivo).val().length>0) ? $("#"+archivo).removeClass('is-invalid').addClass("is-valid") : $("#"+archivo).removeClass('is-valid').addClass("is-invalid");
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

    var cmb_tipodocumento = $('#cmb_tipodocumento').val();
    var txt_nrodocumentos = $('#txt_nrodocumentos').val();
    var txt_folios = $("#txt_folios").val();
    var txt_asunto = $("#txt_asunto").val();
    var txtformato = $("#txtformato").val();
    var postID     = $("#postID").val();
    var nombre_tipo = $('select[name="cmb_tipodocumento"] option:selected').text();
    //holi
	ValidacionInputRegistroTramite('txtdni','txtnombre','txtapepat','txtapemat','txtemail','txt_direccion','txt_nrodocumentos','','txt_asunto','txt_ruc','txt_empresa','');
	if (txtdni.length==0 || txtnombre.length==0 || txtapepat.length==0 || txtapemat.length==0 || txtemail.length==0 || txt_direccion.length==0||  txt_asunto.length==0) {
        return Swal.fire("Mensaje de Advertencia","Porfavor <b>llene los campos vacios (*)</b>","warning");
        
    }
    var input = document.getElementById('txtdni');
    if(input.value.length < 8) {
        $('#txtdni').focus();
        $("#txtdni").removeClass('is-valid').addClass("is-invalid");
        return Swal.fire("Mensaje de Advertencia","El campo <b>dni</b>  debe tener como minimo 8 d&iacute;gitos","warning");  
        
    }
    else{
        $("#txtdni").removeClass('is-invalid').addClass("is-valid");
    }
    if (cbm_representacion == "Persona Jurídica") {
        if (txt_ruc.length==0 || txt_empresa.length==0) {
            return Swal.fire("Mensaje de Advertencia","Porfavor <b>llene los campos vacios (*)</b>","warning");
            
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
    if (txtformato.length>0) {
        if (txt_folios.length==0) {
            $("#txt_folios").removeClass('is-valid').addClass("is-invalid");
            return Swal.fire("Mensaje de Advertencia","Lo sentimos, al seleccionar un archivo debe indicar la cantidad de folios que contiene", "error");
        }else{
            $("#txt_folios").removeClass('is-invalid').addClass("is-valid"); 
        }
    }else{
        $("#txt_folios").removeClass('is-invalid').removeClass("is-valid");
    }
    $('#modal_procesar_datos_2').modal({backdrop: 'static', keyboard: false})
    $("#modal_procesar_datos_2").modal('show');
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
              console.log(percentComplete);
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
                }else {
                    var dato_rest = resp.split("*");
                    if (dato_rest[0]==3) {
                        Swal.fire("Mensaje de Advertencia","Lo sentimos, no se pudo procesar su tr&aacute;mite,<br><b> el horario de atenci&oacute;n es de "+dato_rest[1]+"</b>","warning");             
                        traer_idunico();
                    }else{
                        $("#txt_archivo_comprobante").val("");
                        console.log(resp.substr(1));
                        console.log((resp.substr(1)).slice(0,-2));
                        var codigo = (resp.substr(1)).slice(0,-2);
                        for (var i = 0; i < arrayFiles.length; i++) {
                            var form_archivos = new FormData();
                            form_archivos.append("iddocumento", codigo);
                            form_archivos.append("file", arrayFiles[i]);
                            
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
                    }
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
                cbm_anio:cbm_anio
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
            {"defaultContent":"<button style='font-size:13px;' title='Ver Seguimiento' type='button' class='ver_seguimiento_interno btn btn-sm btn bg-gradient-orange'><span><i class='fa fa-share-square' style='color:white;' aria-hidden='true'></i></span></button>"},
            {"data":"doc_estatus",
                render: function (data, type, row ) {
                    if (data=='FINALIZADO') {
                        return "<button style='font-size:13px;' title='Notificar al Remitente' type='button' class='notificar btn btn-sm btn bg-gradient-purple'><span><i class='fa fa-envelope' style='color:white;' aria-hidden='true'></i></span></button>";                 
                    }else{
                        return "<button style='font-size:13px;' onclick='avisar()' title='Notificar al Remitente' type='button' class='btn btn-sm btn bg-gradient-dark'><span><i class='fa fa-envelope' style='color:white;' aria-hidden='true'></i></span></button>";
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
    //buscar_orden_interno(data.documento_id);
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
            cbm_anio:cbm_anio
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
            cbm_anio:cbm_anio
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
            iddocumento:iddocumento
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
    var txt_dni         = $("#txt_dni").val();
    if (txtnrodocumento.length==0 || txt_dni.length==0) {
        Boolean($("#txtnrodocumento").val().length>0) ? $("#txtnrodocumento").removeClass('is-invalid').addClass("is-valid") : $("#txtnrodocumento").removeClass('is-valid').addClass("is-invalid"); 
        Boolean($("#txt_dni").val().length>0) ? $("#txt_dni").removeClass('is-invalid').addClass("is-valid") : $("#txt_dni").removeClass('is-valid').addClass("is-invalid"); 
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
            txt_dni:txt_dni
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
            iddocumento:iddocumento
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
                idmovimiento:parseInt(id_movimiento)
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
    if (tipo_usuario=="Administrador") {
        txtidarea = "%";
    }
    table = $("#tabla_documento").DataTable({
        "ordering":true,   
        "pageLength":10,
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/documento/controlador_documento_listar.php",
            data:{
                txtidarea:txtidarea,
                combo_estado:combo_estado
            }
        },
        "columns":[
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
            $($(nRow).find("td")[6]).css('text-align', 'left' );
            $($(nRow).find("td")[7]).css('text-align', 'left' );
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
}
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
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/documento/controlador_documento_listar.php",
            data:{
                txtidarea:txtidarea,
                combo_estado:combo_estado
            }
        },
        "columns":[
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
    if (inicio=="Administrador" || inicio=="Secretario (a)" ) {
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
            cmb_tipodocumento:idtipodocumento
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
    txt_iddocumento  =  data.documento_id;
    combo_area_derivar(area_id);
    $("#txt_descripcion_derivar").val("");
    $('#txt_descripcion_derivar').removeClass("is-invalid").removeClass("is-valid");
    $('#txt_iddocumento_derivar').val(txt_iddocumento);
    $('#txt_area_origen_derivar').val(area_nombre);
    $('#txt_idmovimiento_derivar').val(movimiento_id);
    $('#txt_idarea_derivar').val(area_id);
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
    var txt_idareadestino = $("#combo_area_derivar").val();
    var txt_descripcion   = $("#txt_descripcion_derivar").val();
    var txt_estado        = $("#combo_estatus_derivar").val();
    var txt_idusuario     = $("#txtidusuario_principal_usuario").val();
    var txt_idmovimiento  = $("#txt_idmovimiento_derivar").val();
    var txtformato        = $("#txtformato").val();
    var postID            = $("#postID").val();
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
            $('#modal_procesar_datos').modal({backdrop: 'static', keyboard: false})
            $("#modal_procesar_datos").modal('show');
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
        form_data.append("txtformato", txtformato);

        form_data.append("postID", postID);
        $("#btn_subir").attr("disabled", true);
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
                postID:postID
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
function combo_area_derivar(area_id){
    $.ajax({
        url:'../controlador/documento/controlador_combo_area_derivar_listar.php',
        type:'POST',
        data:{
            area_id:area_id
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);

        if (data.length > 0) {
            cadena = "";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
            }
            $("#combo_area_derivar").html(cadena);
        }
        else{
            var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
            $("#combo_area_derivar").html(cadena);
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
                idseguimiento:idseguimiento
            }
        },
        "columns":[
            {"defaultContent":""},
            {"data":"area_nombre"},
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
    if (tipo_usuario=="Administrador") {
        txtidarea = "%";
    }
    table = $("#tabla_documento").DataTable({
        "ordering":true,   
        "pageLength":10,
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/documento/controlador_documento_secretaria_listar.php",
            data:{
                txtidarea:txtidarea,
                combo_estado:combo_estado
            }
        },
        "columns":[
            {"data":"documento_id"},
            {"data":"doc_nrodocumento"},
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
                            return "<button style='font-size:13px;' title='Derivar Documento' type='button' class='ver_derivar btn btn-sm btn bg-gradient-orange'><span><i class='fa fa-share-square' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                        }else{
                            return "<button style='font-size:13px;' title='Aceptar o Rechazar Documento' type='button' class='ver_aceptar_rechazar btn btn-sm btn bg-gradient-danger'><span><i class='fa fa-check' style='color:white;' aria-hidden='true'></i>&nbsp;<i class='fa fa-times' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                        }
                    }
                    if (data=="ACEPTADO") {
                        return "<button style='font-size:13px;' title='Derivar Documento' type='button' class='ver_derivar btn btn-sm btn bg-gradient-orange'><span><i class='fa fa-share-square' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                    }
                    if (data=="RECHAZADO") {
                        return "<button disabled style='font-size:13px;background-color:black' title='Documento Rechazado' type='button' class='btn btn-sm btn bg-gradient-black'><span><i class='fa fa-user-times' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                    }
                    if (data=="DERIVADO") {
                        return "<button disabled style='font-size:13px;background-color:black' title='Documento Derivado' type='button' class='btn btn-sm btn bg-gradient-black'><span><i class='fa fa-retweet' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
                    }
                    if (data=="FINALIZADO") {
                        return "<button disabled style='font-size:13px;background-color:black' title='Documento Finalizado' type='button' class='btn btn-sm btn bg-gradient-black'><span><i class='fa fa-sign-out-alt' style='color:white;' aria-hidden='true'></i></span></button>&nbsp;<button style='font-size:13px;' type='button' class='imprimir_pdf btn btn-sm btn-danger'><span><i class='fa fa-file-pdf' aria-hidden='true'></i></span></button>";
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
        cancelButton: 'btn_swal btn btn-sm btn-outline-success',
        actions: 'orientacion_swal',
      },
      buttonsStyling: false
    });
    traer_idunico_interno();
    swalWithBootstrapButtons.fire({
        title: "<label>Mensaje de advertencia</label>",
        html: "<label>¿Desea <b style='color:#9B0000;'>ACEPTAR</b> o <b style='color:#9B0000;'>RECHAZAR</b> el Tr&aacute;mite derivado a su unidad?</label>"+
              "<br><br><table class='table_swal' style='width:100%;color:black!important' align='center'>"+
              "<tr><td style='width:5%'></td><td colspan='2' style='border: 2px solid black;font-weight:bold;text-align:center;font-weight: bold;background-color: #E4E4E4'>DATOS TR&Aacute;MITE"+
              "<input type='text' hidden name='postID'  id='postID'><input type='text' value='"+txt_idmovimiento+"' hidden id='txt_idmovimiento'><input hidden type='text' value='"+txt_iddocumento+"' id='txt_iddocumento'></td><td style='width:5%'></td></tr>"+
              "<tr><td style='width:5%'></td><td style='border: 2px solid black;font-weight:bold;text-align:left;width: 20%;font-weight: bold;background-color: #E4E4E4'>NRO SEGUIMIENTO</td><td style='border: 2px solid black;text-align:left;width:70%;'>"+txt_iddocumento+"</td><td style='width:5%'></td></tr>"+
              "<tr><td style='width:5%'></td><td style='border: 2px solid black;font-weight:bold;text-align:left;width: 20%;font-weight: bold;background-color: #E4E4E4'>NRO TR&Aacute;MITE</td><td  style='border: 2px solid black;text-align:left;width:70%;'>"+txt_nrodocumento+"</td><td style='width:5%'></td></tr>"+
              "<tr><td style='width:5%'></td><td style='border: 2px solid black;font-weight:bold;text-align:left;width: 20%;font-weight: bold;background-color: #E4E4E4'>TIPO DOCUMENTO</td><td  style='border: 2px solid black;text-align:left;width:70%;'>"+txt_tipodocumento+"</td><td style='width:5%'></td></tr>"+
              "<tr><td style='width:5%'></td><td style='border: 2px solid black;text-align:left;width: 20%;'><label>DESCRIPCI&Oacute;N</label></td><td style='border: 2px solid black;'><textarea autofocus='autofocus' rows='2' id='txt_asunto' class='form-control' style='resize: none' maxlength='150' placeholder='Descripci&oacute;n del tr&aacute;mite'></textarea></td><td style='width:5%'></td></tr> "+
              "<tr><td style='width:5%'></td><td style='width: 20%;'></td>"+
              "<td colspan='2' style='text-align:right'>"+
              "<button class='btn_swal btn btn-sm btn-outline-success btn_cerrar'><i class='fa fa-times'></i>&nbsp;CERRAR</button> "+
              "<button class='btn_swal btn btn-sm btn-success btn_rechazar'><i class='fa fa-ban'></i>&nbsp;RECHAZAR</button> "+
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
                postID:postID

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
                postID:postID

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
        type:'POST'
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
            cmb_tipodocumento:cmb_tipodocumento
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
    if (inicio == "Administrador" || inicio == "Secretario (a)") {
    } else {
        sesion();
        return ;
    }
    //$("#myBar_2").css("width", "0%");
    //var elem = document.getElementById("myBar_2");
    //elem.style.width = '0%';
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

    ValidacionInputRegistroTramite('txtdni', 'txtnombre', 'txtapepat', 'txtapemat', 'txtemail', 'txt_direccion', 'txt_nrodocumentos', '', 'txt_asunto', 'txt_ruc', 'txt_empresa', '');
    if (txtdni.length == 0 || txtnombre.length == 0 || txtapepat.length == 0 || txtapemat.length == 0 || txtemail.length == 0 || txt_direccion.length == 0 || txt_nrodocumentos.length == 0) {
        Swal.fire("Mensaje de Advertencia", "Porfavor <b>llene los campos vacios (*)</b>", "warning");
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
    if (txtformato.length>0) {
        if (txt_folios.length==0) {
            $("#txt_folios").removeClass('is-valid').addClass("is-invalid");
            return Swal.fire("Mensaje de Advertencia","Lo sentimos, al seleccionar un archivo debe indicar la cantidad de folios que contiene", "error");
        }else{
            $("#txt_folios").removeClass('is-invalid').addClass("is-valid"); 
        }
    }else{
        $("#txt_folios").removeClass('is-invalid').removeClass("is-valid");
    }
    $('#modal_procesar_datos').modal({backdrop: 'static', keyboard: false})
    $("#modal_procesar_datos").modal('show');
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

    form_data.append("txt_nrodocumentos", txt_nrodocumentos);
    form_data.append("txt_folios", txt_folios);
    form_data.append("txt_asunto", txt_asunto);
    form_data.append("txtformato", txtformato);
    form_data.append("postID", postID);

    form_data.append("cmb_area_copia", cmb_area_copia);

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
        url:'../controlador/usuario/controlador_combo_area_listar.php',
        type:'POST'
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
function combo_area_destino_interno(){
    $.ajax({
        url:'../controlador/usuario/controlador_combo_area_listar.php',
        type:'POST'
    })
    .done(function(resp){
        var data = JSON.parse(resp);

        if (data.length > 0) {
            cadena = "";
            cadena += "<option value='0'>SELECCIONE UNA UNIDAD DE DESTINO</option>";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
            }
            $("#cmb_area_destino").html(cadena);
        }
        else{
            var cadena = "<option value='0'>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_area_destino").html(cadena);
        }
    })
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
            buscar:usuario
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
function Buscar_reniec() {
    var dni = $("#txtdni").val();
    var input = document.getElementById('txtdni');
    if (localStorage.getItem('_token') == null) {
        Swal.fire({
            title: "Mensaje de Advertencia",
            html: "<b style='color:#9B0000;font-size:20px'>Acceso no autorizado!!!</b><br><b style='font-size:14px'><b style='color:#9B0000;'>Membres&iacute;a vencida</b>, para mayor informaci&oacute;n comun&iacute;quese con su proveedor</b>",
            imageUrl: "Vista/img/reniec.png",
            imageWidth: 120,
            imageHeight: 115,
            imageAlt: "Cargando...",
        });
        return;
    }
    if(input.value.length < 8) {
        $('#txtdni').focus();
        $("#txtdni").removeClass('is-valid').addClass("is-invalid");
        return Swal.fire("Mensaje de Advertencia","El campo <b>dni</b>  debe tener como minimo 8 d&iacute;gitos","warning");  
    }
    else{
        $("#txtdni").removeClass('is-invalid').addClass("is-valid");
    }
    $.ajax({
        url:'https://www.reniec.softnetpe.com/api/auth/dni',
        type:'POST',
        headers: { 
            'Authorization':'Bearer '+localStorage.getItem('_token'),
            'Content-Type': 'application/json' ,
            'X-Requested-With': 'XMLHttpRequest'
        },
        data:JSON.stringify({
            num_documento : dni,
        })
    })
    .done(function(resp) {
        if (resp['name']!=undefined) {
            $("#txtdni").prop('disabled',true);
            $("#btn_reniec").prop('disabled',true);
            $("#txtnombre").val(resp['name'].replace("'", ""));
            $("#txtapepat").val(resp['first_name'].replace("'", ""));
            $("#txtapemat").val(resp['last_name'].replace("'", ""));
        }else{
            $("#txtnombre").val("");
            $("#txtapepat").val("");
            $("#txtapemat").val("");
            Swal.fire("Mensaje de Advertencia","<b style='color:#9B0000'>Lo sentimos el dni ingresado no se encuentro en los archivos de la reniec</b>","warning");
        }
    })
    .fail(function( jqXHR, textStatus, errorThrown){
        if (jqXHR.status === 0) {
            Swal.fire("Mensaje de Error","<b>No se pudo procesar la solicitud,</b><b style='color:#9B0000;'>SIN ACCESO A INTERNET</b>","error");
        }
        if (jqXHR.status === 401) {
            Swal.fire({
                title: "Mensaje de Advertencia",
                html: "<b style='color:#9B0000;font-size:20px'>Acceso no autorizado!!!</b><br><b style='font-size:14px'><b style='color:#9B0000;'>Membres&iacute;a vencida</b>, Para mayor informaci&oacute;n comun&iacute;quese con su proveedor</b>",
                imageUrl: "img/reniec.png",
                imageWidth: 120,
                imageHeight: 115,
                imageAlt: "Cargando...",
            });
        }
    })
}

function limpiar_busqueda() {
    $('#txtdni').removeClass("is-invalid").removeClass("is-valid");
    $("#txtdni").prop('disabled',false);
    $("#btn_reniec").prop('disabled',false);
    $("#txtdni").val("");
    $("#txtnombre").val("");
    $("#txtapepat").val("");
    $("#txtapemat").val("");
}
function Buscar_reniec_interno() {
    var dni = $("#txtdni").val();
    var input = document.getElementById('txtdni');
    if (localStorage.getItem('_token') == null) {
        Swal.fire({
            title: "Mensaje de Advertencia",
            html: "<b style='color:#9B0000;font-size:20px'>Acceso no autorizado!!!</b><br><b style='font-size:14px'><b style='color:#9B0000;'>Membres&iacute;a vencida</b>, para mayor informaci&oacute;n comun&iacute;quese con su proveedor</b>",
            imageUrl: "img/reniec.png",
            imageWidth: 120,
            imageHeight: 115,
            imageAlt: "Cargando...",
        });
        return;
    }
    if(input.value.length < 8) {
        $('#txtdni').focus();
        $("#txtdni").removeClass('is-valid').addClass("is-invalid");
        return Swal.fire("Mensaje de Advertencia","El campo <b>dni</b>  debe tener como minimo 8 d&iacute;gitos","warning");  
    }
    else{
        $("#txtdni").removeClass('is-invalid').addClass("is-valid");
    }
    $.ajax({
        url:'https://www.reniec.softnetpe.com/api/auth/dni',
        type:'POST',
        headers: { 
            'Authorization':'Bearer '+localStorage.getItem('_token'),
            'Content-Type': 'application/json' ,
            'X-Requested-With': 'XMLHttpRequest'
        },
        data:JSON.stringify({
            num_documento : dni,
        })
    })
    .done(function(resp) {
        console.log(resp);
        //alert(resp.length);
        if (resp['name']!=undefined) {
            $("#txtdni").prop('disabled',false);
            $("#btn_reniec").prop('disabled',false);
            $("#txtnombre").val(resp['name'].replace("'", ""));
            $("#txtapepat").val(resp['first_name'].replace("'", ""));
            $("#txtapemat").val(resp['last_name'].replace("'", ""));
        }else{
            $("#txtnombre").val("");
            $("#txtapepat").val("");
            $("#txtapemat").val("");
            Swal.fire("Mensaje de Advertencia","<b style='color:#9B0000'>Lo sentimos el dni ingresado no se encuentro en los archivos de la reniec</b>","warning");
        }
    })
    .fail(function( jqXHR, textStatus, errorThrown){
        if (jqXHR.status === 0) {
            Swal.fire("Mensaje de Error","<b>No se pudo procesar la solicitud,</b><b style='color:#9B0000;'>SIN ACCESO A INTERNET</b>","error");
        } 
        Swal.fire({
            title: "Mensaje de Advertencia",
            html: "<b style='color:#9B0000;font-size:20px'>Acceso no autorizado!!!</b><br><b style='font-size:14px'><b style='color:#9B0000;'>Membres&iacute;a vencida</b>, para mayor informaci&oacute;n comun&iacute;quese con su proveedor</b>",
            imageUrl: "img/reniec.png",
            imageWidth: 120,
            imageHeight: 115,
            imageAlt: "Cargando...",
        });
    })
}
//=====================================================================================
//=====================================================================================
//=========================FUNCIONES PARA ENVIAR COPIA DE TRAMITE======================
//=====================================================================================
//=====================================================================================
function combo_areas_copias(){
    $.ajax({
        url:'../controlador/usuario/controlador_combo_area_listar.php',
        type:'POST',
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
        "destroy":true,
        "async": false ,
        "responsive": true,
        "autoWidth": false,
        "ajax":{
            "method":"POST",
            "url":"../controlador/enviar_copia/controlador_documento_secretaria_listar_copias.php",
            data:{
                txtidarea:txtidarea,
                combo_estado:combo_estado
            }
        },
        "columns":[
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
                idseguimiento:idseguimiento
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