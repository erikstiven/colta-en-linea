//clearInterval(iniciar_chat);
var iniciar_chat='';
var iniciar_mensajes = '';
clearInterval(iniciar_chat);
clearInterval(iniciar_mensajes);
function abrirModalConfigurarHorario() {
	var f = new Date();
	var fecha = f.getDate() + "/" + (f.getMonth() +1) + "/" + f.getFullYear();
	$('#modal_configurar_horario').modal({backdrop: 'static', keyboard: false})
  $("#modal_configurar_horario").modal("show");
  //buscar_horario();
  listar_dias_laborables();
}
function buscar_horario() {
	$.ajax({
		url:'../controlador/configuracion/controlador_configuracion.php',
		type:'POST'
	})
	.done(function(resp){
		var data = JSON.parse(resp);
		if (data.length > 0) {
			$("#txt_idhorario_principal").val(data[0][0]);
			$(function () {
			    $('.txt_hora_inicio').data("datetimepicker").date(data[0][1]);
			    $('.txt_hora_final').data("datetimepicker").date(data[0][2]);
			})
		}
	})
}
function buscar_horario_atencion() {
	$.ajax({
		url:'controlador/configuracion/controlador_configuracion.php',
		type:'POST',
		data:{
			validacion:''
		}
	})
	.done(function(resp){
		var data = JSON.parse(resp);
		if (data.length > 0) {
		    /*Swal.fire("Horario de atenci&oacute;n",
		    	"<br><b>De: "+data[0][1]+" <br>Hasta: "+data[0][2]+"</b>",
		    	"success");*/
			var f = new Date();
	    var findia_p = f.getDate() < 10 ? '0' + f.getDate() : '' + f.getDate();
	    var finmes_p = (f.getMonth() + 1) < 10 ? '0'+(f.getMonth()+1):''+(f.getMonth() + 1);
			var fecha = f.getFullYear()+"-"+finmes_p+"-"+findia_p;
			let dias = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
            let numeroDia = new Date(fecha);
			let nombreDia = (dias[numeroDia.getDay()]);
      
			//alert(nombreDia);
			let contenido = "<b style='color:#9B0000'>Solo podr&aacute;n procesar sus tramites en el horario indicado</b>";
			contenido+='<table style="width:100%;text-align:center;color:black !important;">'+
						'<tr>'+
							'<td style="text-align:center;font-weight:bold;background-color:#EEF1F1;">D&iacute;a</td>'+
							'<td style="text-align:center;font-weight:bold;background-color:#EEF1F1;">Hora Inicio</td>'+
							'<td style="text-align:center;font-weight:bold;background-color:#EEF1F1;">Hora Final</td>'+
							'<td style="text-align:center;font-weight:bold;background-color:#EEF1F1;">Laborable</td>'+
						'</tr>';
			let fuera_rango = '';
			let laborable   = '';
			let feriado   = '';
			for (var i = 0; i < data.length; i++) {
                contenido+='<tr>'+
						'<td style="text-align:center;font-weight:bold;background-color:#EEF1F1;">'+data[i][3]+'</td>'+
						'<td style="text-align:center;">'+data[i][1]+'</td>'+
						'<td style="text-align:center;">'+data[i][2]+'</td>'+
						'<td style="text-align:center;">'+data[i][4]+'</td>'+
					'</tr>';
				if (nombreDia==data[i][3]) {
					fuera_rango = data[i][5];
					laborable = data[i][4];
				}
				feriado = data[0][6];
            }
            
			contenido +='</table>';
			if (feriado > 0) {
				contenido +="<br><b style='color:#9B0000'>EL D&Iacute;A DE HOY ES FERIADO</b>";
			}else{
				if (laborable=='NO' ) {
					contenido +="<br><b style='color:#9B0000'>EL D&Iacute;A DE HOY ES NO LABORABLE</b>";
				}else{
					if (fuera_rango=='0' ) {
						contenido +="<br><b style='color:#9B0000'>ESTA FUERA DEL RANGO DE HORARIO</b>";
					}
				}
			}
	      	//return alert(laborable+" || "+fuera_rango+" || "+feriado);
			if (laborable=='NO' || fuera_rango =='0' || feriado > 0) {
				//return alert("");
				Swal.fire({
	        title: "Mensaje de Advertencia",
					html: contenido,
			        type: "warning",
			        showCancelButton: true,
			        confirmButtonColor: '#3085d6',
			        confirmButtonText: "<b>ESTA BIEN</b>",
			        showCancelButton: false,
			        showConfirmButton: false,
			        allowOutsideClick: false,
			        allowEscapeKey:false,
			        allowEnterKey:false,
			        focusConfirm:false
			    })
	            //alert("aqui va tu ruta");
	            //window.open("http://softnetpe.com"); 
		    }else{
			    Swal.fire({
			        title: "Mensaje de Advertencia",
							html: contenido,
			        type: "warning",
			        //showCancelButton: true,
			        confirmButtonColor: '#3085d6',
			        //cancelButtonColor: '#d33',
			        confirmButtonText: "<b>ESTA BIEN</b>",
			        //cancelButtonText: "<b>NO</b>",
			        showCancelButton: false,
			        allowOutsideClick: false,
			        allowEscapeKey:false,
			        allowEnterKey:false,
			        focusConfirm:false
			    })
			    .then((willDelete) => {
			        if (willDelete.value) {
			            
			        }
			    });
		    }
		}
	})
}
function actualizar_horario() {
	var id         = $("#txt_idhorario_principal").val();
    var txt_inicio = $('#txt_hora_inicio').val();
    var txt_final  = $('#txt_hora_final').val();
    var combo_laborable  = $('#combo_laborable').val();
    var horareal = "";
	var tiempo = txt_inicio.split(" ");
	if (tiempo[1]=="PM") {
		var minhor = tiempo[0].split(":");
		if (minhor[0]=="12") {
			horareal = "12:"+minhor[1];
		}
		if (minhor[0]=="1") {
			horareal = "13:"+minhor[1];
		}
		if (minhor[0]=="2") {
			horareal = "14:"+minhor[1];
		}
		if (minhor[0]=="3") {
			horareal = "15:"+minhor[1];
		}
		if (minhor[0]=="4") {
			horareal = "16:"+minhor[1];
		}
		if (minhor[0]=="5") {
			horareal = "17:"+minhor[1];
		}
		if (minhor[0]=="6") {
			horareal = "18:"+minhor[1];
		}
		if (minhor[0]=="7") {
			horareal = "19:"+minhor[1];
		}
		if (minhor[0]=="8") {
			horareal = "20:"+minhor[1];
		}
		if (minhor[0]=="9") {
			horareal = "21:"+minhor[1];
		}
		if (minhor[0]=="10") {
			horareal = "22:"+minhor[1];
		}
		if (minhor[0]=="11") {
			horareal = "23:"+minhor[1];
		}
	}
	else{
		var minhor = tiempo[0].split(":");
		if (minhor[0]=="12") {
			horareal = "00:"+minhor[1];
		}else{
			horareal = tiempo[0];
		}
	}

	var horareal_final = "";
	var tiempo_final = txt_final.split(" ");
	if (tiempo_final[1]=="PM") {
		var minhor_final = tiempo_final[0].split(":");
		if (minhor_final[0]=="12") {
			horareal_final = "12:"+minhor_final[1];
		}
		if (minhor_final[0]=="1") {
			horareal_final = "13:"+minhor_final[1];
		}
		if (minhor_final[0]=="2") {
			horareal_final = "14:"+minhor_final[1];
		}
		if (minhor_final[0]=="3") {
			horareal_final = "15:"+minhor_final[1];
		}
		if (minhor_final[0]=="4") {
			horareal_final = "16:"+minhor_final[1];
		}
		if (minhor_final[0]=="5") {
			horareal_final = "17:"+minhor_final[1];
		}
		if (minhor_final[0]=="6") {
			horareal_final = "18:"+minhor_final[1];
		}
		if (minhor_final[0]=="7") {
			horareal_final = "19:"+minhor_final[1];
		}
		if (minhor_final[0]=="8") {
			horareal_final = "20:"+minhor_final[1];
		}
		if (minhor_final[0]=="9") {
			horareal_final = "21:"+minhor_final[1];
		}
		if (minhor_final[0]=="10") {
			horareal_final = "22:"+minhor_final[1];
		}
		if (minhor_final[0]=="11") {
			horareal_final = "23:"+minhor_final[1];
		}
	}
	else{
		var minhor_final = tiempo_final[0].split(":");
		if (minhor_final[0]=="12") {
			horareal_final = "00:"+minhor_final[1];
		}else{
			horareal_final = tiempo_final[0];
		}
	}

    $.ajax({
		url:'../controlador/configuracion/controlador_actualizar_horario.php',
		type:'POST',
		data:{
			id:id,
			txt_inicio:horareal,
			txt_final:horareal_final,
			combo_laborable:combo_laborable,
			validacion:''
		}
	})
	.done(function(resp){
		if (resp>0) {
			Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente actualizados,<b> nuevo horario registrado</b>","success")
            .then ( ( value ) =>  {
                $("#modal_configurar_horario_editar").modal("hide");
                tbl_laborable.ajax.reload();
            });
		}else{
			Swal.fire("Mensaje de Error","No se pudo actualizar el horario","error");
		}
	})
}
function Limpiar_POST_cuenta() {
	$("#txtactual").val("");
	$("#txtnueva").val("");
	$("#txtrepetir").val("");
}
function abrirModalExportar() {
	const today = new Date().toISOString().split('T')[0]; // Obtener la fecha actual en formato YYYY-MM-DD
	$("#txt_fechaincioEXPO").val(today); // Asignar la fecha actual al input de fecha de inicio
	$("#txt_fechafinEXPO").val(today);   // Asignar la fecha actual al input de fecha de fin
    $("#combo_estado_reporte").val("%").trigger("change");  
    $('#modal_reporte_tramite').modal({backdrop: 'static', keyboard: false});
    $("#modal_reporte_tramite").modal("show");
}

