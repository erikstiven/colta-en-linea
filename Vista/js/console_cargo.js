clearInterval(iniciar_chat);
clearInterval(iniciar_mensajes);
var table;
function listar_cargo() {
    table = $("#tabla_cargo").DataTable({
        "ordering": false,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true, // Asegúrate de que esta opción está configurada
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/cargo/controlador_cargo_listar.php",
            "data": {
                validacion: ''
            }
        },
        "columns": [
            {"defaultContent": ""},
            {"data": "cargo_nombre"},
            {"data": "cargo_fecha_registro"},
            {"data": "cargo_estado",
                render: function (data, type, row) {
                    if (data == 'INACTIVO') {
                        return '<span class="badge bg-danger bg-lg">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-success bg-lg">' + data + '</span>';
                    }
                }
            },
            {"data": null,
                render: function (data, type, row) {
                    if (row.cargo_id === "1" || row.cargo_id === "2") {
                        return "<button class='editar btn btn-primary btn-sm' type='button' disabled><b><i class='fas fa-edit'></i>&nbsp;Editar</b></button>&nbsp";
                    } else {
                        return "<button class='editar btn btn-primary btn-sm' type='button'><b><i class='fas fa-edit'></i>&nbsp;Editar</b></button>&nbsp";
                    }
                }
            }
        ],
        "fnRowCallback": function (nRow, aData, iDisplayIndex, iDisplayIndexFull) {
            $($(nRow).find("td")[2]).css('text-align', 'center');
            $($(nRow).find("td")[3]).css('text-align', 'center');
            $($(nRow).find("td")[4]).css('text-align', 'center');
        },
        "language": idioma_espanol,
        select: true
    });

    table.on('draw.dt', function () {
        var PageInfo = $('#tabla_cargo').DataTable().page.info();
        table.column(0, { page: 'current' }).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}

$('#tabla_cargo').on('click', '.editar', function () {
    var data = table.row($(this).parents('tr')).data();
    if (table.row(this).child.isShown()) {
        var data = table.row(this).data();
    }
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    $("#modal_editar").modal('show');
    $("#idcargo").val(data.cargo_id);
    $("#txt_nombre_editar").val(data.cargo_nombre);
    $("#cbm_estatus").val(data.cargo_estado).trigger("change");
});


function Registrar_Cargo(){
	var nombre = $("#txt_nombre").val();
	if(nombre.length==0){
		ValidacionInput("txt_nombre");
		return Swal.fire("Mensaje de advertencia","Tiene algunos campos vac&iacute;os","warning");
	}
    $.ajax({
        "url":"../controlador/cargo/controlador_cargo_registro.php",
        type:'POST',
        data:{
            nombre:nombre,
            validacion:''
        }
    }).done(function(resp){
        if(resp>0){
                if(resp==1){
					LimpiarCampos();
					//listar_area();
                    Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente registrados, <b>nuevo Cargo registrado</b>","success")
                    .then((value) => {
                        table.ajax.reload();
                        $("#modal_registro").modal('hide');
                    });
                }else{
                    LimpiarCampos();
                    Swal.fire("Mensaje de Advertencia","El nombre del Cargo ya existe en nuestra base de datos","warning");  
                }
        }else{
            Swal.fire("Mensaje de Error","Lo sentimos el registro no se pudo completar","error");
        }
    })		
}

function Modificar_Cargo(){
    var idcargo = $("#idcargo").val();
    var nombre = $("#txt_nombre_editar").val();
    var estatus = $("#cbm_estatus").val();
	if(nombre.length==0){
		ValidacionInput("txt_nombre_editar");
		return Swal.fire("Mensaje de advertencia","Tiene algunos campos vac&iacute;os","warning");
	}
    $.ajax({
        "url":"../controlador/cargo/controlador_cargo_modificar.php",
        type:'POST',
        data:{
            idcargo:idcargo,
            nombre:nombre,
            estatus:estatus,
            validacion:''
        }
    }).done(function(resp){
        if(resp>0){
                if(resp==1){
                    $("#modal_editar").modal('hide');
					//listar_area();
                    Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente actualizados, <b>datos del Cargo modificados</b>","success")
                    .then((value) => {
                        table.ajax.reload();
                    });
                }else{
                    LimpiarCampos();
                    Swal.fire("Mensaje de Advertencia","El nombre del Cargo ya existe en nuestra base de datos","warning");  
                }
        }else{
            Swal.fire("Mensaje de Error","Lo sentimos la actualizaci\u00F3n no se pudo completar","error");
        }
    })		
}

function ValidacionInput(txt_nombre){
	Boolean($("#"+txt_nombre).val().length>0) ? $("#"+txt_nombre).removeClass('is-invalid').addClass("is-valid") : $("#"+txt_nombre).removeClass('is-valid').addClass("is-invalid"); 
}

function LimpiarCampos(){
    $("#txt_nombre").val("");
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    
}

function AbrirModalRegistro(){
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    LimpiarCampos();
    $("#modal_registro").modal('show');

}