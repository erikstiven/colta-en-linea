<?php
session_start();
if (isset($_SESSION['tiempo_sistema'])) {
  if ($_SESSION['tiempo_sistema'] < time()) {
    session_destroy();
    echo "<script>sesion();</script>";
  } else {
    $_SESSION['tiempo_sistema'] = time() + 1800;
  }
}
if (!isset($_SESSION['id_usuario_sistematramite'])) {
  echo "<script>sesion();</script>";
}
?>

<style>
  #tabla_usuario {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    table-layout: fixed;
    border-radius: 15px;
    overflow: hidden;
  }

  #tabla_usuario thead {
    background: linear-gradient(to right, #1572e8, #224b94, #005dcf);
    color: #fff;
  }

  #tabla_usuario th,
  #tabla_usuario td {
    padding: 10px;

  }

  #tabla_usuario th {
    font-weight: bold;
  }

  #tabla_usuario td {
    background-color: #ececed;
  }

  .nowrap {
    white-space: nowrap;
  }

  .password-requirements .valid i {
    color: green;
  }

  .password-requirements .invalid i {
    color: red;
  }


  .password-requirements {
    list-style-type: none;
    padding-left: 0;
  }

  .password-requirements li {
    display: flex;
    align-items: center;
  }
</style>
<section class="content-header">
  <div class="container-fluid">
    <div class="row mb-2">
      <div class="col-sm-6">
        <h1 class="m-0 text-dark">Mantenimiento Usuario</h1>
      </div>
      <div class="col-sm-6">
        <ol class="breadcrumb float-sm-right">
          <li class="breadcrumb-item"><a href="index.php"><i class="fa fa-home"></i> Inicio</a></li>
          <li class="breadcrumb-item active"> Usuario</li>
        </ol>
      </div>
    </div>
  </div>