function reportar_pdf() {
    var txt_fechaincio = $("#txt_fechaincioEXPO").val();  
    var txt_fechafin = $("#txt_fechafinEXPO").val();  
    var estado = $("#combo_estado_reporte").val();  
    if (txt_fechaincio.length === 0) {
        return Swal.fire("Falta Seleccionar fecha inicio", "", "warning");
    }
    if (txt_fechafin.length === 0) {
        return Swal.fire("Falta Seleccionar fecha fin", "", "warning");
    }

    window.open("MPDF/REPORTES/generar_pdf_tramites_general.php?fecnainicio=" + txt_fechaincio + "&fecnafin=" + txt_fechafin + "&estado=" + estado + "#zoom=100");
}

function VerificarUsuario(){
	var u = $("#txt_usuario").val();
	var p = $("#txt_pass").val();
	if (u.length == 0 || p.length == 0) {
		Swal.fire("Campos incompletos!!","");
	}else{
		$.ajax({
			url:'controlador/usuario/controlador_verificar_usuario.php',
			type:'POST',
			data:{
				user:u,
				pass:p,
				validacion:''
			}
		})
		.done(function(resp){
			if (resp==0) {
				var resultado="";
				resultado = 'Usuario y/o contrase\u00f1a incorrectas';
			    Swal.fire("Mensaje de error",resultado,"error");
			}else{
				var data = JSON.parse(resp);
				if (data[0][9]!='Administrador') {
					if (data[0][18]=="INACTIVO"){
						return Swal.fire("Lo sentimos la cuenta "+u+" pertenece a un trabajador suspendido","Para mas informaci&oacute;n comuniquese con su administrador","warning");
					}
				}			
				
				if (data[0][7]=="INACTIVO"){
					return Swal.fire("Mensajde de advertencia","Lo sentimos la cuenta "+u+" esta suspendida"+"<br>Para mas informaci&oacute;n comuniquese con su administrador","warning");
				}
				if (data[0][21]=="INACTIVO"){
					return Swal.fire("Mensajde de advertencia","Lo sentimos la Unidad de su cuenta "+u+" esta suspendida"+"<br>Para mas informaci&oacute;n comuniquese con su administrador","warning");
				}
				$.ajax({
					url:'controlador/usuario/controlador_iniciar_sesion.php',
					type:'POST',
					data:{
						iduser:data[0][0],
						user:data[0][1],
						tipousuario:data[0][9],
						idtrabajador:data[0][5]
					}
				})
				.done(function(resp){
					let timerInterval
					Swal.fire({
					  title: 'Bienvenido datos correctos',
					  html: 'Usted sera redireccionado en <b></b> milliseconds.',
					  timer: 2000,
					  timerProgressBar: true,
					  allowOutsideClick: false,
				      allowEscapeKey:false,
				      allowEnterKey:false,
				      focusConfirm:false,
					  onBeforeOpen: () => {
						Swal.showLoading()
						timerInterval = setInterval(() => {
						  const content = Swal.getContent()
						  if (content) {
							const b = content.querySelector('b')
							if (b) {
							  b.textContent = Swal.getTimerLeft()
							}
						  }
						}, 100)
					  },
					  onClose: () => {
						clearInterval(timerInterval)
					  }
					}).then((result) => {
					  /* Read more about handling dismissals below */
					  if (result.dismiss === Swal.DismissReason.timer) {
						location.reload(true);
					  }
					})
				
				})
			}
		})
	}
}
function traer_administrador(){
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
		$("#txtemail_perfil").val("");
		if (data.length > 0) {
			if (data[0][8]!=="") {
				$("#lb_area").html(data[0][19]);
				$("#lb_cargo").html(data[0][9]);
				$("#txtnombrearea_principal").val(data[0][19]);
			}else{
				//$("#lb_area").html("");
			}
			$("#lb_correo_usuario").html(data[0][22]);
			$("#lb_nombreusuario").html(data[0][10]+" "+data[0][11]+" "+ data[0][12]);
			$("#txtoriginal").val(data[0][2]);

			$("#txtdni_perfil").val(data[0][15]);
			$("#txtnombre_perfil").val(data[0][10]);
			$("#txtapepat_perfil").val(data[0][11]);
			$("#txtapemat_perfil").val(data[0][12]);
			$("#txtemail_perfil").val(data[0][17]);		
			$("#txtcelular_perfil").val(data[0][16]);
			$("#txt_direccion_perfil").val(data[0][23]);
			$("#txtidarea_principal").val(data[0][8]);
			$('#txt_fecha_perfil').data("datetimepicker").date(data[0][14]);
			$("#div_fotoperfil2").html('<img  class="img-circle" style="width: 45px;height: 45px;" src="empleado/'+ data[0][24]+'" alt="...">');
			if (data[0][24]!="") {
				var cadena = '<img src="empleado/'+data[0][24]+'" class="kv-preview-data file-preview-image file-zoom-detail" align="center" style="width: 54%;height:auto;text-align:center">';
				$("#div_fotoperfil").html(cadena);
			}else{
				var cadena =  '<br><br><label>NO EXISTE IMAGEN</label><br><br><br>';
				$("#div_fotoperfil").html(cadena);
			}
			var fotoPerfil = data[0][24];
			if (fotoPerfil != "") {
				$("#avatar-img").attr("src", "empleado/" + fotoPerfil);
				var cadena = '<img src="empleado/'+fotoPerfil+'" class="kv-preview-data file-preview-image file-zoom-detail" align="center" style="width: 54%;height:auto;text-align:center">';
				$("#div_fotoperfil").html(cadena);
			} else {
				var cadena =  '<br><br><label>NO EXISTE IMAGEN</label><br><br><br>';
				$("#div_fotoperfil").html(cadena);
			}
			$("#txt_razon_empresa").val(data[0][25]);
    		$("#txt_email_empresa").val(data[0][26]);
			$("#txt_correo_contrasena").val(data[0][33]);
			$("#txt_smtp").val(data[0][34]);
    		$("#txt_codigo_empresa").val(data[0][27]);
    		$("#txt_celular_empresa").val(data[0][28]);
    		$("#txt_direccion_empresa").val(data[0][29]);
    		$("#txt_idempresa").val(data[0][31]);
    		$("#lb_razon").html('<a href="https://www.facebook.com/softnetpe/" target="_blank">'+data[0][25]+'.<a>');
    		$("#lb_logo").html('<img src="usuario/'+data[0][30]+'" width="70%" alt="">');
    		$("#li_1").attr("href",'usuario/'+data[0][30] );
    		if (data[0][32]!="") {
				var cadena = '<img src="empleado/'+data[0][32]+'" class="kv-preview-data file-preview-image file-zoom-detail" align="center" style="width: 54%;height:auto;text-align:center">';
				$("#div_firma").html(cadena);
				$("#txt_ruta").val(data[0][32]);
			}else{
				var cadena =  '<br><br><label>NO EXISTE FIRMA DIGITAL</label><br><br><br>';
				$("#div_firma").html(cadena);
				$("#txt_ruta").val("");
			}
			Traer_Widget_Area(data[0][8]);
		}
	})
}
function TraerNotificacion(){

	var tipo_usuario  = $("#txttipo_usuario_principal").val();
	let txtidarea  = $("#txtidarea_principal").val();
  $.ajax({
	url:'../controlador/usuario/controlador_traer_notificacion.php',
	type:'POST',
	data:{
		txtidarea:txtidarea,
		tipo_usuario:tipo_usuario,
		validacion:''
	}

  }).done(function(resp){
	let data = JSON.parse(resp);
	let llenardata = "";
	if(data.length>0){
		document.getElementById('lbl_contador').innerHTML=data.length;
		for (let i = 0; i < data.length; i++) {
		  llenardata+='<a href="#" class="dropdown-item">'+
			'<div class="media">'+
			  '<div class="media-body">'+
			  ' <h3 class="dropdown-item-title">'+
				'<b>DOCUMENTO: </b>'+data[i][0]+''+
				  '<span class="float-right text-sm text-danger"><i class="fas fa-star"></i></span>'+
				'</h3>'+
				'<p class="text-sm"><b>Area: </b>'+data[i][18]+'</p>'+
				'<p class="text-sm text-muted"><i class="far fa-clock mr-1"></i><b>Fecha: </b>'+data[i][13]+'</p>'+
			  '</div>'+
			'</div>'+
		  '</a>';
		}
		document.getElementById('div_cuerpo').innerHTML=llenardata;
	}else{
		document.getElementById('lbl_contador').innerHTML="0";
	} 
  })
}
function abrirModalusuario(){
    Limpiar_POST_cuenta();
    traer_administrador();
	$('#modal_cuenta').modal({backdrop: 'static', keyboard: false})
	$("#modal_cuenta").modal("show");
}
function Editar_cuenta(){
	var usuario = $("#txtusuario").val();
	var actual  = $("#txtactual").val();
	var nueva   = $("#txtnueva").val();
	var repetir = $("#txtrepetir").val();
	var original= $("#txtoriginal").val();
	//Swal.fire("Mensaje de Advertencia","Opci&oacute;n bloqueada para la demo","warning");
    //return;
	if (actual.length==0 || nueva.length==0 || repetir.length==0) {
		return Swal.fire("Mensaje de Advertencia","<b>Falta llenar campos</b>","warning");
	}
	if (nueva != repetir) {
		return Swal.fire("Mensaje de Advertencia","Debes ingresar la misma clave dos veces para confirmar","warning");
	}
	$.ajax({
		type:'POST',
		url:'../controlador/usuario/controlador_cuenta_actualizar.php',
		data:{
			_usuario:usuario,
			_actual:actual,
			_nueva:nueva,
			_original:original,
			validacion:''
		}
	})
	.done(function(resp){
		if (resp==2) {
			return Swal.fire("Mensaje de Advertencia","La clave actual ingresada no coincide con la clave actual almacenada","warning");
		}
		if (resp>0) {
			Swal.fire("Mensaje de Confirmaci\u00F3n","Su cuenta fue Actualizada con &eacute;xito!!!","success")
			.then ( ( value ) =>  {
				Limpiar_POST_cuenta();
                $("#modal_cuenta").modal('hide');
            }); 
		}else{
			Swal.fire("Mensaje de error","No se pudo actualizar su Cuenta!!!","error");
		}
	})
}
function validar_email(email) {
	var regex = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
	return regex.test(email) ? true : false;
}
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
function abrirModalCuentaEmpresa(){
  traer_administrador();
  $('.form-control').removeClass("is-invalid").removeClass("is-valid");
  $("#txtformato_foto_empresa").val("");
  $("#txt_archivo_foto_empresa").val("");
  $("#lb_archivo_foto_empresa").html("Seleccionar Archivo");
	$('#modal_empresa').modal({backdrop: 'static', keyboard: false})
	$("#modal_empresa").modal("show");
}
function abrirModalCuentaPerfil(){
    traer_administrador();
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
	$('#modal_perfil').modal({backdrop: 'static', keyboard: false})
	$("#modal_perfil").modal("show");
}
function abrirModalFotoPerfil(){
    traer_administrador();
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    $("#txtformato_foto").val("");
    $("#txt_archivo_foto").val("");
    $("#lb_archivo_foto").html("Seleccionar Archivo");
    traer_idunico_principal();
	$('#modal_foto_perfil').modal({backdrop: 'static', keyboard: false})
	$("#modal_foto_perfil").modal("show");
}
function abrirModalFirmaDigital(){
    traer_administrador();
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    $("#txtformato_firma").val("");
    $("#txt_archivo_firma").val("");
    $("#lb_archivo_firma").html("Seleccionar Archivo");
	$('#modal_firma_digital').modal({backdrop: 'static', keyboard: false})
	$("#modal_firma_digital").modal("show");
}
function ValidacionInputActualizacion_empresa(razon,email,codigo,celular,direccion,contrasena,smtp){
	Boolean($("#"+razon).val().length>0) ? $("#"+razon).removeClass('is-invalid').addClass("is-valid") : $("#"+razon).removeClass('is-valid').addClass("is-invalid"); 
	Boolean($("#"+email).val().length>0) ? $("#"+email).removeClass('is-invalid').addClass("is-valid") : $("#"+email).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+contrasena).val().length>0) ? $("#"+contrasena).removeClass('is-invalid').addClass("is-valid") : $("#"+contrasena).removeClass('is-valid').addClass("is-invalid"); 
	Boolean($("#"+smtp).val().length>0) ? $("#"+smtp).removeClass('is-invalid').addClass("is-valid") : $("#"+smtp).removeClass('is-valid').addClass("is-invalid");
	Boolean($("#"+codigo).val().length>0) ? $("#"+codigo).removeClass('is-invalid').addClass("is-valid") : $("#"+codigo).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+celular).val().length>0) ? $("#"+celular).removeClass('is-invalid').addClass("is-valid") : $("#"+celular).removeClass('is-valid').addClass("is-invalid"); 
    Boolean($("#"+direccion).val().length>0) ? $("#"+direccion).removeClass('is-invalid').addClass("is-valid") : $("#"+direccion).removeClass('is-valid').addClass("is-invalid"); 
}
function Editar_empresa() {
    var txt_idempresa       = $("#txt_idempresa").val();
    var txt_razon_empresa       = $("#txt_razon_empresa").val();
    var txt_email_empresa       = $("#txt_email_empresa").val();
	var txt_correo_contrasena   = $("#txt_correo_contrasena").val();
	var txt_smtp               = $("#txt_smtp").val();
    var txt_codigo_empresa      = $("#txt_codigo_empresa").val();
    var txt_celular_empresa     = $("#txt_celular_empresa").val();
    var txt_direccion_empresa   = $("#txt_direccion_empresa").val();
    var txtformato_foto_empresa = $("#txtformato_foto_empresa").val();

	ValidacionInputActualizacion_empresa('txt_razon_empresa','txt_email_empresa','txt_codigo_empresa','txt_celular_empresa','txt_direccion_empresa','txt_correo_contrasena','txt_smtp');
	if (txt_razon_empresa.length==0 || txt_email_empresa.length==0 || txt_codigo_empresa.length==0 || txt_celular_empresa.length==0 || txt_direccion_empresa.length==0 || txt_correo_contrasena.length==0 || txt_smtp.length==0) {
        return Swal.fire("Mensaje de Advertencia","Porfavor <b>llene los campos vac&iacute;os (*)</b>","warning");
    }
    if (txt_email_empresa.length>0) {
        if (validar_email(txt_email_empresa)) {
            $("#txt_email_empresa").removeClass('is-invalid').addClass("is-valid"); 
        }else{
            $("#txt_email_empresa").removeClass('is-valid').addClass("is-invalid");
            return Swal.fire("Lo sentimos, formato de email de la empresa no es valido.","", "error");
            
        }   
    }
    var form_data = new FormData();
    form_data.append("txt_archivo", $('#txt_archivo_foto_empresa')[0].files[0]);
    form_data.append("txt_idempresa", txt_idempresa);
    form_data.append("txt_razon_empresa", txt_razon_empresa);
    form_data.append("txt_email_empresa", txt_email_empresa);
	form_data.append("txt_correo_contrasena", txt_correo_contrasena);
	form_data.append("txt_smtp", txt_smtp);
    form_data.append("txt_codigo_empresa", txt_codigo_empresa);
    form_data.append("txt_celular_empresa", txt_celular_empresa);
    form_data.append("txt_direccion_empresa", txt_direccion_empresa);
    form_data.append("txtformato", txtformato_foto_empresa);
    form_data.append("validacion", '');

    $.ajax({
        url: '../controlador/usuario/controlador_actaualizar_empresa.php',
        type: 'POST',
        contentType: false,
        processData: false,
        data: form_data
        
    }).always(function (){
    }).done(function (resp) {
        $("#btn_subir").removeClass("disabled");
        if (resp!=10) {
            $('body').css('padding-right','0');
            if(resp!=0){
            	Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente actualizados,<b> datos de su empresa modificados</b>","success")
                .then ( ( value ) =>  {
                    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
                    document.getElementById("formulario_empresa").reset();
                    traer_administrador();
                    $("#modal_empresa").modal("hide");
                });
            }else{
                Swal.fire("Mensaje de Error","Lo sentimos no se pudo completar la actualizaci&oacute;n","error");
            }
        }
    })
}
function traer_idunico_principal() {
    $.ajax({
        url:'../controlador/documento/controlador_generar_codigo.php',
        type:'POST'
    })
    .done(function(resp){
        $("#postID_principal").val(resp);
    })
}
function editar_foto() {
	var formato = $("#txtformato_foto").val();
	if (formato.length==0) {
		Swal.fire("Mensaje de Advertencia","<b>seleccione foto de perfil</b>","warning");
        var form = document.getElementById("form_editar_foto");
        form.onsubmit = function(e){
            e.preventDefault();
        }
        return false;
	}

	$(document).on('submit', '#form_editar_foto', function() { 
        $("#btn_subirfoto").attr("disabled",true);
        var data = $(this).serialize(); 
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
            type : 'POST',
            mimeType: "multipart/form-data",
            url:'../controlador/usuario/controlador_usuario_foto_perfil.php',
            data:  new FormData(this),
            contentType: false,
                  cache: false,
            processData:false,
            success:function(resp) {
                $("#btn_subirfoto").attr("disabled",false);
                if (resp!=10) {
                    if(resp!=0){
                        if (resp==1) {
                            $("#txt_archivo_comprobante").val("");
                            Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente actualizados, <b>Foto de perfil actualizado</b>","success")
                            .then ( ( value ) =>  {
                                traer_idunico_principal();
                                $("#txtformato_foto").val("");
                                $("#txt_archivo_foto").val("");
                                $("#lb_archivo_foto").html("Seleccionar Archivo");
                                $("#modal_foto_perfil").modal('hide');
                                traer_administrador();
                            });
                        }
                        
                    }else{
                        Swal.fire("Mensaje de Error","Lo sentimos no se pudo completar el registro","error");
                        traer_idunico_principal();
                    }
                }
            }  
        });
        return false;
    });
}
function Editar_Perfil(){
    //Swal.fire("Mensaje de Advertencia","Opci&oacute;n bloqueada para la demo","warning");
    //return;
	var id        = $("#txtidtrabajador_principal").val();
	var nrodocumento  = $("#txtdni_perfil").val();
	var nombre    = $("#txtnombre_perfil").val();
	var apepat    = $("#txtapepat_perfil").val();
	var apemat    = $("#txtapemat_perfil").val();
	var fecnacimiento = $("#txt_fechanacimiento_perfil").val();    	
	var celular   = $("#txtcelular_perfil").val();
	var email     = $("#txtemail_perfil").val();
	var direccion = $('#txt_direccion_perfil').val();  

	if(nombre.length==0 || apepat.length==0 || apemat.length==0 || direccion.length==0 || fecnacimiento.length==0){
	  return   Swal.fire("Mensaje de Advertencia","Porfavor llene los campos vacios","warning");
	}
	var fechaactual = new Date();
    var anio = fechaactual.getFullYear();
	var fecha = fecnacimiento.split('/');
	var edad =  anio - fecha[2];
	var fecnacimiento = fecha[2] + '-' + fecha[1] + '-' + fecha[0];
	if(edad<18){
		return   Swal.fire("Mensaje de Advertencia","El empleado debe ser mayor de edad","warning");
	}
	if (validar_email(email)) {
	}else{
	  return Swal.fire("Mensaje de Error","Lo sentimos, formato de email ingresado no es valido.", "error");
	}
	  $.ajax({
		url:'../controlador/empleado/controlador_empleado_editar.php',
		type:'POST',
		data:{
			id:id,
			nrodocumento:nrodocumento,
			nombre:nombre,
			apepat:apepat,
			apemat:apemat,
			fecnacimiento:fecnacimiento,
			celular:celular,
			email:email,
			direccion:direccion,
			estado:'ACTIVO',
			validacion:''
		}
	})
	.done(function(resp){
		if (resp > 0) {
		  if (resp==1) {
		  	traer_administrador();
		  	
			Swal.fire("Mensaje de Confirmaci\u00F3n","<b>Perfil</b> correctamente actualizado","success")
			.then ( ( value ) =>  {
				$("#modal_perfil").modal('hide');
			});				
		  }else {
			Swal.fire("Mensaje de Advertencia","Lo sentimos, el nro de documento ingresado ya esta registrado en nuestra data","warning")       		
		  }
		}else{
		  Swal.fire("Mensaje de Error","Lo sentimos, no se pudo completar el registro","error")
		}
	})
}
var table;
function listar_usuario_admin(){
    table = $("#tabla_usuario").DataTable({
		"ordering":false,   
		"pageLength":10,
		"destroy":true,
		"async": false ,
		"responsive": true,
    	"autoWidth": false,
      "ajax":{
        "method":"POST",
				"url":"../controlador/usuario/controlador_usuario_listar.php",
				data:{
					validacion:''
				}
      },
      "columns":[
		  {"defaultContent":""},
          {"data":"usu_usuario"},
          {"data":"usu_rol"},
          {"data":"empleado"},   
		  {"data":"area_nombre"},
		  {"data":"usu_estatus",
			render: function (data, type, row ) {
			    return "<button style='font-size:13px;width:100%;' class='editar_clave btn-sm btn btn-warning ' type='button'><i class='fa fa-lock'></i><b></b></button>";			
			}
		  },
		  {"data": "usu_estatus",
			render: function (data, type, row) {
				if (row.usu_id == "1" || row.usu_id == "2" || row.usu_id == "3") {
					return "<button style='font-size:13px;width:100%;' class='editar_usuario btn-sm btn btn-primary' type='button'><i class='fa fa-edit'></i><b></b></button>";
				} else {
					if (row.usu_rol == "ADMINISTRADOR" || row.usu_rol == "RECEPCION") {
						return "<button style='font-size:13px;width:100%;' class='editar_usuario btn-sm btn btn-success' disabled type='button'><i class='fa fa-edit'></i><b></b></button>";
					} else {
						if (data == "ACTIVO") {
							return "<button style='font-size:13px;width:100%;' class='editar_usuario btn-sm btn btn-success' type='button'><i class='fa fa-edit'></i><b></b></button>";
						}
						if (data == "INACTIVO") {
							return "<button style='font-size:13px;width:100%;' class='editar_usuario btn-sm btn btn-success' type='button'><i class='fa fa-edit'></i><b></b></button>";
						}
					}
				}
			}
		},
		  {"data":"usu_estatus",
			render: function (data, type, row ) {
				if (row.usu_id=="1" || row.usu_id=="2" || row.usu_id=="3") {
			       return "<button style='font-size:13px;width:100%;' class=' btn btn-danger btn-sm' disabled type='button'><i class='fa fa-user-times'></i><b></b></button>";
				}else{
				    if (data=="ACTIVO") {
				       return "<button style='font-size:13px;width:100%;' class='editar_estatus_inactivo btn-sm btn btn-danger' type='button'><i class='fa fa-user-times'></i><b></b></button>";
				    }
				    if (data=="INACTIVO") {
				       return "<button class='editar_estatus_activo btn-sm btn btn-success' style='font-size:13px;width:100%;' type='button' ><i class='fa fa-plus'></i>&nbsp;<b>Activar</b></button>";
				    }
			    }
			}
		  },
      ],
      "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
        	$($(nRow).find("td")[0]).css('text-align', 'center' );
        	$($(nRow).find("td")[5]).css('text-align', 'center' );
        	$($(nRow).find("td")[0]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[1]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[2]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[5]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[6]).css('word-wrap', 'break-word' );
        },
        "language":idioma_espanol,
        select: true
	});
	table.on( 'draw.dt', function () {
        var PageInfo = $('#tabla_usuario').DataTable().page.info();
        table.column(0, { page: 'current' }).nodes().each( function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        } );
    } );
}
$('#tabla_usuario').on('click','.editar_estatus_activo',function(){
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
	usuario     =  data.usu_usuario,
	idusuario     =  data.usu_id;
	
	Swal.fire({
		title: "Mensaje de advertencia",
		html: "¿Seguro que deseas <label style='color:#9B0000;'>activar</label> el usuario <label style='color:#9B0000;'>"+usuario+"</label> ?",
		type: "warning",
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
			Modificar_Estatus(idusuario,'ACTIVO');
		}
	});
});
$('#tabla_usuario').on('click','.editar_estatus_inactivo',function(){
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
	usuario     =  data.usu_usuario,
	idusuario     =  data.usu_id;
	Swal.fire({
		title: "Mensaje de advertencia",
		html: "¿Seguro que deseas <label style='color:#9B0000;'>desactivar</label> el usuario <label style='color:#9B0000;'>"+usuario+"</label> ?",
		type: "warning",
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
			Modificar_Estatus(idusuario,'INACTIVO');
		}
	});
});
$('#tabla_usuario').on('click', '.editar_usuario', function () {
    var data = table.row($(this).parents('tr')).data();
    if (table.row(this).child.isShown()) {
        var data = table.row(this).data();
    }
    var usuario = data.usu_usuario,
        tipousuario = data.usu_rol,
        empleado = data.empleado,
        idarea = data.area_cod,
        area_nombre = data.area_nombre,
        idempleado = data.empleado_id,
        idusuario = data.usu_id,
        iddireccion = data.direccion_cod,
        direccion_nombre = data.direccion_nombre;
		cargo_nombre = data.cargo_nombre;

    $("#txt_tipousuario").val(tipousuario);
    $("#txt_usuario").val(usuario);
    $("#txt_empleado").val(empleado);
    $("#txt_idsuario").val(idusuario);
    $("#txt_direccion_cod_editar").val(iddireccion);
    $("#txt_area_cod_editar").val(idarea);
    $("#txt_cargo_cod_editar").val(data.usu_rolid);
	$("#txt_cargo_cod_editarn").val(data.usu_rol);
    combo_direccion_editar(iddireccion, direccion_nombre, idarea, data.usu_rolid);
	combo_empleado_editar(idempleado,empleado);
	
	// Check if the user ID is 1, 2, or 3
    if (idusuario == "1" || idusuario == "2" || idusuario == "3") {
        $("#cmb_direccion_editar").attr("disabled", true);
        $("#cmb_area_editar").attr("disabled", true);
        $("#cmb_cargo_editar").attr("disabled", true);
        
        // Manually set the value and text for the cargo select
        var cargoSelect = $("#cmb_cargo_editar");
        cargoSelect.html("<option value='" + data.usu_rolid + "'>" + cargo_nombre + "</option>");
    } else {
        $("#cmb_direccion_editar").attr("disabled", false);
        $("#cmb_area_editar").attr("disabled", false);
        $("#cmb_cargo_editar").attr("disabled", false);
        
        combo_cargo_editar(idarea, data.usu_rolid);
    }

    $('#modal_editar_usuario').modal({backdrop: 'static', keyboard: false});
    $("#modal_editar_usuario").modal("show");
});
$('#tabla_usuario').on('click','.editar_clave',function(){
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
	usuario     =  data.usu_usuario,
	tipousuario =  data.usu_rol,
	empleado    =  data.empleado,
	idarea      =  data.area_cod,
	area_nombre =  data.area_nombre,
	idusuario   =  data.usu_id;
	$("#txt_idsuario_configuracion").val(idusuario);
	$("#txt_usuario_configuracion").val(usuario);
	$("#txt_empleado_configuracion").val(empleado);
	$("#txt_clave_configuracion").val("");
	$('.form-control').removeClass("is-invalid").removeClass("is-valid");
	$('#modal_configuracion').modal({backdrop: 'static', keyboard: false})
	$("#modal_configuracion").modal("show");
});
function filterGlobal () {
    $('#tabla_usuario').DataTable().search(
        $('#global_filter').val(),
    ).draw();
}
function Modificar_Clave() {
	var idusuario = $("#txt_idsuario_configuracion").val();
	var clave     = $("#txt_clave_configuracion").val();
	Boolean($("#txt_clave_configuracion").val().length>0) ? $("#txt_clave_configuracion").removeClass('is-invalid').addClass("is-valid") : $("#txt_clave_configuracion").removeClass('is-valid').addClass("is-invalid"); 
	if (clave.length==0) {
		return Swal.fire("Mensaje de advertencia","Tiene algunos campos vac&iacute;os","warning");
	}
	$.ajax({
		url:'../controlador/usuario/controlador_modificar_clave.php',
		type:'POST',
		data:{
			idusuario:idusuario,
			clave:clave,
			validacion:''
		}
	})
	.done(function(resp){
		if (resp > 0) {
			Swal.fire("Mensaje de Confirmaci\u00F3n","<b>Se modifico con exit&oacute; la contrase&ntilde;a del usuario</b>","success")
			.then ( ( value ) =>  {
				$("#modal_configuracion").modal("hide");
			});				
  
		}else{
		  Swal.fire("Mensaje de Error","Lo sentimos, no se pudo completar la modificaci\u00F3n","error")
		}
	})
}
function Modificar_Estatus(idusuario,estatus){
	$.ajax({
		url:'../controlador/usuario/controlador_modificar_estatus.php',
		type:'POST',
		data:{
			idusuario:idusuario,
			estatus:estatus,
			validacion:''
		}
	})
	.done(function(resp){
		if (resp > 0) {
			listar_usuario_admin();
			Swal.fire("Mensaje de Confirmaci\u00F3n","Estatus Modificado","success")
			.then ( ( value ) =>  {
			});				
  
		}else{
		  Swal.fire("Mensaje de Error","Lo sentimos, no se pudo completar la modificaci\u00F3n","error")
		}
	})
}

