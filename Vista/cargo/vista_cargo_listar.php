<style>
  #tabla_cargo {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    table-layout: fixed;
    border-radius: 15px;
    overflow: hidden;
  }

  #tabla_cargo thead {
    background: linear-gradient(to right, #1572e8, #224b94, #005dcf);
    color: #fff;
  }

  #tabla_cargo td {
    background-color: #ececed;
  }
</style>

<section class="content-header">
  <div class="container-fluid">
    <div class="row mb-2">
      <div class="col-sm-6">
        <h1 class="m-0 text-dark">Mantenimiento de Cargo</h1>
      </div>
      <div class="col-sm-6">
        <ol class="breadcrumb float-sm-right">
          <li class="breadcrumb-item"><a href="index.php"><i class="fa fa-home"></i> Inicio</a></li>
          <li class="breadcrumb-item active"> Cargo</li>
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
            <h3 class="card-title">Listado de Cargos</h3>
            <div class="flex justify-end">
              <button class="btn btn-danger btn-sm float-right" data-toggle="modal" onclick="AbrirModalRegistro()">
                <i class="fas fa-plus"></i>&nbsp;Nuevo registro
              </button>
            </div>
          </div>
          <div class="card-body" style="color:#000000;font-size:small;">
            <div class="table-responsive">
              <table id="tabla_cargo" style="table-layout:fixed;width: 100%" class="table table-display table-nowrap">
                <thead>
                  <tr>
                    <th style="text-align: center;width: 20px;word-wrap: break-word;">#</th>
                    <th>Cargo</th>
                    <th style="text-align: center;">Fecha Registro</th>
                    <th style="text-align: center;">Estatus</th>
                    <th style="text-align: center;">Acción</th>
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
      <div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
        <img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
        <h4 class="modal-title" id="exampleModalLabel" style="flex-grow: 1; text-align: center; margin: 0;"><b>REGISTRAR CARGO</b></h4>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="row">
          <div class="col-sm-6">
            <div class="form-group">
              <label>Nombre <span style="color: #9B0000;">(*)</span>:</label>
              <input type="text" class="form-control" onkeypress="return soloLetras(event)" maxlength="100" placeholder="Ingresar nombre" id="txt_nombre">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Estatus <span style="color: #9B0000;">(*)</span>:</label>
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
        <button type="button" style="cursor:pointer;" onclick="Registrar_Cargo();" class="btn btn-sm btn-success"><i class="fa fa-plus"></i><b>&nbsp;Registrar</b>&nbsp;</button>&nbsp;&nbsp;
      </div>

    </div>
  </div>
</div>
<!-- Fin Modal -->
<!-- Modal -->
<div class="modal fade" id="modal_editar">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
        <img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
        <h4 class="modal-title" id="exampleModalLabel" style="flex-grow: 1; text-align: center; margin: 0;"><b>MODIFICAR CARGO</b></h4>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="row">
          <div class="col-sm-6">
            <input type="text" id="idcargo" hidden> <!-- text input -->
            <div class="form-group">
              <label>Nombre <span style="color: #9B0000;">(*)</span>:</label>
              <input type="text" class="form-control" onkeypress="return soloLetras(event)" maxlength="100" placeholder="Ingresar nombre" id="txt_nombre_editar">
            </div>
          </div>
          <div class="col-sm-6">
            <div class="form-group">
              <label>Estatus <span style="color: #9B0000;">(*)</span>:</label>
              <select class="form-control select2 select2-hidden-accessible" style="width: 100%;" data-select2-id="1" tabindex="-1" aria-hidden="true" id="cbm_estatus">
                <option data-select2-id="ACTIVO">ACTIVO</option>
                <option data-select2-id="INACTIVO">INACTIVO</option>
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
          <button type="button" style="cursor:pointer;" onclick="Modificar_Cargo();" class="btn btn-sm btn-success"><i class="fa fa-pen-alt"></i><b>&nbsp;Actualizar</b>&nbsp;</button>&nbsp;&nbsp;
        </div>
      </div>
    </div>
  </div>
</div>
<!-- Fin Modal -->
<script src="js/console_cargo.js?rev=<?php echo time(); ?>"></script>

<script>
  $("#modal_registro").on('shown.bs.modal', function() {
    $("#txt_nombre").focus();

  })
  $('.select2').select2();
  listar_cargo();
</script>
<script type="text/javascript">
  $('body').css('padding-right', '0');
  $(document.body).on('hide.bs.modal,hidden.bs.modal', function() {
    $('body').css('padding-right', '0');
  });
</script>