</section>
<section class="content">
  <div class="container-fluid">
    <div class="row">
      <div class="col-12">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Listado de los Usuarios</h3>
            <button class="btn btn-danger btn-sm float-right" onclick="abrirModalRegistro()"><i class="fas fa-plus"></i>&nbsp;Nuevo registro</button>
          </div>
          <div class="card-body" style="color:#000000;font-size:small;">
            <div class="table-responsive">
              <table id="tabla_usuario" style="table-layout:fixed;width: 100%" class="table tabel-display table-nowrap">
                <thead>
                  <tr>
                    <th style="text-align: center;width: 20px;word-wrap: break-word;">#</th>
                    <th style="width: 50px;word-wrap: break-word;">Usuario</th>
                    <th style="width: 70px;word-wrap: break-word;">Cargo</th>
                    <th style="width: 100px;word-wrap: break-word;">Datos empleado</th>
                    <th style="width: 80px;word-wrap: break-word;">Unidad</th>
                    <th style="text-align: center;width: 50px;word-wrap: break-word;">Clave</th>
                    <th style="text-align: center;width: 50px;word-wrap: break-word;"></th>
                    <th style="text-align: center;width: 60px;word-wrap: break-word;"></th>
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
<div class="modal fade bs-example-modal-lg" id="modal_editar_usuario" style="padding:50px 0">
  <div class="modal-dialog ">
    <div class="modal-content">
      <div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
        <img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
        <h4 class="modal-title" id="exampleModalLabel" style="flex-grow: 1; text-align: center; margin: 0;"><b>Editar datos del Usuario</b></h4>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="modal-body">
        <form class="form-horizontal" onsubmit="return false" autocomplete="false">
          <div class="box-body">
            <div class="">
              <div class="form-group row">
                <input type="text" hidden id="txt_idsuario">
                <label class="col-sm-4 control-label label_modificado">Tipo Usuario</label>
                <div class="col-sm-7">
                  <input type="text" class="form-control" style="background:#fff;font-weight:bold;" disabled="" id="txt_tipousuario" placeholder="Tipo Usuario" maxlength="40">
                </div>
              </div>
              <div class="form-group row">
                <label class="col-sm-4 control-label label_modificado">Usuario</label>
                <div class="col-sm-7">
                  <input type="text" id="txtoriginal" value="" hidden='true'>
                  <input type="text" style="background:#fff;font-weight:bold;" id="txt_usuario" class="form-control" disabled="">
                </div>
              </div>
              <div class="form-group row">
                <label class="col-sm-4 control-label label_modificado"> Empleado</label>
                <div class="col-sm-7">
                  <select class="select2-purple select2 is-invalid-sin-icon" data-dropdown-css-class="select2-purple" id="txt_empleado" name="txt_empleado" style="width: 100%;">
                  </select>
                </div>
              </div>
              <!-- ================================================= -->
              <div class="form-group row">
                <label class="col-sm-4 control-label label_modificado"> Direcci&oacuten</label>
                <div class="col-md-6 form-group" hidden>
                  <label>Direccion <span style="color: red;">(*)</span>:</label>
                  <input type="text" id="txt_direccion_cod_editar" class="form-control" readonly>
                </div>
                <div class="col-sm-7">
                  <select class="select2-danger select2" data-dropdown-css-class="select2-danger" name="cmb_direccion_editar" id="cmb_direccion_editar" style="width: 100%;">
                  </select>
                </div>
              </div>
              <div class="form-group row">
                <label class="col-sm-4 control-label label_modificado"> Unidad</label>
                <div class="col-md-6 form-group" hidden>
                  <label>Area <span style="color: red;">(*)</span>:</label>
                  <input type="text" id="txt_area_cod_editar" class="form-control" readonly>
                </div>
                <div class="col-sm-7">
                  <select class="select2-danger select2" data-dropdown-css-class="select2-danger" name="cmb_area_editar" id="cmb_area_editar" style="width: 100%;">
                  </select>
                </div>
              </div>
              <div class="form-group row" style="font-weight: bold;">
                <div class="col-md-6 form-group" hidden>
                  <input type="text" id="txt_cargo_cod_editar" class="form-control" readonly>
                </div>
                <label class="col-sm-4 control-label label_modificado">Cargo </label>
                <div class="col-sm-7">
                  <select class="select2-danger select2" data-dropdown-css-class="select2-danger" id="cmb_cargo_editar" style="width: 100%;">
                  </select>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
      <div class="modal-footer">
        <div class="form-group">
          <button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
          <button type="button" style="cursor:pointer;" onclick="editar_usuario();" class="btn btn-sm btn-success"><i class="fa fa-pen-alt"></i><b>&nbsp;Actualizar</b>&nbsp;</button>&nbsp;&nbsp;
        </div>
      </div>
    </div>
  </div>
</div>
<!-- 
===================================MODAL REGISTRO DE USURAIO ============================================= -->