function combo_direccion_editar(iddireccion, direccion_nombre, idarea, idcargo) {
    $.ajax({
        url: '../controlador/direccion2/controlador_combo_direccion_listar.php',
        type: 'POST',
        data: {
            iddireccion: iddireccion,
            validacion: ''
        }
    })
    .done(function (resp) {
        var data = JSON.parse(resp);
        var cadena = "";
        if (data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i][0] + "'>" + data[i][1] + "</option>";
            }
            $("#cmb_direccion_editar").html(cadena);
            $("#cmb_direccion_editar").val(iddireccion).change();

            var primeraDireccion = data.find(direccion => direccion[0] == iddireccion);
            if (primeraDireccion) {
                $("#txt_direccion_cod_editar").val(primeraDireccion[0]);
                combo_area_editar(primeraDireccion[0], idarea, idcargo);
            }

            $("#cmb_direccion_editar").change(function () {
                var direccionSeleccionada = $(this).val();
                var direccion = data.find(function (direccion) {
                    return direccion[0] == direccionSeleccionada;
                });
                if (direccion) {
                    $("#txt_direccion_cod_editar").val(direccion[0]);
                    combo_area_editar(direccion[0]);
                }
            });
        } else {
            cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_direccion_editar").html(cadena);
        }
    });
}

