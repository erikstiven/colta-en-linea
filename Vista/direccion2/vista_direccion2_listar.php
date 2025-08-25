<style>
  #tabla_direccion2 {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    table-layout: fixed;
    border-radius: 15px;
    overflow: hidden;
  }

  #tabla_direccion2 thead {
    background: linear-gradient(to right, #1572e8, #224b94, #005dcf);
    color: #fff;
  }


  #tabla_direccion2 td {
    background-color: #ececed;
  }
</style>
<section class="content-header">
  <div class="container-fluid">
    <div class="row mb-2">
      <div class="col-sm-6">
        <h1 class="m-0 text-dark">Mantenimiento Direccón</h1>
      </div>
      <div class="col-sm-6">
        <ol class="breadcrumb float-sm-right">
          <li class="breadcrumb-item"><a href="index.php"><i class="fa fa-home"></i> Inicio</a></li>
          <li class="breadcrumb-item active">Dirección</li>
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
            <h3 class="card-title">Listado de Direcciones</h3>
            <button class="btn btn-danger btn-sm float-right" data-toggle="modal" onclick="AbrirModalRegistro()"><i class="fas fa-plus"></i>&nbsp;Nuevo registro</button>
          </div>
          <div class="card-body">
            <div class="table-responsive">
              <table id="tabla_direccion2" class="table tabel-display table-nowrap">
                <thead>
                  <tr>
                    <th style="text-align: center;width: 20px;word-wrap: break-word;">#</th>
                    <th>Direcciones</th>
                    <th style="text-align: center;">Estatus</th>
                    <th style="text-align: center;">Unidades</th>
                    <th style="text-align: center;">Acci&oacute;n</th>
                  </tr>
                </thead>
                <tbody>
                </tbody>

              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Modal -->
<div class="modal fade" id="modal_registro">
  <div class="modal-dialog modal-lg" role="document">
    <div class="modal-content">
      <div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
        <img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
        <h4 class="modal-title" id="exampleModalLabel" style="flex-grow: 1; text-align: center; margin: 0;"><b>REGISTRAR DIRECCIÓN</b></h4>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="row">
          <div class="col-sm-8">
            <div class="form-group">
              <label>Nombre <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" onkeypress="return soloLetras(event)" maxlength="100" placeholder="Ingresar nombre" id="txt_nombre">
            </div>
          </div>
          <div class="col-sm-4">
            <div class="form-group">
              <label>Estatus <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="ACTIVO" readonly="" style="text-align:center;font-weight: bold;">
            </div>
          </div>
          <div class="col-md-8">
            <div class="form-group">
              <label>Unidad <span style="color: red;">(*)</span>:</label>
              <select id="combo_unidades_registro" name="combo_unidades_registro" class="select2"></select>
            </div>
          </div>
          <div class="col-md-4">
            <label>&nbsp;</label>
            <button type="button" class="btn btn-danger" style="width: 100%" onclick="Agregarunidad_detalle()"><i class="fa fa-plus"></i> &nbsp; Agregar </button>
          </div>
          <div class="col-lg-12 form-group" style="text-align: left;font-weight: bold;color: #9B0000">
            Campos Obligatorios (*)
          </div>
          <div class="col-12 table-responsive">
            <center><label>Listado de Unidades</label></center>
            <table id="detalle_unidad" class="table">
              <thead>
                <tr>
                  <th style="text-align:center" hidden>Id</th>
                  <th style="text-align:left">Requsito</th>
                  <th style="text-align:center">Estado</th>
                  <th style="text-align:center">Acci&oacute;n</th>
                </tr>
              </thead>
              <tbody id="tbody_detalle_unidad">
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
        <button type="button" style="cursor:pointer;" onclick="Registrar_Direccion2();" class="btn btn-sm btn-success"><i class="fas fa-plus"></i><b>&nbsp;Registrar</b>&nbsp;</button>&nbsp;&nbsp;
      </div>
    </div>
  </div>
