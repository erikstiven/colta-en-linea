<style>
  #tabla_empleados {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    table-layout: fixed;
    border-radius: 15px;
    overflow: hidden;
  }

  #tabla_empleados thead {
    background: linear-gradient(to right, #1572e8, #224b94, #005dcf);
    color: #fff;
  }

  #tabla_empleados th,
  #tabla_empleados td {
    padding: 10px;

  }

  #tabla_empleados th {
    font-weight: bold;
  }

  #tabla_empleados td {
    background-color: #ececed;
  }

  .nowrap {
    white-space: nowrap;
  }
</style>
</style>
<section class="content-header">
  <div class="container-fluid">
    <div class="row mb-2">
      <div class="col-sm-6">
        <h1 class="m-0 text-dark">Mantenimiento de empleado</h1>
      </div>
      <div class="col-sm-6">
        <ol class="breadcrumb float-sm-right">
          <li class="breadcrumb-item"><a href="index.php"><i class="fa fa-home"></i> Inicio</a></li>
          <li class="breadcrumb-item active">Empleado</li>
        </ol>
      </div>
    </div>
  </div><!-- /.container-fluid -->
</section>
<section class="content">
  <div class="container-fluid">
    <div class="row">
      <div class="col-12">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Listado de empleados</h3>
            <button class="btn btn-danger btn-sm float-right" data-toggle="modal" onclick="AbrirModalRegistro()"><i class="fas fa-plus"></i>&nbsp;Nuevo registro</button>
          </div>
          <div class="card-body">
            <div class="table-responsive">
              <table id="tabla_empleados" class="table tabel-display table-nowrap">
                <thead>
                  <tr>
                    <th style="text-align: center;width: 20px;word-wrap: break-word;">#</th>
                    <th>Cédula</th>
                    <th>Empleado</th>
                    <th>Movil</th>
                    <th>Email</th>
                    <th>Direcci&oacute;n</th>
                    <th>Estatus</th>
                    <th align="center" style="text-align: center;width: 80px;word-wrap: break-word;">Acci&oacute;n</th>
                  </tr>
                </thead>
                <tbody>
                </tbody>

              </table>
            </div>
          </div>
          <!-- /.card-body -->
        </div>
        <!-- /.card -->
      </div>
      <!-- /.col -->
    </div>
    <!-- /.row -->
  </div>
</section>

<!-- Modal -->
<div class="modal fade" id="modal_registro">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel"><b>REGISTRAR EMPLEADO</b></h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="row">
          <div class="col-sm-6">
            <div class="form-group">
              <label>Nombre <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar nombre" id="txt_nombre" maxlength="150" onkeypress="return soloLetras(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Apellido Paterno <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar apellido paterno" id="txt_apepat" maxlength="100" onkeypress="return soloLetras(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Apellido Materno <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar apellido materno" id="txt_apemat" maxlength="100" onkeypress="return soloLetras(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Fecha Nacimiento <span style="color: red;">(*)</span>:</label>
              <div class="input-group date">
								<input type="date" id="txt_fechanacimientoEMPL" class="form-control" />
							</div>
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Cédula <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar nro documento" id="txt_nrodocumento" maxlength="10" onkeypress="return soloNumeros(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Movil <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar movil" id="txt_movil" maxlength="10" onkeypress="return soloNumeros(event)">
            </div>
          </div>
          <div class="col-sm-12">
            <div class="form-group">
              <label>Direcci&oacute;n <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar direcci&oacute;n" id="txt_direccion" onkeypress="return soloNumerosyletras(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Email <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar email" id="txt_email" maxlength="150" onkeypress="return soloNumerosyletras(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Estatus <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="ACTIVO" readonly="" style="text-align:center;">
            </div>
          </div>
          <div class="col-lg-12 form-group" style="text-align: left;font-weight: bold;color: #9B0000">
            Campos Obligatorios (*)
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
        <button type="button" style="cursor:pointer;" onclick="Registrar_Empleado();" class="btn btn-sm btn-success"><i class="fa fa-plus"></i><b>&nbsp;Registrar</b>&nbsp;</button>&nbsp;&nbsp;
      </div>
    </div>
  </div>
</div>
<!-- Fin Modal -->
<!-- Modal -->
<div class="modal fade" id="modal_editar">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel"><b>MODIFICAR DATOS DEL EMPLEADO</b></h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="row">
          <input type="text" id="txt_idpersona" hidden>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Nombre <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar nombre" id="txt_nombre_editar" maxlength="150" onkeypress="return soloLetras(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Apellido Paterno <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar apellido paterno" id="txt_apepat_editar" maxlength="100" onkeypress="return soloLetras(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Apellido Materno <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar apellido materno" id="txt_apemat_editar" maxlength="100" onkeypress="return soloLetras(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Fecha Nacimiento <span style="color: red;">(*)</span>:</label>
              <input type="date" id="txt_fechanacimiento_editarEMPL" class="form-control" />
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>N&deg; documento <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar nro documento" id="txt_nrodocumento_editar" maxlength="10" onkeypress="return soloNumeros(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Movil <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar movil" id="txt_movil_editar" maxlength="10" onkeypress="return soloNumeros(event)">
            </div>
          </div>
          <div class="col-sm-12">
            <div class="form-group">
              <label>Direcci&oacute;n <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar direcci&oacute;n" id="txt_direccion_editar" onkeypress="return soloNumerosyletras(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Email <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar email" id="txt_email_editar" maxlength="150" onkeypress="return soloNumerosyletras(event)">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Estatus <span style="color: red;">(*)</span>:</label>
              <select class="form-control select2" style="width: 100%;" id="cbm_estatus">
                <option value="ACTIVO">ACTIVO</option>
                <option value="INACTIVO">INACTIVO</option>
              </select>
            </div>
          </div>
          <div class="col-lg-12 form-group" style="text-align: left;font-weight: bold;color: #9B0000">
            Campos Obligatorios (*)
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <div class="form-group">
          <button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
          <button type="button" style="cursor:pointer;" onclick="Modificar_Empleado();" class="btn btn-sm btn-success"><i class="fa fa-pen-alt"></i><b>&nbsp;Actualizar</b>&nbsp;</button>&nbsp;&nbsp;
        </div>
      </div>
    </div>
  </div>
</div>
<!-- Fin Modal -->
<script src="js/console_empleado.js?rev=<?php echo time(); ?>"></script>

<script>
  $("#modal_registro").on('shown.bs.modal', function() {
    $("#txt_nombre").focus();
  })
  $('.select2').select2();
  listar_empleado();
  $('#txt_fechanacimiento').datetimepicker({
    format: 'DD/MM/YYYY',
    //defaultDate: "11/1/2013",
    defaultDate: null,
    icons: {
      time: "far fa-clock",
      date: "fa fa-calendar",
      up: "fa fa-arrow-up",
      down: "fa fa-arrow-down"
    }
  });
  $('#txt_fechanacimiento_editar').datetimepicker({
    format: 'DD/MM/YYYY',
    //defaultDate: "11/1/2013",
    defaultDate: null,
    icons: {
      time: "far fa-clock",
      date: "fa fa-calendar",
      up: "fa fa-arrow-up",
      down: "fa fa-arrow-down"
    }
  });
</script>

<script type="text/javascript">
  $('body').css('padding-right', '0');
  $(document.body).on('hide.bs.modal,hidden.bs.modal', function() {
    $('body').css('padding-right', '0');
  });
</script>