function combo_area_editar(iddireccion, idarea, idcargo) {
    $.ajax({
        url: '../controlador/usuario/controlador_combo_area_editar_listar.php',
        type: 'POST',
        data: {
            validacion: '',
            iddireccion: iddireccion
        }
    })
    .done(function (resp) {
        var data = JSON.parse(resp);
        var cadena = "";
        if (data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i][0] + "'>" + data[i][1] + "</option>";
            }
            $("#cmb_area_editar").html(cadena);
            var areaSeleccionada = idarea ? idarea : data[0][0];
            $("#cmb_area_editar").val(areaSeleccionada).change();

            var primerArea = data.find(area => area[0] == areaSeleccionada);
            if (primerArea) {
                $("#txt_area_cod_editar").val(primerArea[0]);
                combo_cargo_editar(primerArea[0], idcargo);
            }

            $("#cmb_area_editar").change(function () {
                var areaSeleccionada = $(this).val();
                var area = data.find(function (area) {
                    return area[0] == areaSeleccionada;
                });
                if (area) {
                    $("#txt_area_cod_editar").val(area[0]);
                    combo_cargo_editar(area[0]);
                }
            });
        } else {
            cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_area_editar").html(cadena);
        }
    });
}

function combo_cargo_editar(idunidad, idcargo ) {
	var usuario = $("#txt_idsuario").val();
    $.ajax({
        url: '../controlador/usuario/controlador_combo_cargos_listar_editar.php',
        type: 'POST',
        data: {
            validacion: '',
            idunidad_id: idunidad,
			usuario: usuario
        }
    })
    .done(function (resp) {
        var data = JSON.parse(resp);
        var cadena = "";
        if (data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i][0] + "'>" + data[i][1] + "</option>";
            }
            $("#cmb_cargo_editar").html(cadena);
            var cargoSeleccionado = idcargo ? idcargo : data[0][0];
            $("#cmb_cargo_editar").val(cargoSeleccionado).change();

            var primerCargo = data.find(cargo => cargo[0] == cargoSeleccionado);
            if (primerCargo) {
                $("#txt_cargo_cod_editar").val(primerCargo[0]);
            }

            $("#cmb_cargo_editar").change(function () {
                var cargoSeleccionado = $(this).val();
                var cargo = data.find(function (cargo) {
                    return cargo[0] == cargoSeleccionado;
                });
                if (cargo) {
                    $("#txt_cargo_cod_editar").val(cargo[0]);
                }
            });
        } else {
            cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
            $("#cmb_cargo_editar").html(cadena);
        }
    });
}