<div class="modal fade" id="modal_registro_usuario">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
        <img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
        <h4 class="modal-title" id="exampleModalLabel" style="flex-grow: 1; text-align: center; margin: 0;"><b>REGISTRO DE USUARIO</b></h4>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>


      <div class="modal-body">
        <form class="form-horizontal" onsubmit="return false" autocomplete="off">
          <div class="col-12 row">
            <div class="col-md-6 form-group">
              <label>Usuario <span style="color: red;">(*)</span>:</label>
              <input type="text" id="txt_usuario_registro" onkeypress="return soloNroDocumento(event)" class="form-control" autocomplete="new-password" placeholder="Ingrese usuario">
            </div>
            <div class="col-md-6 form-group">
              <label>Contrase&ntilde;a <span style="color: red;">(*)</span>:</label>
              <div class="input-group">
                <input type="password" id="txt_clave_registro" class="form-control" autocomplete="new-password" placeholder="Ingrese password" onkeyup="validatePassword()">
                <div class="input-group-append">
                  <button class="btn btn-outline-primary btn-sm" type="button" onclick="togglePasswordVisibility()">
                    <i class="fa fa-eye" id="password-icon"></i>
                  </button>
                </div>
              </div>
            </div>
            <!-- Tabla de requisitos de contraseña -->
            <div class="col-md-12 form-group">
              <table class="table table-bordered" style="border-radius: 15px;">
                <tbody>
                  <tr>
                    <td>
                      <ul class="password-requirements">
                        <Label>La contraseña debe contener</Label>
                        <div class="row from-center">
                          <div class="col-md-6">
                            <li id="length"><i class="fa fa-times-circle password-icon" style="display: none;"></i> 8 caracteres</li>
                            <li id="uppercase"><i class="fa fa-times-circle password-icon" style="display: none;"></i> 1 letra mayúscula</li>
                            <li id="lowercase"><i class="fa fa-times-circle password-icon" style="display: none;"></i> 1 letra minúscula</li>
                          </div>
                          <div class="col-md-6">
                            <li id="number"><i class="fa fa-times-circle password-icon" style="display: none;"></i> 1 número</li>
                            <li id="symbol"><i class="fa fa-times-circle password-icon" style="display: none;"></i> 1 símbolo, ! @ # ?</li>
                          </div>
                        </div>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="col-md-12 form-group">
              <label style="text-align: right;">Empleado <span style="color: red;">(*)</span>:</label>
              <select class="select2-purple select2 is-invalid-sin-icon" data-dropdown-css-class="select2-purple" id="cmb_empleado_registro" name="cmb_empleado_registro" style="width: 100%;">
              </select>
            </div>
            <!-- Campos de solo lectura para mostrar empleado_id y empleado_email -->
            <div class="col-md-6 form-group" hidden>
              <label>Nombre Empleado <span style="color: red;">(*)</span>:</label>
              <input type="text" id="txt_empleado_nombre" class="form-control" readonly>
            </div>
            <div class="col-md-6 form-group" hidden>
              <label>ID Empleado <span style="color: red;">(*)</span>:</label>
              <input type="text" id="txt_empleado_id" class="form-control" readonly>
            </div>
            <div class="col-md-6 form-group" hidden>
              <label>Email <span style="color: red;">(*)</span>:</label>
              <input type="text" id="txt_empleado_email" class="form-control" readonly>
            </div>
            <!-- ================================================= -->
            <div class="col-md-6 form-group" hidden>
              <label>Direccion <span style="color: red;">(*)</span>:</label>
              <input type="text" id="txt_direccion_cod" class="form-control" readonly>
            </div>
            <div class="col-md-6 form-group">
              <label>Direcci&oacuten <span style="color: red;">(*)</span>:</label>
              <select class="select2-danger select2" data-dropdown-css-class="select2-danger" name="cmb_direccion_registro" id="cmb_direccion_registro" style="width: 100%;">
              </select>
            </div>
            <div class="col-md-6 form-group" hidden>
              <label>Area <span style="color: red;">(*)</span>:</label>
              <input type="text" id="txt_area_cod" class="form-control" readonly>
            </div>
            <div class="col-md-6 form-group">
              <label>Unidad <span style="color: red;">(*)</span>:</label>
              <select class="select2-danger select2" data-dropdown-css-class="select2-danger" name="cmb_area_registro" id="cmb_area_registro" style="width: 100%;">
              </select>
            </div>

            <div class="col-md-6 form-group">
              <label>Cargo <span style="color: red;">(*)</span>:</label>
              <select class="select2-danger select2" data-dropdown-css-class="select2-danger" name="cmb_cargo_registro" id="cmb_cargo_registro" style="width: 100%;">
              </select>
            </div>
            <div class="col-lg-12 form-group" style="text-align: left;font-weight: bold;color: #9B0000">
              Campos Obligatorios (*)
            </div>
          </div>
        </form>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
        <button type="button" style="cursor:pointer;" onclick="registrar_usuario();" class="btn btn-sm btn-success"><i class="fa fa-user-plus"></i><b>&nbsp;Registrar</b>&nbsp;</button>&nbsp;&nbsp;
      </div>
    </div>
  </div>
</div>