</div>
<!-- Fin Modal -->
<!-- Modal -->
<div class="modal fade" id="modal_editar">
  <div class="modal-dialog modal-lg" role="document">
    <div class="modal-content">
      <div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
        <img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
        <h4 class="modal-title" id="exampleModalLabel" style="flex-grow: 1; text-align: center; margin: 0;"><b>MODIFICAR TIPO DE DOCUMENTO</b></h4>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="row">
          <div class="col-sm-6">
            <input type="text" id="iddireccion2" hidden> <!-- text input -->
            <div class="form-group">
              <label>Nombre <span style="color: red;">(*)</span>:</label>
              <input type="text" class="form-control" placeholder="Ingresar nombre" onkeypress="return soloLetras(event)" maxlength="100" id="txt_nombre_editar">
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
          <button type="button" style="cursor:pointer;" onclick="Modificar_Direccion2();" class="btn btn-sm btn-success"><i class="fa fa-pen-alt"></i><b>&nbsp;Actualizar</b>&nbsp;</button>&nbsp;&nbsp;
        </div>
      </div>
    </div>
  </div>

</div>
<div class="modal fade" id="modal_unidades">
  <div class="modal-dialog modal-lg" role="document">
    <div class="modal-content">
      <div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
        <img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
        <div style="text-align: center; flex-grow: 1;">
          <h5 class="modal-title" id="exampleModalLabel">
            <b>DIRECCION</b>
          </h5>
          <label style="color: white;" id="lb_direccion2"></label>
        </div>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="row">
          <input type="text" id="iddireccion2_requerimientos" hidden>
          <div class="col-md-8">
            <div class="form-group">
              <label>Unidades <span style="color: red;">(*)</span>:</label>
              <select id="combo_unidades" class="select2"></select>
            </div>
          </div>
          <div class="col-md-4">
            <label>&nbsp;</label>
            <button type="button" class="btn btn-danger" style="width: 100%" onclick="registrar_departamento()"><i class="fa fa-plus"></i> &nbsp; Agregar </button>
          </div>
          <div class="col-lg-12 form-group" style="text-align: left;font-weight: bold;color: #9B0000">
            Campos Obligatorios (*)
          </div>
          <div class="table-responsive">
            <table id="tabla_unidadess_asignadas" class="table tabel-display table-nowrap">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Unidades</th>
                  <th style="text-align: center;">Estado</th>
                  <th style="text-align: center;">Cargos</th>
                  <th style="text-align: center;">Acci&oacute;n</th>
                </tr>
              </thead>
            </table>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
      </div>
    </div>
  </div>
</div>
<!-- Fin Modal -->

<!-- Modal Cargos -->
<div class="modal fade" id="modal_cargos">
  <div class="modal-dialog modal-lg" role="document">
    <div class="modal-content">
      <div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
        <img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
        <div style="text-align: center; flex-grow: 1;">
          <h5 class="modal-title" id="exampleModalLabel">
            <b>UNIDAD </b>
          </h5>
          <label style="color: white;" id="lb_unidad"></label>
        </div>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <div class="row">
          <input type="text" id="idunidad_cargos" hidden>
          <div class="col-md-8">
            <div class="form-group">
              <label>Cargos <span style="color: red;">(*)</span>:</label>
              <select id="combo_cargos" class="select2"></select>
            </div>
          </div>
          <div class="col-md-4">
            <label>&nbsp;</label>
            <button type="button" class="btn btn-danger" style="width: 100%" onclick="registrar_equipo()"><i class="fa fa-plus"></i> &nbsp; Agregar </button>
          </div>
          <div class="col-lg-12 form-group" style="text-align: left;font-weight: bold;color: #9B0000">
            Campos Obligatorios (*)
          </div>
          <div class="table-responsive">
            <table id="tabla_cargos" class="table tabel-display table-nowrap">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Cargos</th>
                  <th style="text-align: center;">Estado</th>
                  <th style="text-align: center;">Acci&oacute;n</th>
                </tr>
              </thead>
              <tbody></tbody>
            </table>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
      </div>
    </div>
  </div>
</div>
<script src="js/console_direccion2.js?rev=<?php echo time(); ?>"></script>

<script>
  $("#modal_registro").on('shown.bs.modal', function() {
    $("#txt_nombre").focus();
  })
  $('.select2').select2();
  listar_direccion2();
</script>
<script type="text/javascript">
  $('body').css('padding-right', '0');
  $(document.body).on('hide.bs.modal,hidden.bs.modal', function() {
    $('body').css('padding-right', '0');
  });
</script>