function editar_usuario() {
    // Swal.fire("Mensaje de Advertencia","Opci&oacute;n bloqueada para la demo","warning");
    // return;
    var id_usuario = $("#txt_idsuario").val();
    var cmb_area   = $("#cmb_area_editar").val();
    var cmb_rol   = $("#cmb_cargo_editar").val();
    var id_empleado= $("#txt_empleado").val();
    $.ajax({
        url:'../controlador/usuario/controlador_usuario_editar.php',
        type:'POST',
        data:{
            id_usuario:id_usuario,
            cmb_area:cmb_area,
            id_empleado:id_empleado,
            validacion:'',
            cmb_rol:cmb_rol
        }
    })
    .done(function(resp){
        if (resp > 0) {
            if (resp == 1) {
                listar_usuario_admin();
                Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente actualizados, <b>usuario actualizado<b>","success")
                .then((value) => {
                    limpiarCampos_editar_usuario();
                    $("#modal_editar_usuario").modal('hide');
                });
            } else {
                Swal.fire("Mensaje de Advertencia","El Trabajador seleccionado ya cuenta con un usuario asignado a esa unidad","warning");
            }
        } else {
            Swal.fire("Mensaje de Error","Lo sentimos, no se pudo completar el registro","error");
        }
    });
}

function limpiarCampos_editar_usuario() {
    $("#txt_idsuario").val('');
    $("#txt_tipousuario").val('');
    $("#txt_usuario").val('');
    $("#txt_empleado").val('').trigger('change');
    $("#cmb_direccion_editar").val('').trigger('change');
    $("#cmb_area_editar").val('').trigger('change');
    $("#cmb_cargo_editar").val('').trigger('change');
}
function combo_area(){

	var iddireccion  = $("#txt_direccion_cod").val();
	$.ajax({
		url:'../controlador/usuario/controlador_combo_area_listar.php',
		type:'POST',
		data:{
			validacion:'',
			iddireccion : iddireccion
		}
	})
	.done(function(resp){
		var data = JSON.parse(resp);

		if (data.length > 0) {
			cadena = "";
			for (var i = 0; i < data.length; i++) {
                cadena += "<option value='" + data[i].area_cod + "'>" + data[i].area_nombre + "</option>";
            }
			$("#cmb_area_registro").html(cadena);
			// Mostrar datos del primer elemento en los inputs al cargar la página
			var primerarea = data[0];
			$("#txt_area_cod").val(primerarea.area_cod);
			
			// Llamar combo_cargo con el id de la primera area
			combo_cargo(primerarea.area_cod);

			
			// Actualizar datos al cambiar la selección del empleado
			$("#cmb_area_registro").change(function() {
				var areaSeleccionada = $(this).val();
				var area = data.find(function(area) {
					return area.area_cod == areaSeleccionada;
				});
				if (area) {
				// Mostrar en inputs de solo lectura
				$("#txt_area_cod").val(area.area_cod);
				combo_cargo(area.area_cod);
				}
				
			});
		}
		else{
			var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
			$("#cmb_area_registro").html(cadena);
		}
	})
}