<div class="modal fade bs-example-modal-lg" id="modal_configuracion">
  <div class="modal-dialog">
    <div class="modal-content form-horizontal">
      <div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
        <img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
        <h4 class="modal-title" id="exampleModalLabel" style="flex-grow: 1; text-align: center; margin: 0;"><b>CONFIGURACI&Oacute;N</b></h4>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="">
        <div class="modal-body">
          <div class="row">
            <div class="col-md-12">
              <input type="text" hidden id="txt_idsuario_configuracion">
              <label>Usuario <span style="color: red;">(*)</span>:</label>
              <div class="form-group">
                <input type="text" id="txt_usuario_configuracion" class="form-control" style="background-color: white;" disabled>
              </div>
            </div>
            <div class="col-md-12">
              <label>Empleado <span style="color: red;">(*)</span>:</label>
              <div class="form-group">
                <input type="text" id="txt_empleado_configuracion" class="form-control" style="background-color: white;" disabled>
              </div>
            </div>
            <div class="col-lg-12 ">
              <label>Ingresar nueva Contrase&ntilde;a <span style="color: red;">(*)</span>:</label>
              <input class="form-control" type="password" placeholder="Ingresar consistencia" id="txt_clave_configuracion" onkeypress="return soloNumeros(event)"><br>
            </div>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <div class="form-group">
          <button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
          <button type="button" style="cursor:pointer;" onclick="Modificar_Clave();" class="btn btn-sm btn-success"><i class="fa fa-pen-alt"></i><b>&nbsp;Actualizar</b>&nbsp;</button>&nbsp;&nbsp;
        </div>
      </div>
    </div>
  </div>
</div>
<script src="js/console_usuario.js?rev=<?php echo time(); ?>"></script>
<script>
  listar_usuario_admin();
  $(".select2").select2();
  /*$('.tags').select2({
      containerCssClass: " is-invalid-sin-icon"
  });*/
  combo_direccion();
  combo_area();
  combo_rol();
  combo_empleado();
  combo_cargo();
</script>
<style type="text/css">
  .is-invalid-sin-icon {
    border-color: #dc3545 !important;
    padding-right: 2.25rem !important;
    background-repeat: no-repeat;
    background-position: right calc(.375em + .1875rem) center;
    background-size: calc(.75em + .375rem) calc(.75em + .375rem);
  }
</style>
<script type="text/javascript">
  $('body').css('padding-right', '0');
  $(document.body).on('hide.bs.modal,hidden.bs.modal', function() {
    $('body').css('padding-right', '0');
  });
</script>
<script>
  function togglePasswordVisibility() {
    const passwordInput = document.getElementById('txt_clave_registro');
    const passwordIcon = document.getElementById('password-icon');
    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      passwordIcon.classList.remove('fa-eye');
      passwordIcon.classList.add('fa-eye-slash');
    } else {
      passwordInput.type = 'password';
      passwordIcon.classList.remove('fa-eye-slash');
      passwordIcon.classList.add('fa-eye');
    }
  }

  function validatePassword() {
    const password = document.getElementById('txt_clave_registro').value;
    const requirements = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      symbol: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };

    // Show icons when typing starts
    const icons = document.querySelectorAll('.password-icon');
    icons.forEach(icon => {
      icon.style.display = 'inline';
    });

    for (const requirement in requirements) {
      const element = document.getElementById(requirement);
      const icon = element.querySelector('i');
      if (requirements[requirement]) {
        element.classList.remove('invalid');
        element.classList.add('valid');
        icon.classList.remove('fa-times-circle');
        icon.classList.add('fa-check-circle');
        icon.style.color = 'green'; // Set icon color to green
      } else {
        element.classList.remove('valid');
        element.classList.add('invalid');
        icon.classList.remove('fa-check-circle');
        icon.classList.add('fa-times-circle');
        icon.style.color = 'red'; // Set icon color to red
      }
    }
  }

  // Attach the validatePassword function to the input event
  document.getElementById('txt_clave_registro').addEventListener('input', validatePassword);
</script>