clearInterval(iniciar_chat);
clearInterval(iniciar_mensajes);
var table;
function listar_direccion2(){
    table = $("#tabla_direccion2").DataTable({
		"ordering":false,   
        "pageLength":10,
        "destroy":true,
        "async": false ,
        "responsive": true,
    	"autoWidth": false,
        "ajax":{
            "method":"POST",
    		"url":"../controlador/direccion2/controlador_direccion2_listar.php",
            data:{
                validacion:''
            }
        },
        "columns":[
    		{"defaultContent":""},
            {"data":"direccion_nombre"},
    		{"data":"direccion_estado",
    			render: function (data, type, row ) {
    				if(data=='INACTIVO'){
    					return '<span class="badge bg-danger bg-lg">'+data+'</span>';
    				}else{
    					return '<span class="badge bg-success bg-lg">'+data+'</span>';
    				}
    			}
    		},
    		{"data":null,
                render: function (data, type, row ) {
                    return "<button class='ver btn btn-warning  btn-xs' title='Ver Unidades de la Dirección' type='button' ><b><i class='fas fa-folder'></i>&nbsp;Ver</b></button>&nbsp";
                }
            },
            {"data":null,
                render: function (data, type, row ) {
                    if(row.direccion_cod === "1" || row.direccion_cod === "2" || row.direccion_cod === "3") {
                        return "<button class='editar btn btn-primary btn-sm' type='button' disabled><b><i class='fas fa-edit'></i>&nbsp;Editar</b></button>&nbsp";
                    } else {
                        return "<button class='editar btn btn-primary btn-sm' type='button'><b><i class='fas fa-edit'></i>&nbsp;Editar</b></button>&nbsp";
                    }
                }
            }    		  
        ],
        "fnRowCallback": function( nRow, aData, iDisplayIndex, iDisplayIndexFull ) {
        	$($(nRow).find("td")[2]).css('text-align', 'center' );
            $($(nRow).find("td")[3]).css('text-align', 'center' );
            $($(nRow).find("td")[4]).css('text-align', 'center' );

        },
        "language":idioma_espanol,
        select: true
	});
	table.on( 'draw.dt', function () {
        var PageInfo = $('#tabla_direccion2').DataTable().page.info();
        table.column(0, { page: 'current' }).nodes().each( function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        } );
    } );
}
$('#tabla_direccion2').on('click','.editar',function(){
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
    
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    $("#modal_editar").modal('show');
    $("#iddireccion2").val(data.direccion_cod);
    $("#txt_nombre_editar").val(data.direccion_nombre);
    $("#cbm_estatus").val(data.direccion_estado).trigger("change");
})
$('#tabla_direccion2').on('click','.ver',function(){
    var data = table.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table.row(this).data();
    }
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    $('#modal_unidades').modal({backdrop: 'static', keyboard: false})
    $("#modal_unidades").modal('show');
    $("#lb_direccion2").html(data.direccion_nombre);
    $("#iddireccion2_requerimientos").val(data.direccion_cod);
    combo_unidades();
    listar_unidades_asignadas(data.direccion_cod);
})
var table_asignados;
function listar_unidades_asignadas(iddireccion2) {
    table_asignados = $("#tabla_unidadess_asignadas").DataTable({
        "ordering": false,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/direccion2/controlador_unidades_asignadas_listar.php",
            data: {
                iddireccion2: iddireccion2,
                validacion: ''
            }
        },
        "columns": [
            {"defaultContent": ""},
            {"data": "area_nombre"},
            {"data": "departamento_estado",
                render: function (data, type, row) {
                    if (data == 'INACTIVO') {
                        return '<span class="badge bg-danger bg-lg">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-success bg-lg">' + data + '</span>';
                    }
                }
            },
            {
                "data": null,
                render: function (data, type, row) {
                    return "<button class='ver_cargos btn btn-warning btn-xs' title='Ver Cargos de la Unidad' type='button'><b><i class='fas fa-folder'></i>&nbsp;Ver</b></button>&nbsp";
                }
            },
            {
                "data": null,
                render: function (data, type, row) {
                    return "<button class='eliminar btn btn-danger btn-xs' title='Eliminar Cargo de la unidad' type='button'><b><i class='fas fa-trash'></i></b></button>&nbsp";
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
    table_asignados.on('draw.dt', function () {
        var PageInfo = $('#tabla_unidadess_asignadas').DataTable().page.info();
        table_asignados.column(0, {page: 'current'}).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}
$('#tabla_unidadess_asignadas').on('click','.eliminar',function(){
    var data = table_asignados.row($(this).parents('tr')).data();//Detecta a que fila hago click y me captura los datos en la variable data.
    if(table_asignados.row(this).child.isShown()){//Cuando esta en tamaño responsivo
        var data = table_asignados.row(this).data();
    }
    departamento    =  data.area_nombre,
    iddireccion2    =  data.direccion_cod,
    iddetalle       =  data.departamento_id;
    
    Swal.fire({
        title: "Mensaje de advertencia",
        html: "¿Seguro que deseas <label style='color:#9B0000;'>eliminar</label> la Unidad <label style='color:#9B0000;'>"+departamento+"</label> ?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: "<b>SI</b>",
        cancelButtonText: "<b>NO</b>"
    })
    .then((willDelete) => {
        if (willDelete.value) {
            eliminar_unidad(iddetalle,iddireccion2);
        }
    });
});
function eliminar_unidad(iddetalle,iddireccion2){
    $.ajax({
        url:'../controlador/direccion2/controlador_eliminar_departamento.php',
        type:'POST',
        data:{
            iddetalle:iddetalle,
            iddireccion2:iddireccion2,
            validacion:''
        }
    })
    .done(function(resp){
        if (resp > 0) {
            //listar_usuario_admin();
            if (resp==1) {
                Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente eliminados,<b> Unidad eliminada</b> ","success")
                .then ( ( value ) =>  {
                    table_asignados.ajax.reload();
                    combo_unidades();
                });
            }else{
                Swal.fire("Mensaje de advertencia","No se pudo proceder con la eliminaci\u00F3n,<b> de la Direccion debe tener como minimo una Unidad</b>","warning");
            }
                       
  
        }else{
          Swal.fire("Mensaje de Error","Lo sentimos, no se pudo completar la eliminaci\u00F3n","error")
        }
    })
}
function registrar_departamento(){
    var combo_unidades = $("#combo_unidades").val();
    var iddireccion2      = $("#iddireccion2_requerimientos").val();
    
    if (combo_unidades == 0) {
        return Swal.fire("Mensaje de advertencia", "No se encontraron Unidades disponibles", "warning");
    }
    $.ajax({
        url:'../controlador/direccion2/controlador_agregar_departamento.php',
        type:'POST',
        data:{
            combo_unidades:combo_unidades,
            iddireccion2:iddireccion2,
            validacion:''
        }
    })
    .done(function(resp){
        if (resp > 0) {
            if (resp==1) {
                Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente registrados,<b> Unidad agregada correctamente</b> ","success")
                .then ( ( value ) =>  {
                    table_asignados.ajax.reload();
                     $("#combo_unidades option[value='" + combo_unidades + "']").remove();
                });
            }else{
                Swal.fire("Mensaje de advertencia","La unidad seleccionada ya se encuentra registrada en esa Dirección,<b> no se puede volver a agregar</b>","warning");
            }
                       
  
        }else{
          Swal.fire("Mensaje de Error","Lo sentimos, no se pudo completar el registro","error")
        }
    })
}

function remove(t){
    var td = t.parentNode;
    var tr = td.parentNode;
    var table = tr.parentNode;
    table.removeChild(tr);
}
function verificarid(id){
    let idverficiar = document.querySelectorAll('#detalle_unidad td[for="id"]');
    return [].filter.call(idverficiar, td=> td.textContent === id).length===1;
}
function Agregarunidad_detalle() {
    var combo_unidades = $("#combo_unidades_registro").val();
    var nombrerunidad = $('select[name="combo_unidades_registro"] option:selected').text();
    
    if (combo_unidades == 0) {
        return Swal.fire("Mensaje de advertencia", "No se encontraron Unidades disponibles", "warning");
    }
    if(verificarid(combo_unidades)){
        return Swal.fire("Mensaje de advertencia", "La unidad ya fue asignado a la tabla", "warning");
    }
    
    let datos_agregar = "<tr>";
    datos_agregar += "<td for='id' hidden>" + combo_unidades + "</td>";
    datos_agregar += "<td style='text-align:left'>" + nombrerunidad + "</td>";
    datos_agregar += "<td style='text-align:center'><span class='badge bg-success bg-lg'>ACTIVO</span></td>";
    datos_agregar += "<td style='text-align:center'><button title='Quitar Unidad Seleccionado' class='btn btn-xs btn-danger' onclick='remove(this, " + combo_unidades + ", \"" + nombrerunidad + "\")'><i class='fa fa-trash'></i></button></td>";
    datos_agregar += "</tr>";
    
    $("#tbody_detalle_unidad").append(datos_agregar);
    $("#combo_unidades_registro option[value='" + combo_unidades + "']").remove();
}

function remove(btn, combo_unidades, nombrerunidad) {
    $(btn).closest('tr').remove();
    
    // Reincluir la opción en el select
    $("#combo_unidades_registro").append(new Option(nombrerunidad, combo_unidades));
}

function Registrar_Direccion2(){
	var nombre = $("#txt_nombre").val();
	if(nombre.length==0){
		ValidacionInput("txt_nombre");
		return Swal.fire("Mensaje de advertencia","Tiene algunos campos vac&iacute;os","warning");
	}
    let count=0;
    $("#detalle_unidad tbody#tbody_detalle_unidad tr").each(function () {
        count++;
    })
    if(count==0){
        return Swal.fire("Mesaje de Advertencia","La Dirección  debe tener una unidad por lo menos","warning");
    }
    let arreglo_idunidad = new Array();
    $("#detalle_unidad tbody#tbody_detalle_unidad tr").each(function () {
        arreglo_idunidad.push($(this).find('td').eq(0).text());
    })
    let idunidades_array = arreglo_idunidad.toString();
    
    $.ajax({
        "url":"../controlador/direccion2/controlador_direccion2_registro.php",
        type:'POST',
        data:{
            nombre:nombre,
            idunidades_array:idunidades_array,
            validacion:''
        }
    }).done(function(resp){
        
        if(resp!=0){
            if (resp==2) {
                LimpiarCampos();
                Swal.fire("Mensaje De Advertencia","La Dirección ya existe en nuestra base de datos","warning");  
            }else{
                var data_split = (resp).split("*");
                console.log(data_split);
                let texto = "";
                if (data_split[0]>1) {
                    texto = data_split[0]+" unidades asignadas a la dirección";
                }
                if (data_split[0]==1) {
                    texto = data_split[0]+" unidades asignadas a la dirección";
                }
                if (data_split[0]==0) {
                    texto = "No se pudieron asignar las unidades";
                }
                LimpiarCampos();
                Swal.fire("Mensaje de Confirmaci\u00F3n","Datos correctamente registrados, <b>Nueva Dirección registrada</b><br><b style='color:#9B0000'>"+texto+"</b>","success")
                .then((value) => {
                    table.ajax.reload();
                    $("#modal_registro").modal('hide');
                });
            }
                
        }else{
            Swal.fire("Mensaje De Error","Lo sentimos el registro no se pudo completar","error");
        }
    })		
	
}
function Modificar_Direccion2(){
    var iddireccion2 = $("#iddireccion2").val();
    var nombre = $("#txt_nombre_editar").val();
    var estatus = $("#cbm_estatus").val();
	if(nombre.length==0){
		ValidacionInput("txt_nombre_editar");
		return Swal.fire("Mensaje de advertencia","Tiene algunos campos vac&iacute;os","warning");
	}
    $.ajax({
        "url":"../controlador/direccion2/controlador_direccion2_modificar.php",
        type:'POST',
        data:{
            iddireccion2:iddireccion2,
            nombre:nombre,
            estatus:estatus,
            validacion:''
        }
    }).done(function(resp){
        if(resp>0){
                if(resp==1){
                    $("#modal_editar").modal('hide');
					//listar_direccion2();
                    Swal.fire("Mensaje de Confirmaci\u00F3n","Datos actualizados correctamente","success")
                    .then((value) => {
                        table.ajax.reload();
                    });
                    
                }else{
                    LimpiarCampos();
                    Swal.fire("Mensaje de Advertencia","La Dirección ya existe en nuestra base de datos","warning");  
                }
        }else{
            Swal.fire("Mensaje de Error","Lo sentimos la actualizacion no se pudo completar","error");
        }
    })	
}
function ValidacionInput(txt_nombre){
	Boolean($("#"+txt_nombre).val().length>0) ? $("#"+txt_nombre).removeClass('is-invalid').addClass("is-valid") : $("#"+txt_nombre).removeClass('is-valid').addClass("is-invalid"); 
}
function LimpiarCampos(){
    $("#txt_nombre").val("");
    $("#tbody_detalle_unidad").empty();
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    
}
function AbrirModalRegistro(){
    LimpiarCampos();
    $('.form-control').removeClass("is-invalid").removeClass("is-valid");
    $("#modal_registro").modal('show');
    combo_unidades_registro();
}

function combo_unidades(){
    $.ajax({
        url:'../controlador/direccion2/controlador_combo_unidades_listar.php',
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
            $("#combo_unidades").html(cadena);
        }
        else{
            var cadena = "<option value='0'>NO SE ENCONTRARON REGISTROS</option>";
            $("#combo_unidades").html(cadena);
        }
    })
}
function combo_cargos_listar(){
    unidad_id= $("#idunidad_cargos").val();
    $.ajax({
        url:'../controlador/cargo/controlador_combo_cargos_listar_sin_asignar.php',
        type:'POST',
        data:{
            validacion:'',
            unidad_id : unidad_id
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);

        if (data.length > 0) {
            var cadena = "";
            for (var i = 0; i < data.length; i++) {
                cadena += "<option value='"+data[i][0]+"'>"+data[i][1]+"</option>";
            }
            $("#combo_cargos").html(cadena);
        }
        else{
            var cadena = "<option value='0'>NO SE ENCONTRARON REGISTROS</option>";
            $("#combo_cargos").html(cadena);
        }
    })
}
function combo_unidades_registro(){
    $.ajax({
        url:'../controlador/direccion2/controlador_combo_unidades_listar.php',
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
            $("#combo_unidades_registro").html(cadena);
        }
        else{
            var cadena = "<option value='0'>NO SE ENCONTRARON REGISTROS</option>";
            $("#combo_unidades_registro").html(cadena);
        }
    })
}

// Función para listar cargos

function listar_cargos_asignados(idunidad) {
    table_cargos = $("#tabla_cargos").DataTable({
        "ordering": false,
        "pageLength": 10,
        "destroy": true,
        "async": false,
        "responsive": true,
        "autoWidth": false,
        "ajax": {
            "method": "POST",
            "url": "../controlador/unidad/controlador_cargos_asignadas_listar.php",
            data: {
                idunidad: idunidad,
                validacion: ''
            }
        },
        "columns": [
            {"defaultContent": ""},
            {"data": "cargo_nombre"},
            {"data": "cargo_estado",
                render: function (data, type, row) {
                    if (data == 'INACTIVO') {
                        return '<span class="badge bg-danger bg-lg">' + data + '</span>';
                    } else {
                        return '<span class="badge bg-success bg-lg">' + data + '</span>';
                    }
                }
            },
            {
                "data": null,
                render: function (data, type, row) {
                    return "<button class='eliminar btn btn-danger btn-xs' title='Eliminar Cargo' type='button'><b><i class='fas fa-trash'></i></b></button>&nbsp";
                }
            }
        ],
        "fnRowCallback": function (nRow, aData, iDisplayIndex, iDisplayIndexFull) {
            $($(nRow).find("td")[2]).css('text-align', 'center');
            $($(nRow).find("td")[3]).css('text-align', 'center');
        },
        "language": idioma_espanol,
        select: true
    });
    table_cargos.on('draw.dt', function () {
        var PageInfo = $('#tabla_cargos').DataTable().page.info();
        table_cargos.column(0, {page: 'current'}).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1 + PageInfo.start;
        });
    });
}
$('#tabla_cargos').on('click', '.eliminar', function() {
    var data = table_cargos.row($(this).parents('tr')).data(); // Detecta a qué fila hago click y captura los datos en la variable data.
    if (table_cargos.row(this).child.isShown()) { // Cuando está en tamaño responsivo
        var data = table_cargos.row(this).data();
    }

    var cargo = data.cargo_nombre,
        idunidad = data.area_cod,
        iddetalle = data.equipo_id;

    Swal.fire({
        title: "Mensaje de advertencia",
        html: "¿Seguro que deseas <label style='color:#9B0000;'>eliminar</label> el cargo <label style='color:#9B0000;'>" + cargo + "</label>?",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: "<b>SI</b>",
        cancelButtonText: "<b>NO</b>"
    })
    .then((willDelete) => {
        if (willDelete.value) {
            eliminar_equipo(iddetalle, idunidad);
        }
    });
});
function eliminar_equipo(iddetalle, idunidad) {
    $.ajax({
        url: '../controlador/cargo/controlador_eliminar_equipo.php',
        type: 'POST',
        data: {
            iddetalle: iddetalle,
            idunidad: idunidad,
            validacion:''
        }
    }).done(function(resp) {
        if (resp > 0) {
            if (resp == 1) {
                Swal.fire("Mensaje de Confirmación", "Cargo eliminado correctamente", "success")
                    .then((value) => {
                        table_cargos.ajax.reload();
                        combo_cargos_listar();
                    });
            } else {
                Swal.fire("Mensaje de advertencia", "No se pudo proceder con la eliminación", "warning");
            }
        } else {
            Swal.fire("Mensaje de Error", "Lo sentimos, no se pudo completar la eliminación", "error");
        }
    });
}

// Evento para el botón "Ver" de unidades asignadas
$('#tabla_unidadess_asignadas').on('click', '.ver_cargos', function () {
    var data = table_asignados.row($(this).parents('tr')).data();
    if (table_asignados.row(this).child.isShown()) {
        data = table_asignados.row(this).data();
    }

    // Cerrar modal de unidades y abrir modal de cargos
    $('#modal_unidades').modal('hide');
    $('#modal_cargos').modal({backdrop: 'static', keyboard: false});
    $("#modal_cargos").modal('show');
    $("#lb_unidad").html(data.area_nombre);
    $("#idunidad_cargos").val(data.area_cod);
    combo_cargos_listar();
    listar_cargos_asignados(data.area_cod);
});

// Evento para cerrar el modal de cargos y volver a abrir el de unidades
$('#modal_cargos').on('hidden.bs.modal', function () {
    $('#modal_unidades').modal('show');
});





function registrar_equipo() {
    var idunidad = $("#idunidad_cargos").val();
    var cargo = $("#combo_cargos").val();

    if (cargo.length == 0) {
        return Swal.fire("Mensaje de Advertencia", "Llene el campo cargo", "warning");
    }

    $.ajax({
        url: "../controlador/cargo/controlador_agregar_equipo.php",
        type: 'POST',
        data: {
            idunidad: idunidad,
            cargo: cargo,
            validacion:''
        }
    }).done(function(resp) {
        if (resp > 0) {
            if (resp == 1) {
               
                Swal.fire("Mensaje de Confirmación", "Cargo registrado correctamente", "success")
                    .then((value) => {
                        table_cargos.ajax.reload();
                        
                        $("#combo_cargos option[value='" + cargo + "']").remove();
                    });
            } else {
                Swal.fire("Mensaje de Advertencia", "El cargo ya está registrado", "warning");
            }
        } else {
            Swal.fire("Mensaje de Error", "No se pudo completar el registro", "error");
        }
    });
}