function combo_rol(){
	$.ajax({
		url:'../controlador/usuario/controlador_combo_rol_listar.php',
		type:'POST',
		data:{
			validacion:''
		}
	})
	.done(function(resp){
		var data = JSON.parse(resp);

		if (data.length > 0) {
			cadena = "";
			for (var i = 0; i < data.length; i++) {
				cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
			}
			$("#cmb_rol_registro").html(cadena);
		}
		else{
			var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
			$("#cmb_rol_registro").html(cadena);
		}
	})
}

function combo_direccion(){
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
		  $("#cmb_direccion_registro").html(cadena);
  
		  // Mostrar datos del primer elemento en los inputs al cargar la página
		  var primeraDireccion = data[0];
		  $("#txt_direccion_cod").val(primeraDireccion.direccion_cod);
  
		  // Llamar combo_area con el id de la primera dirección
		  combo_area(primeraDireccion.direccion_cod);
  
		  // Actualizar datos al cambiar la selección de la dirección
		  $("#cmb_direccion_registro").change(function() {
			var direccionSeleccionada = $(this).val();
			var direccion = data.find(function(direccion) {
			  return direccion.direccion_cod == direccionSeleccionada;
			});
			// Mostrar en inputs de solo lectura
			$("#txt_direccion_cod").val(direccion.direccion_cod);
			combo_area(direccion.direccion_cod);
		  });
		} else {
		  var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
		  $("#cmb_direccion_registro").html(cadena);
		}
	  });
	
}
function combo_cargo(){
	var idunidad_id = $("#txt_area_cod").val();
	$.ajax({
		url:'../controlador/usuario/controlador_combo_cargos_listar_registro.php',
		type:'POST',
		data:{
			validacion:'',
			idunidad_id : idunidad_id
		}
	})
	.done(function(resp){
		var data = JSON.parse(resp);

		if (data.length > 0) {
			cadena = "";
			for (var i = 0; i < data.length; i++) {
				cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
			}
			$("#cmb_cargo_registro").html(cadena);
            // Mostrar datos del primer elemento en los inputs al cargar la página
			var primerCargo = data[0];
			$("#txt_cargo_cod").val(primerCargo.cargo_id);
			// Actualizar datos al cambiar la selección del empleado
			$("#cmb_cargo_registro").change(function() {
				var CargoSeleccionado = $(this).val ();
				var cargo = data.find(function(cargo){
					return cargo.cargo_id == CargoSeleccionado;
				});
				if (cargo){

				// Mostrar en inputs de solo lectura
				$("#txt_cargo_cod").val(cargo.cargo_id);
				}
			});
		}
		else{
			var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
			$("#cmb_cargo_registro").html(cadena);
		}
	})
	
}

function abrirModalRegistro(){
	$('.form-control').removeClass("is-invalid").removeClass("is-valid");
	$('#modal_registro_usuario').modal({backdrop: 'static', keyboard: false})
	$("#modal_registro_usuario").modal("show");
}


function ValidacionInputRegistroUsuario(usuario,clave){
	Boolean($("#"+usuario).val().length>0) ? $("#"+usuario).removeClass('is-invalid').addClass("is-valid") : $("#"+usuario).removeClass('is-valid').addClass("is-invalid"); 
	Boolean($("#"+clave).val().length>0) ? $("#"+clave).removeClass('is-invalid').addClass("is-valid") : $("#"+clave).removeClass('is-valid').addClass("is-invalid"); 
}
function Limpiar_POST_registro_usuario() {
    // Limpiar campos de texto
    $("#txt_usuario_registro").val("");
    $("#txt_clave_registro").val("");
    $("#txt_direccion_cod").val("");
    $("#txt_area_cod").val("");
}

function combo_empleado(){
	$.ajax({
		url:'../controlador/usuario/controlador_combo_empleado_listar.php',
		type:'POST',
		data:{
			validacion:''
		}
	})
	.done(function(resp){
		var data = JSON.parse(resp);

		if (data.length > 0) {
			cadena = "";
			for (var i = 0; i < data.length; i++) {
				cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
			}
			$("#cmb_empleado_registro").html(cadena);
			// Mostrar datos del primer elemento en los inputs al cargar la página
			var primerEmpleado = data[0];
			$("#txt_empleado_nombre").val(primerEmpleado.empleado);
			$("#txt_empleado_id").val(primerEmpleado.empleado_id);
			$("#txt_empleado_email").val(primerEmpleado.emple_email			);
			// Actualizar datos al cambiar la selección del empleado
			$("#cmb_empleado_registro").change(function() {
				var empleadoSeleccionado = $(this).val();
				var empleado = data.find(function(emp) {
					return emp.empleado_id == empleadoSeleccionado;
				});
				// Mostrar en inputs de solo lectura
				$("#txt_empleado_nombre").val(empleado.empleado);
				$("#txt_empleado_id").val(empleado.empleado_id);
				$("#txt_empleado_email").val(empleado.emple_email);
				
			});
		}
		else{
			var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
			$("#cmb_empleado_registro").html(cadena);
		}
		
	})
	// Llamada a la función para cargar empleados al cargar la página

}
function combo_rol_editar(idrol,rol){
	$.ajax({
		url:'../controlador/usuario/controlador_combo_rol_editar_listar.php',
		type:'POST',
		data:{
			validacion:'',
			idrol:idrol
		}
	})
	.done(function(resp){
		var data = JSON.parse(resp);

		if (data.length > 0) {
			var cadena = "";
			cadena += "<option value='"+idrol+"'>"+rol+"</option>";
			for (var i = 0; i < data.length; i++) {
				cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
			}
			$("#cmb_rol_editar").html(cadena);
			$("#cmb_rol_editar").val(idrol).trigger('change');
		}
		else{
			var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
			$("#cmb_rol_editar").html(cadena);
		}
	})
}

function combo_empleado_editar(idempleado,empleado){
	//alert(idempleado);
	$.ajax({
		url:'../controlador/usuario/controlador_combo_empleado_listar_editar.php',
		type:'POST',
		data:{
			idempleado:idempleado,
			validacion:''
			//empleado:empleado
		}
	})
	.done(function(resp){
		var data = JSON.parse(resp);
		var cadena = "";
			cadena += "<option value='"+idempleado+"'>"+empleado+"</option>";
		if (data.length > 0) {
			for (var i = 0; i < data.length; i++) {
				cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
			}
		}
		$("#txt_empleado").html(cadena);
		$("#txt_empleado").val(idempleado).trigger('change');
	})
}
function registrar_usuario(){
	var usuario  	= $("#txt_usuario_registro").val();
	var clave  		= $("#txt_clave_registro").val();
	var empleado 	= $("#cmb_empleado_registro").val();
	var area  		= $("#cmb_area_registro").val();
	var area_nombre = $('select[name="cmb_area_registro"] option:selected').text();
	var empleado_nombre = $('select[name="cmb_empleado_registro"] option:selected').text();
	var rol  		= $("#cmb_cargo_registro").val();
	var email_emp   =$("#txt_empleado_email").val();

	var nombre_empleado = $("#txt_empleado_nombre").val();
	if (usuario.length==0 || clave.length==0) {
		ValidacionInputRegistroUsuario('txt_usuario_registro','txt_clave_registro');
        return Swal.fire("Mensaje de Advertencia","Porfavor llene los campos vacios (*)","warning");
	}
	$.ajax({
		url:'../controlador/usuario/controlador_usuario_registro.php',
		type:'POST',
		data:{
			usuario:usuario,
			clave:clave,
			empleado:empleado,
			area:area,
			rol:rol,
			email:email_emp,
			nombre_empleado:nombre_empleado,
			validacion:''
		}
	})
	.done(function(resp){
		if (resp > 0) {
			if (resp==1) {
				$("#modal_registro_usuario").modal('hide');
				Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente registrados, <b>nuevo usuario registrado</b>","success")
				.then ( ( value ) =>  {
					Limpiar_POST_registro_usuario();
					listar_usuario_admin();
					combo_empleado();
				
				});				
			}else {
				if (resp==2) {
					Swal.fire("Mensaje de Advertencia","Lo sentimos, el emplado <label style='color:#9B0000;'>"+empleado_nombre+"</label> ya tiene un usuario registrado en la Unidad <label style='color:#9B0000;'>"+area_nombre+"</label>","warning")       		
				}else{
					Swal.fire("Mensaje de Advertencia","Lo sentimos, el usuario  <label style='color:#9B0000;'>"+usuario+"</label>  ya se encuentra registrado en nuestra data","warning")       		
				}
			}
		}else{
		  Swal.fire("Mensaje de Error","Lo sentimos, no se pudo completar el registro","error")
		}
	})
}
function Traer_Widget_Admin(){
	$.ajax({
		url:'../controlador/usuario/controlador_administrador_widget.php',
		type:'POST',
		data:{
			validacion:''
		}
	})
	.done(function(resp){
		var data = JSON.parse(resp);
		
		if (data.length > 0) {

			$("#admin_pendientes").html(data[0][0]);
			$("#admin_aceptados").html(data[0][2]);
			$("#admin_rechazados").html(data[0][1]);
		}
	})
}
function Traer_Widget_Area(idarea){
	$.ajax({
		url:'../controlador/usuario/controlador_area_widget.php',
		type:'POST',
		data:{
			idarea:idarea,
			validacion:''
		}
	})
	.done(function(resp){
		var data = JSON.parse(resp);
		
		if (data.length > 0) {

			$("#area_pendientes").html(data[0][0]);
			$("#area_aceptados").html(data[0][2]);
			$("#area_rechazados").html(data[0][1]);
		}
	})
}
function traer_logo(){
	$.ajax({
		url:'controlador/usuario/controlador_traer_logo.php',
		type:'POST',
		data:{
			validacion:''
		}
	})
	.done(function(resp){
		var data = JSON.parse(resp);
		if (data.length > 0) {
    		$("#lb_logo").html('<img src="Vista/usuario/'+data[0][6]+'" width="50%" alt="">');
            $("#lb_logo_icono").attr("src",'Vista/usuario/'+data[0][6] );
            $("#li_1").attr("href",'Vista/usuario/'+data[0][6] );

    		$("#lb_derechos").html(data[0][1]);
		}
	})
}
var table_anuncio;
function listar_anuncio_general() {
    table_anuncio = $("#tabla_anuncio_general").DataTable({
        "ordering": false,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/anuncio/controlador_anuncio_publico_listar.php",
            data:{
            	validacion:''
            }
        },
        "columns": [
            {"defaultContent": ""},
            {"data": "titulo"},
            {"data": "descripcion"},
            {"data": "archivo",
                render: function (data, type, row) {
                    return "<button class='pdf btn btn-warning  btn-xs' title='Archivo Anexado' type='button' ><i class='fas fa-2x fa-file-pdf'></i></button>";                    
                }
            },
            {"data": "anun_fecharegistro"}
        ],
        "fnRowCallback": function (nRow, aData, iDisplayIndex, iDisplayIndexFull) {
            $($(nRow).find("td")[5]).css('text-align', 'left');
        },
        "language": idioma_espanol,
        select: true
    });
    table_anuncio.on('draw.dt', function () {
        var PageInfo = $('#tabla_anuncio_general').DataTable().page.info();
        table_anuncio.column(0, {page: 'current'}).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}
$('#tabla_anuncio_general').on('click', '.pdf', function () {
    var data = table_anuncio.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if (table_anuncio.row(this).child.isShown()) {//Cuando esta en tamaño responsivo
        var data = table_anuncio.row(this).data();
    }
    window.open("anuncio/" + data.archivo + "#zoom=100");
})
//======================================================================================
//======================================================================================
//=================================MANTENIMIENTO FIRMA==================================
//======================================================================================
//======================================================================================
	function editar_firma() {
	    //Swal.fire("Mensaje de Advertencia","Opci&oacute;n bloqueada para la demo","warning");
	    //return;
		var formato      = $("#txtformato_firma").val();
		let area         = $("#txtnombrearea_principal").val();
		let idtrabajador = $("#txtidusuario_principal_usuario").val();
		let txtformato   = $("#txtformato_firma").val();
		let txt_ruta     = $("#txt_ruta").val();
		if (formato.length==0) {
			Swal.fire("Mensaje de Advertencia","<b>seleccione su firma digital</b>","warning");
	        return ;
		}
		var form_data = new FormData();
	        form_data.append("txt_archivo", $('#txt_archivo_firma')[0].files[0]);
	        form_data.append("area", area);
	        form_data.append("idtrabajador", idtrabajador);
	        form_data.append("txtformato", txtformato);
	        form_data.append("txt_ruta", txt_ruta);
	        form_data.append("validacion", '');

	        $("#btn_subirfirma").attr("disabled", true);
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
	            url: '../controlador/usuario/controlador_usuario_firma_digital.php',
	            type: 'POST',
	            contentType: false,
	            processData: false,
	            data: form_data,
	        })
	        .done(function (resp) {
	            $("#btn_subirfirma").attr("disabled", false);
	            $('body').css('padding-right', '0');
	            //$("#modal_procesar_datos").modal('hide');
	            if (resp > 0) {
	                Swal.fire("Mensaje de Confirmaci&oacute;n","Firma digital registrada con &eacute;xito","success")
		            .then((value) => {
		                $('.form-control').removeClass("is-invalid").removeClass("is-valid");
		                //$('.form-control').val("");
		                $("#txtformato_firma").val("");
		                $("#txt_archivo_firma").val("");
		                $("#lb_archivo_firma").html("Seleccionar Archivo");
		                $("#modal_firma_digital").modal('hide');
		                traer_administrador();
		            });
	            } else {
	                $("#modal_firma_digital").modal('hide');
	                Swal.fire("Mensaje de Error", "Lo sentimos no se pudo completar el registro", "error");
	            }
	        })
	}
//======================================================================================
//======================================================================================
//=================================MANTENIMIENTO DIAS DE ATENCION=======================
//======================================================================================
//======================================================================================

var tbl_laborable;

function listar_dias_laborables(){
    tbl_laborable = $("#tabla_dia_laborable").DataTable({
		"ordering":false,   
        "pageLength":10,
        "destroy":true,
        "async": false ,
        "responsive": true,
    	"autoWidth": false,
      	"ajax":{
        	"method":"POST",
			"url":"../controlador/usuario/controlador_dia_laborable_listar.php",
			data:{
				validacion:'si'
			}
      	},
      	"columns":[
			{"defaultContent":""},
			{"data":"conf_dia"},
			{"data":"conf_horaincio"},
			{"data":"conf_horafinal"},   
			{"data":"conf_laborable",
				render: function (data, type, row ) {
					if(data=='NO'){
						return '<span class="badge bg-danger bg-lg">'+data+'</span>';
					}else{
						return '<span class="badge bg-success bg-lg">'+data+'</span>';
					}
				}
			},
			{"data":'conf_laborable',
				render: function (data, type, row ) {
			       return "<button  name='"+row.configuracion_id+"*"+row.conf_dia+"*"+row.conf_horaincio+"*"+row.conf_horafinal+"*"+row.conf_laborable+"' onclick='AbrirEditarHorario(this)' class='editar btn btn-primary  btn-sm' type='button' ><b><i class='fas fa-edit'></i></b></button>&nbsp";
			    }
			},
      	],
      	"fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
        	$($(nRow).find("td")[0]).css('text-align', 'center' );
        	$($(nRow).find("td")[1]).css('text-align', 'center' );
        	$($(nRow).find("td")[2]).css('text-align', 'center' );
        	$($(nRow).find("td")[3]).css('text-align', 'center' );
        	$($(nRow).find("td")[4]).css('text-align', 'center' );
        	$($(nRow).find("td")[5]).css('text-align', 'center' );
        	$($(nRow).find("td")[0]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[1]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[2]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[3]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[5]).css('word-wrap', 'break-word' );
            $($(nRow).find("td")[6]).css('word-wrap', 'break-word' );
        },
        "language":idioma_espanol,
        select: true
	});
	tbl_laborable.on( 'draw.dt', function () {
        var PageInfo = $('#tabla_dia_laborable').DataTable().page.info();
        tbl_laborable.column(0, { page: 'current' }).nodes().each( function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}
function AbrirEditarHorario(data){
	var datos_split = data.name;
    var datos = datos_split.split("*");
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    $("#modal_configurar_horario_editar").modal('show');
    $("#span_dia").html(datos[1]);
    $("#txt_idhorario_principal").val(datos[0]);
	$(function () {
	    $('.txt_hora_inicio').data("datetimepicker").date(datos[2]);
	    $('.txt_hora_final').data("datetimepicker").date(datos[3]);
	});
	$("#combo_laborable").val(datos[4]).trigger("change");
}

function abrirModalExportarRecibidos() {
	const today = new Date().toISOString().split('T')[0]; // Obtener la fecha actual en formato YYYY-MM-DD
	$("#txt_fechaincioEXCEL").val(today); // Asignar la fecha actual al input de fecha de inicio
	$("#txt_fechafinEXCEL").val(today);   // Asignar la fecha actual al input de fecha de fin
	$("#combo_estado_reporte2").val("%").trigger("change");  
	$('#modal_reporte_tramite_excel').modal({backdrop: 'static', keyboard: false});
	$("#modal_reporte_tramite_excel").modal("show");
	combo_area_reporte();
  }
function reportar_excel() {
    let txt_fechaincio = $("#txt_fechaincioEXCEL").val();  
    let txt_fechafin = $("#txt_fechafinEXCEL").val(); 
	let estado           = $("#combo_estado_reporte2").val();  
	let txtidarea_actual = $("#txtidarea_principal").val();  
	let combo_area       = $("#combo_area_reporte2").val();  
	console.log("Fecha Inicio: ", txt_fechaincio);
    console.log("Fecha Fin: ", txt_fechafin);
	
	if (txt_fechaincio.length === 0) {
        return Swal.fire("Falta Seleccionar fecha inicio", "", "warning");
    }
    if (txt_fechafin.length === 0) {
        return Swal.fire("Falta Seleccionar fecha fin", "", "warning");
    }
	window.open("excel/generar_excel_tramites_recibidos.php?fecnainicio="+txt_fechaincio
		+"&fecnafin="+txt_fechafin+"&estado="+estado
		+"&txtidarea_actual="+txtidarea_actual
		+"&combo_area="+combo_area
		+"#zoom=100"); 
}
function combo_area_reporte(){
	let idarea = $("#txtidarea_principal").val();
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
			for (var i = 0; i < data.length; i++) {
				cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
			}
			$("#combo_area_reporte2").html(cadena);
			$("#combo_area_reporte2").prop("disabled",false);
			if (idarea == '1') {
				$("#combo_area_reporte2").val(idarea).trigger('change');
			}else{
				$("#combo_area_reporte2").val(idarea).trigger('change');
				//$("#combo_area_reporte2").prop("disabled",true);
			}
		}
		else{
			var cadena = "<option value=''>NO SE ENCONTRARON REGISTROS</option>";
			$("#combo_area_reporte2").html(cadena);
		}
	})
}

function abrirModalRecuperar() {
    Limpiar_POST_Restablecer();
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    
    // Agrega la clase para el efecto de difuminación cuando se muestra el modal
    $('#modal_recuperar_contraseña').on('show.bs.modal', function () {
        $('body').addClass('modal-backdrop-blur');
    });
    
    // Remueve la clase para el efecto de difuminación cuando se oculta el modal
    $('#modal_recuperar_contraseña').on('hidden.bs.modal', function () {
        $('body').removeClass('modal-backdrop-blur');
    });
    
    $('#modal_recuperar_contraseña').modal({ backdrop: 'static', keyboard: false });
    $("#modal_recuperar_contraseña").modal("show");
    $("#modal_recuperar_contraseña").on('shown.bs.modal', function () {
        $("#txtemail_recu").focus();
    });
}

function restablecer_contrasena(){
    var email_recu = $("#txtemail_recu").val();
    var usuario_recu = $("#txtusuario_recu").val();
    var cedula_recu = $("#txtcedula_recu").val();
    ValidacionInputRestablecer_contra('txtemail_recu', 'txtusuario_recu', 'txtcedula_recu');
    
    if (email_recu.length == 0 || usuario_recu.length == 0 || cedula_recu.length == 0) {
        return Swal.fire("Advertencia", "<b>Falta llenar campos</b>", "warning");
    }

    if (email_recu.length > 0) {
        if (validar_email(email_recu)) {
            $("#txtemail_recu").removeClass('is-invalid').addClass("is-valid");
        } else {
            $("#txtemail_recu").removeClass('is-valid').addClass("is-invalid");
            return Swal.fire("Advertencia", "<b>Ingrese un email válido</b>", "warning");
        }
    }

    if (cedula_recu.length > 0) {
        if (validarCedula2(cedula_recu)) {
            $("#txtcedula_recu").removeClass('is-invalid').addClass("is-valid");
        } else {
            $("#txtcedula_recu").removeClass('is-valid').addClass("is-invalid");
            return Swal.fire("Advertencia", "<b>Ingrese una cédula válida</b>", "warning");
        }
    }
    
    // Generar una contraseña aleatoria
    var caracteres = "abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ1234567890";
    var contrasena = "";
    for (var i = 0; i < 8; i++) {
        contrasena += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
    $.ajax({
        url:'controlador/usuario/controlador_restablecer_contrasena.php',		
        type: 'POST',
        data: {
            validacion: '',
            email_recu: email_recu,
            usuario_recu: usuario_recu,
            cedula_recu: cedula_recu,
            contrasena: contrasena
        }
    })
    .done(function(resp) {
        if (resp > 0) {
            if (resp == 1) {
				Swal.fire({
                    title: "Mensaje de Confirmación",
                    html: "<b>Se ha restablecido la contraseña</b>",
                    icon: "success"
                }).then((result) => {
                    if (result.isConfirmed) {
                        $('#modal_recuperar_contraseña').modal('hide');
                    }
                });
            } else if (resp == 3) {
                Swal.fire("Advertencia", "<b>El usuario existe pero está desactivado</b>", "warning");
				$("#txtemail_recu").removeClass('is-valid').addClass("is-invalid");
				$("#txtcedula_recu").removeClass('is-valid').addClass("is-invalid");
				$("#txtusuario_recu").removeClass('is-valid').addClass("is-invalid");
            }
			else if (resp == 2) {
				Swal.fire("Advertencia", "<b>El usuario no existe</b>", "warning");
				$("#txtemail_recu").removeClass('is-valid').addClass("is-invalid");
				$("#txtcedula_recu").removeClass('is-valid').addClass("is-invalid");
				$("#txtusuario_recu").removeClass('is-valid').addClass("is-invalid");
			}
        } else {
            Swal.fire("Advertencia", "<b>No se pudo restablecer la contraseña, revise los datos</b>", "warning");
        }
    });
}


function ValidacionInputRestablecer_contra(email_recu,usuario_recu,cedula_recu) {
	
	Boolean($("#"+email_recu).val().length>0) ? $("#"+email_recu).removeClass('is-invalid').addClass("is-valid") : $("#"+email_recu).removeClass('is-valid').addClass("is-invalid");
	Boolean($("#"+usuario_recu).val().length>0) ? $("#"+usuario_recu).removeClass('is-invalid').addClass("is-valid") : $("#"+usuario_recu).removeClass('is-valid').addClass("is-invalid"); 
	Boolean($("#"+cedula_recu).val().length>0) ? $("#"+cedula_recu).removeClass('is-invalid').addClass("is-valid") : $("#"+cedula_recu).removeClass('is-valid').addClass("is-invalid");
}

function validarCedula2(cedula_recu) {
    if (cedula_recu.length !== 10) {
      return false;
    }

    const provincia = parseInt(cedula_recu.substring(0, 2), 10);
    if (provincia < 1 || provincia > 24) {
      return false;
    }

    const tercerDigito = parseInt(cedula_recu[2], 10);
    if (tercerDigito < 0 || tercerDigito > 6) {
      return false;
    }

    const coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    let total = 0;
    for (let i = 0; i < 9; i++) {
      let valor = parseInt(cedula_recu[i]) * coeficientes[i];
      if (valor >= 10) {
        valor -= 9;
      }
      total += valor;
    }

    const digitoVerificador = (Math.ceil(total / 10) * 10) - total;
    const ultimoDigito = parseInt(cedula_recu[9], 10);

    return digitoVerificador === ultimoDigito;
  }
  function Limpiar_POST_Restablecer() {
	$("#txtemail_recu").val("");
	$("#txtcedula_recu").val("");
	$("#txtusuario_recu").val("");
}
