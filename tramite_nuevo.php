<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <title>Tr&aacute;mite Virtual | Sistema Mesa de Partes</title>
  <link rel="icon" href="./Vista/plantilla/assets/img/icon.ico" type="image/x-icon" />
  <!-- Font Awesome Icons -->
  <link rel="stylesheet" href="Vista/_Plantilla/plugins/fontawesome-free/css/all.min.css">
  <link rel="stylesheet" href="Vista/_Plantilla/plugins/select2/css/select2.min.css">
  <link rel="stylesheet" href="Vista/_Plantilla/plugins/select2-bootstrap4-theme/select2-bootstrap4.min.css">
  <!-- Theme style -->
  <link rel="stylesheet" href="Vista/_Plantilla/dist/css/adminlte.min.css">
  <!-- Google Font: Source Sans Pro -->
  <link href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,400i,700" rel="stylesheet">
  <link rel="stylesheet" href="Vista/_Plantilla/plugins/icheck-bootstrap/icheck-bootstrap.min.css">

  <!-- Tailwind CSS  -->
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">

</head>

<body class="hold-transition sidebar-collapse layout-top-nav">
  <style type="text/css">
    .form-control {
      border: 2px solid #ccc;
      padding: 10px;
      font-size: 16px;
    }

    .valid {
      border-color: green;
    }

    .invalid {
      border-color: red;
    }

    .icon {
      display: none;
      width: 20px;
      /* Ajusta el tamaño del ícono */
      height: 20px;
      /* Ajusta el tamaño del ícono */
      margin-left: 10px;
      vertical-align: middle;
    }

    .icon.valid {

      display: inline;
    }

    .icon.invalid {

      display: inline;
    }

    .btn-success {
      background: #28a745 linear-gradient(180deg, #48b461, #28a745) repeat-x !important;
      color: white;
    }

    .btn-warning {
      background: #ffc107 linear-gradient(180deg, #ffca2c, #ffc107) repeat-x !important;
      /*color:white;*/
    }

    .card-danger.card-outline {
      border-top: 3px solid #dc3545 linear-gradient(180deg, #e15361, #dc3545) repeat-x !important;
    }

    .card-danger:not(.card-outline)>.card-header {
      background: #dc3545 linear-gradient(180deg, #e15361, #dc3545) repeat-x !important;
    }

    .btn-danger {
      background: #dc3545 linear-gradient(180deg, #e15361, #dc3545) repeat-x !important;
    }

    .nav-pills .nav-link.active,
    .nav-pills .show>.nav-link {
      color: #fff;
      /*background-color: #007bff;*/
      background: #007bff linear-gradient(180deg, #268fff, #007bff) repeat-x !important;
    }

    .btn-info {
      background: #17a2b8 linear-gradient(180deg, #3ab0c3, #17a2b8) repeat-x !important;
    }

    .btn-primary,
    .swal2-confirm {
      background: #007bff linear-gradient(180deg, #268fff, #007bff) repeat-x !important;
    }

    .card-purple:not(.card-outline)>.card-header {
      background: #6f42c1 linear-gradient(180deg, #855eca, #6f42c1) repeat-x !important;
    }
  </style>
  <div class="wrapper">

    <!-- Navbar -->
    <nav class="main-header navbar navbar-expand-md navbar-light navbar-white">
      <a href="tramite_nuevo.php" class="navbar-brand">
        <img src="https://gadcolta.gob.ec/gadcolta/LOGO_GAD_HORIZONTAL.png" alt="Logo GAD COLTA" style="width: 160px; opacity: .8; color: white;">
      </a>
      <div class="container">
        <button class="navbar-toggler order-1" type="button" data-toggle="collapse" data-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse order-3" id="navbarCollapse">
          <!-- Left navbar links -->
          <ul class="navbar-nav">
            <!-- <li class="nav-item">
              <a href="index.php" class="nav-link"><i class="fa fa-user"></i> &nbsp;Login</a>
            </li> -->
            <li class="nav-item">
              <a href="seguimiento.php" class="nav-link"><i class="fa fa-search"></i> &nbsp;Seguimiento Tr&aacute;mite</a>
            </li>
          </ul>
        </div>
        </ul>
      </div>
    </nav>
    <!-- /.navbar -->

    <!-- Content Wrapper. Contains page content -->
    <div class="content-wrapper">
      <!-- Content Header (Page header) -->
      <div class="content-header">
        <div class="card-header  d-flex p-0">
          <h1 class="m-0 text-dark"> Tr&aacute;mite Virtual <small></small></h1>
          <ul class="nav nav-pills ml-auto p-2">
            <li class="nav-item"><a class="nav-link active" href="#tab_1" data-toggle="tab">Nuevo Tr&aacute;mite</a></li>
          </ul>
        </div><!-- /.container-fluid -->
      </div>
      <div class="content">
        <div class="container">
          <div class="row">
            <div class="col-12">
              <div class="card  ">
                <div class="card-body">
                  <div class="tab-content">
                    <div class="tab-pane active" id="tab_1">
                      <form autocomplete="false" id="form_registro_tramite">
                        <div class="row">
                          <div class="col-md-6">
                            <div class="card card-danger">
                              <div class="card-header bg-gradient-to-r from-red-600 via-red-500 to-red-400 rounded-thead">
                                <h3 class="card-title"><b>Datos del Remitente</b></h3>
                                <div class="card-tools">
                                  <button type="button" class="btn btn-danger" data-card-widget="collapse"><i class="fas fa-minus"></i></button>
                                </div>
                              </div>
                              <div class="card-body">
                                <div class="">
                                  <div class="row">
                                    <div class="col-lg-4 form-group"> <!-- ingresar cedula -->

                                      <label id="xprogress"></label>
                                      <label>Cédula <span style="color: red;">(*)</span>:</label>
                                      <div class="input-group margin">
                                        <input class="form-control" type="text" placeholder="Ingresar cédula" maxlength="10" id="txtdni" name="txtdni" onkeypress="return soloNumeros(event)" onkeyup="validarCedula(event)">
                                        <i id="icon" class="password-icon fa" style="display: none;"></i>
                                      </div>
                                    </div>

                                    <div class="col-lg-8 form-group">
                                      <label>Nombre <span style="color: red;">(*)</span>:</label> <!-- ingresar Nombre -->
                                      <input class="form-control" type="text" placeholder="Ingresar nombre" maxlength="150" id="txtnombre" name="txtnombre" onkeypress="return soloLetras(event)">
                                    </div>
                                    <div class="col-lg-6 form-group"> <!-- ingresar apellido paterno -->
                                      <label>Apellido Paterno <span style="color: red;">(*)</span>:</label>
                                      <input class="form-control" type="text" placeholder="Ingresar apellido paterno" maxlength="70" id="txtapepat" name="txtapepat" onkeypress="return soloLetras(event)">
                                    </div>
                                    <div class="col-lg-6 form-group"> <!-- ingresar apellido materno -->
                                      <label>Apellido Materno:<span style="color: red;">(*)</span> </label>
                                      <input class="form-control" type="text" placeholder="Ingresar apellido materno" maxlength="70" id="txtapemat" name="txtapemat" onkeypress="return soloLetras(event)">
                                    </div>
                                    <div class="col-lg-6 form-group"> <!-- ingresar celular -->
                                      <label>Celular:<span style="color: red;">(*)</span></label>
                                      <input class="form-control" onkeypress="return soloNumeros(event)" type="text" placeholder="Ingresar nro de celular" maxlength="10" id="txtcelular" name="txtcelular">
                                    </div>
                                    <div class="col-lg-6 form-group"> <!-- ingresar email -->
                                      <label>Email <span style="color: red;">(*)</span>:</label>
                                      <input class="form-control" onkeypress="return soloNumerosyletras(event)" type="email" placeholder="Ingresar su email" maxlength="250" id="txtemail" name="txtemail">
                                    </div>
                                    <div class="col-lg-6 form-group"> <!-- ingresar cargo -->
                                      <label>Cargo </span>:</label>
                                      <input class="form-control" type="text" placeholder="Ingresar su Cargo" maxlength="70" id="txtcargo" name="txtcargo" onkeypress="return soloLetras(event)">
                                    </div>
                                    <div class="col-lg-6 form-group"> <!-- ingresar direccion -->
                                      <label>Direcci&oacute;n <span style="color: red;">(*)</span>:</label>
                                      <input class="form-control" onkeypress="return soloNumerosyletras(event)" type="text" placeholder="Ingresar direcci&oacute;n" id="txt_direccion" name="txt_direccion" maxlength="255">
                                    </div>
                                    <div class="col-md-12"> <!-- representacion -->
                                      <div class="col-12 row">
                                        <label>En representacion de <span style="color: red;">(*)</span>:</label>
                                      </div>
                                      <div class="col-12 row">
                                        <input type="text" hidden id="txt_representacion" name="txt_representacion">
                                        <div class="col-4 form-group clearfix">
                                          <div class="icheck-danger d-inline">
                                            <input type="radio" id="rad_representacion1" value="A Nombre Propio" name="r1" checked>
                                            <label for="rad_representacion1" style="font-size: 15px !important;font-weight: normal;"> A Nombre Propio </label>
                                          </div>
                                        </div>

                                        <div class="col-4 form-group clearfix">
                                          <div class="icheck-success d-inline">
                                            <input type="radio" id="rad_representacion3" value="Persona Jurídica" name="r1">
                                            <label for="rad_representacion3" style="font-size: 15px !important;font-weight: normal;">Persona Jur&iacute;dica</label>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div id="div_juridico" class="col-12" style="display: none;"> <!-- representacion inputs -->
                                      <div class="row">
                                        <div class="col-md-4 form-group">
                                          <label>RUC <span style="color: red;">(*)</span>:</label>
                                          <div class="input-group margin">
                                            <input type="text" id="txt_ruc" name="txt_ruc" maxlength="13" onkeypress="return soloNumeros(event)" onkeyup="validarRUC_EC(event)" placeholder="Ingresar RUC" class="form-control">
                                            <i id="icon_ruc" class="password-icon fa" style="display: none;"></i>
                                          </div>
                                        </div>
                                        <div class="col-md-8 form-group">
                                          <label>Empresa <span style="color: red;">(*)</span>:</label>
                                          <input type="text" id="txt_empresa" onkeypress="return soloNumerosyletras(event)" name="txt_empresa" placeholder="Ingresar datos de la empresa" class="form-control">
                                        </div>
                                      </div>

                                    </div>
                                    <div class="col-lg-12" style="text-align: left;font-weight: bold;color: red">
                                      Campos Obligatorios (*)
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="col-md-6">
                            <div class="card ">
                              <div class="card-header bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 rounded-thead">
                                <h3 class="card-title" style="color: white; "><b>Datos del Documento</b></h3>
                                <div class="card-tools">
                                  <button type="button" class="btn btn-primary" data-card-widget="collapse"><i class="fas fa-minus"></i></button>
                                </div>
                              </div>
                              <div class="card-body">
                                <div class="row">
                                  <div class="col-md-12 form-group">
                                    <label>Tipo Documento <span style="color: red;">(*)</span>:</label>
                                    <select class="select2-danger select2" name="cmb_tipodocumento" data-dropdown-css-class="select2-danger" id="cmb_tipodocumento" style="width: 100%;">
                                    </select>
                                  </div>
                                  <div class="col-md-12 row">
                                    <div class="col-md-12"><label style="font-size: small;">REQUISITOS:</label></div>
                                    <div class="col-md-1"></div>
                                    <div class="col-md-10 form-group">
                                      <div style="text-align: justify;font-size: small;font-weight: bold;color: #9B0000;" id="div_requisitos"></div>
                                    </div>
                                    <div class="col-md-1"></div>
                                  </div>
                                  <!-- <div class="col-md-12 form-group">
                                    <label>Nº Documento <span style="color: red;">(*)</span>:</label>
                                    <input type="text" value="" class="form-control" onkeypress="return soloNroDocumento(event)" id="txt_nrodocumentos" maxlength="20" name="txt_nrodocumentos" placeholder="Ingrese nro del documento">
                                  </div> -->

                                  <div class="col-md-12 form-group">
                                    <label>Asunto del Tr&aacute;mite <span style="color: red;">(*)</span>:</label>
                                    <textarea rows="2" name="txt_asunto" id="txt_asunto" onkeypress="return soloNumerosyletras(event)" class="form-control" style='resize: none' maxlength="255" placeholder="Asunto del documento"></textarea>
                                  </div>
                                  <div class="col-md-12 form-group">
                                    <label>Observacion:</label>
                                    <textarea rows="2" name="txt_observacion" id="txt_observacion" onkeypress="return soloNumerosyletras(event)" class="form-control" style='resize: none' maxlength="255" placeholder="Observaciones"></textarea>
                                  </div>
                                  <div class="col-md-10 form-group" hidden>
                                    <label for="txt_archivo">Adjuntar documento (pdf,docx,zip,jpg,png,rar,xlsx)(Adjuntar en un solo archivo todos los requisitos):</label>
                                    <div class="input-group">
                                      <div class="custom-file">
                                        <input type="file" accept=".pdf,.PDF,.docx,.zip,.jpg,.png,.jpeg,.rar,.xls,.xlsx" class="custom-file-input form-control" id="txt_archivo" name="txt_archivo">
                                        <label class="custom-file-label" id="lb_archivo" for="txt_archivo">Seleccionar Archivo</label>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="col-md-2 form-group" hidden><br>
                                    <label>Nº Folios:</label>
                                    <input type="text" class="form-control" onkeypress="return soloNumeros(event)" id="txt_folios" maxlength="3" name="txt_folios" placeholder="Ingrese nro de hojas">
                                  </div>
                                  <div class="col-md-12">
                                    <div id="actions" class="row">
                                      <div class="col-lg-12">
                                        <div class="btn-group w-100">
                                          <span class="btn bg-gradient-success col fileinput-button">
                                            <i class="fas fa-plus"></i>
                                            <span>Agregar</span>
                                          </span>
                                          <button type="reset" class="btn btn-warning col cancel">
                                            <i class="fas fa-times-circle"></i>
                                            <span>Cancelar</span>
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                    <div class="table table-striped files" id="previews">
                                      <div id="template_oeew" class="row mt-2">
                                        <div class="col-auto">
                                          <span class="preview"><img src="data:," alt="" data-dz-thumbnail /></span>
                                        </div>
                                        <div class="col d-flex align-items-center">
                                          <p class="mb-0">
                                            <span class="lead" data-dz-name></span>
                                            (<span data-dz-size></span>)
                                          </p>
                                          <strong class="error text-danger" data-dz-errormessage></strong>
                                        </div>
                                        <div class="col-4 d-flex align-items-center">
                                          <div class="progress progress-striped active w-100" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                                            <div class="progress-bar progress-bar-success" style="width:0%;" data-dz-uploadprogress></div>
                                          </div>
                                        </div>
                                        <div class="col-auto d-flex align-items-center">
                                          <div class="btn-group">
                                            <button hidden class="btn btn-primary start">
                                              <i class="fas fa-upload"></i>
                                              <span>Start</span>
                                            </button>
                                            <button hidden data-dz-remove class="btn btn-warning cancel">
                                              <i class="fas fa-times-circle"></i>
                                              <span>Cancel</span>
                                            </button><br>
                                            <button data-dz-remove class="btn btn-danger delete">
                                              <i class="fas fa-trash"></i>
                                              <span>Eliminar</span>
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="col-md-12">
                                    <div class="form-group clearfix">
                                      <div class="icheck-warning d-inline">
                                        <input type="checkbox" onclick="opcion_verificar()" id="checkaceptar">
                                        <label for="checkaceptar" style="text-align: justify;">
                                          Declaro bajo penalidad de perjurio, que toda la información proporcionada es correcta y verídica.
                                        </label>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="col-lg-12 form-group" style="text-align:left;font-weight:bold;color: #9B0000">
                                    Campos Obligatorios (*)
                                  </div>
                                  <div class="col-md-12 fom-group">
                                    <input type='text' name='postID' hidden id='postID'>
                                    <input type="text" style="display: none;" id="txtformato" name="txtformato">
                                    <a style="cursor:pointer;color: white !important" type="button" class="btn btn-block btn-primary" id="btn_subir" onclick="registrar_tramite();">&nbsp;Enviar Tr&aacute;mite</a>
                                  </div>

                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- /.content-wrapper -->

    <!-- Control Sidebar -->

    <!-- /.control-sidebar -->

  </div>
  <!-- ./wrapper -->

  <!-- REQUIRED SCRIPTS -->

  <!-- jQuery -->
  <script src="Vista/_Plantilla/plugins/jquery/jquery.min.js"></script>
  <!-- Bootstrap 4 -->
  <script src="Vista/_Plantilla/plugins/bootstrap/js/bootstrap.bundle.min.js"></script>
  <script src="Vista/_Plantilla/plugins/bs-custom-file-input/bs-custom-file-input.min.js"></script>

  <script src="Vista/_Plantilla/dist/js/adminlte.min.js"></script>

  <script src="Vista/_Plantilla/plugins/select2/js/select2.full.min.js"></script>
  <script src="Vista/js/sweetalert2.js"></script>
  <script src="Vista/js/console_usuario.js?rev=<?php echo time(); ?>"></script>
  <script src="Vista/js/console_tramite.js?rev=<?php echo time(); ?>"></script>
  <!-- <script src="Vista/js/console_webapi.js?rev=<?php echo time(); ?>"></script>
   -->
  <link rel="stylesheet" href="Vista/_Plantilla/plugins/dropzone/min/dropzone.min.css">
  <script src="Vista/_Plantilla/plugins/dropzone/min/dropzone.min.js?rev=<?php echo time(); ?>"></script>
</body>

</html>
<script type="text/javascript">
  $(document).ready(function() {
    bsCustomFileInput.init();
    //buscar_orden_externo();
    traer_logo();
    // obtener_tokens();
  });
</script>
<style type="text/css">
  a,
  h3,
  h1 {
    font-weight: bold !important;
  }
</style>
<script type="text/javascript">
  $('.select2').select2();

  function soloNumerosyletrasDatapicker(e) {
    key = e.keyCode || e.which;
    tecla = String.fromCharCode(key).toLowerCase();
    letras = "0123456456789-";
    especiales = "";

    tecla_especial = false
    for (var i in especiales) {
      if (key == especiales[i]) {
        tecla_especial = true;
        break;
      }
    }

    if (letras.indexOf(tecla) == -1 && !tecla_especial) {
      return false;
    }
  }

  function soloNumerosyletras(e) {
    key = e.keyCode || e.which;
    tecla = String.fromCharCode(key).toLowerCase();
    letras = " áéíóúabcdefghijklmnñopqrstuvwxyz0123456456789:/.,\@-_*{}[]";
    especiales = "8-37-39-46-58";

    tecla_especial = false
    for (var i in especiales) {
      if (key == especiales[i]) {
        tecla_especial = true;
        break;
      }
    }

    if (letras.indexOf(tecla) == -1 && !tecla_especial) {
      return false;
    }
  }

  function soloNumeros(e) {
    tecla = (document.all) ? e.keyCode : e.which;
    if (tecla == 8) {
      return true;
    }
    // Patron de entrada, en este caso solo acepta numeros
    patron = /[0-9]/;
    tecla_final = String.fromCharCode(tecla);
    return patron.test(tecla_final);
  }

  function soloLetras(e) {
    key = e.keyCode || e.which;
    tecla = String.fromCharCode(key).toLowerCase();
    letras = " áéíóúabcdefghijklmnñopqrstuvwxyz";
    especiales = "8-37-39-46";
    tecla_especial = false
    for (var i in especiales) {
      if (key == especiales[i]) {
        tecla_especial = true;
        break;
      }
    }
    if (letras.indexOf(tecla) == -1 && !tecla_especial) {
      return false;
    }
  }

  function soloNroDocumento(e) {
    key = e.keyCode || e.which;
    tecla = String.fromCharCode(key).toLowerCase();
    letras = "abcdefghijklmnñopqrstuvwxyz0123456456789\@-_";
    especiales = "8-37-39-46-58";

    tecla_especial = false
    for (var i in especiales) {
      if (key == especiales[i]) {
        tecla_especial = true;
        break;
      }
    }
    if (letras.indexOf(tecla) == -1 && !tecla_especial) {
      return false;
    }
  }

  function mantenimiento() {
    Swal.fire("Mensaje de Aviso", "Opci&oacute;n en mantenimiento", "info");
  }
  $("#cmb_tipodocumento").change(function() {
    traer_requisitos();
  });

  function validarCedula(event) {
    const input = event.target;
    const icon = document.getElementById('icon');
    const cedula = input.value;

    // Show icon when typing starts
    icon.style.display = 'inline';

    if (cedula.length === 10 && validarCedulaEcuatoriana(cedula)) {
      input.classList.remove('invalid');
      input.classList.add('valid');
      icon.classList.remove('fa-times-circle', 'invalid');
      icon.classList.add('fa-check-circle', 'valid');
      icon.style.color = '#4caf50';
    } else {
      input.classList.remove('valid');
      input.classList.add('invalid');
      icon.classList.remove('fa-check-circle', 'valid');
      icon.classList.add('fa-times-circle', 'invalid');
      icon.style.color = 'red';
    }
  }


  function validarCedulaEcuatoriana(cedula) {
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
  function validarRUCEcuatoriano_EC(ruc) {
  if (ruc.length !== 13) return false;

  const provincia = parseInt(ruc.substring(0, 2), 10);
  if (provincia < 1 || provincia > 24) return false;

  const tercerDigito = parseInt(ruc.charAt(2), 10);
  if (tercerDigito < 0 || (tercerDigito > 6 && tercerDigito !== 9)) return false;

  const coeficientes = tercerDigito < 6 ? [2,1,2,1,2,1,2,1,2] : [4,3,2,7,6,5,4,3,2];
  const base = tercerDigito < 6 ? 10 : 11;

  let total = 0;
  for (let i = 0; i < coeficientes.length; i++) {
    let valor = parseInt(ruc.charAt(i), 10) * coeficientes[i];
    total += (valor >= base) ? valor - base + 1 : valor;
  }

  const digitoVerificador = (total % base === 0) ? 0 : base - (total % base);
  return digitoVerificador === parseInt(ruc.charAt(coeficientes.length), 10);
}

function validarRUC_EC(event) {
  const input = event.target;
  const icon = document.getElementById('icon_ruc');
  const ruc = input.value;

  // Show icon when typing starts
  icon.style.display = 'inline';

  if (ruc.length === 13 && validarRUCEcuatoriano_EC(ruc)) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    icon.classList.remove('fa-times-circle', 'invalid');
    icon.classList.add('fa-check-circle', 'valid');
    icon.style.color = 'green';
  } else {
    input.classList.remove('valid');
    input.classList.add('invalid');
    icon.classList.remove('fa-check-circle', 'valid');
    icon.classList.add('fa-times-circle', 'invalid');
    icon.style.color = 'red';
  }
}

</script>
<style>
  .btn {
    font-weight: bold;
  }

  h1 {
    font-weight: bold;
  }

  small {
    font-weight: bold;
  }

  .select2 {
    font-weight: bold;
    text-align-last: center;
  }
</style>
<script type="text/javascript">
  var fecha = new Date();
  var ano = fecha.getFullYear();
  $("#cbm_anio").val(ano).trigger("change");
  traer_idunico();
  $('input[type="file"]').on('change', function() {
    var ext = $(this).val().split('.').pop();
    console.log($(this).val());
    if ($(this).val() != '') {
      if (ext == "PDF" || ext == "pdf" || ext == "docx" || ext == "DOCX" || ext == "zip" || ext == "png" || ext == "PNG" || ext == "jpg" || ext == "JPG" || ext == "jpeg" || ext == "JPEG" || ext == "rar" || ext == "xlsx" || ext == "xls") {
        if ($(this)[0].files[0].size > 31457280) { //---- 30 MB 
          //if($(this)[0].files[0].size > 1048576){ // 1 MB
          //if($(this)[0].files[0].size > 10485760){ // ---> 10 MB
          Swal.fire("El archivo selecionado es demasiado pesado", "<label style='color:#9B0000;'>seleccionar un archivo mas liviano</label>", "warning");
          $("#txtformato").val("");
          $("#txt_archivo").val("");
          $("#lb_archivo").html("Seleccionar Archivo");
          return;
          //$("#btn_subir").prop("disabled",true);
        } else {
          //$("#btn_subir").attr("disabled",false);
        }
        $("#txtformato").val(ext);
      } else {
        $("#txtformato").val("");
        $("#txt_archivo").val("");
        $("#lb_archivo").html("Seleccionar Archivo");
        $(this).val('');
        Swal.fire("Extensión no permitida: " + ext, "", "error");
      }
    }
  });

  var cbm_representacion = "";
  var porrepresentacion = document.getElementsByName("r1");
  for (var i = 0; i < porrepresentacion.length; i++) {
    if (porrepresentacion[i].checked)
      cbm_representacion = porrepresentacion[i].value;

  }
  $("#txt_representacion").val(cbm_representacion);

  if (cbm_representacion === "A Nombre Propio") {
    document.getElementById('div_juridico').style.display = 'none';
  }
  if (cbm_representacion === "A otra Persona Natural") {
    document.getElementById('div_juridico').style.display = 'none';
  }
  if (cbm_representacion === "Persona Jurídica") {
    document.getElementById('div_juridico').style.display = 'block';
  }
  $('#rad_representacion1').on('click', function() {
    document.getElementById('div_juridico').style.display = 'none';
    $("#txt_representacion").val("A Nombre Propio");
  });
  $('#rad_representacion2').on('click', function() {
    document.getElementById('div_juridico').style.display = 'none';
    $("#txt_representacion").val("A otra Persona Natural");
  });
  $('#rad_representacion3').on('click', function() {
    document.getElementById('div_juridico').style.display = 'block';
    $("#txt_representacion").val("Persona Jurídica");
  });
  combo_tipodocumento_externo();
  opcion_verificar();

  function opcion_verificar() {
    if (document.getElementById('checkaceptar').checked == false) {
      $("#btn_subir").addClass("disabled");
    } else {
      $("#btn_subir").removeClass("disabled");
    }
  }
</script>
<style type="text/css">
  td {
    border: 2px solid black;
    word-wrap: break-word;
    text-align: justify;
  }
</style>
<style type="text/css">
  .timeline>div>div {
    margin-bottom: 15px;
    margin-right: 10px;
    position: relative;
  }

  .timeline>div>.time-label>span {
    border-radius: 4px;
    background-color: #fff;
    display: inline-block;
    font-weight: 600;
    padding: 5px;
  }

  .timeline>div>.fa,
  .timeline>div>.fab,
  .timeline>div>.far,
  .timeline>div>.fas,
  .timeline>div>div>.fas,
  .timeline>div>.glyphicon,
  .timeline>div>.ion {
    background: #adb5bd;
    background-color: rgb(173, 181, 189);
    border-radius: 50%;
    font-size: 15px;
    height: 30px;
    left: 18px;
    line-height: 30px;
    position: absolute;
    text-align: center;
    top: 0;
    width: 30px;
  }

  .timeline>div>div>.timeline-item {
    box-shadow: 0 0 1px rgba(0, 0, 0, .125), 0 1px 3px rgba(0, 0, 0, .2);
    border-radius: .25rem;
    background: #fff;
    color: #495057;
    margin-left: 60px;
    margin-right: 15px;
    margin-top: 0;
    padding: 0;
    position: relative;
  }

  .timeline>div>div>.timeline-item>.time {
    color: #999;
    float: right;
    font-size: 12px;
    padding: 10px;
  }

  .timeline>div>div>.timeline-item>.timeline-header {
    border-bottom: 1px solid rgba(0, 0, 0, .125);
    color: #495057;
    font-size: 16px;
    line-height: 1.1;
    margin: 0;
    padding: 10px;
  }

  .timeline>div>div>.timeline-item>.timeline-body,
  .timeline>div>.timeline-item>.timeline-footer {
    padding: 10px;
  }

  .timeline>div>div>.timeline-item>.timeline-body,
  .timeline>div>.timeline-item>.timeline-footer {
    padding: 10px;
  }
</style>
<div id="div_progress">
  <div class="modal fade bs-example-modal-lg" id="modal_procesar_datos_2">
    <div class="modal-dialog modal-lg modal-dialog-centered" style="width: 75%">
      <div class="modal-content">
        <div class="modal-header">
          <h4 class="modal-title" id="myModalLabel"><i class="fa fa-clock-o"></i> ESPERE UNOS MOMENTOS PORFAVOR: LOS DATOS SE ESTAN PROCESANDO.</h4>
        </div>
        <div class="modal-body center-block">
          <div id="div_cadena_progress"></div>
        </div>
      </div>
    </div>
  </div>
</div>
<script>
  Dropzone.autoDiscover = false

  // Get the template HTML and remove it from the doumenthe template HTML and remove it from the doument
  var previewNode = document.querySelector("#template_oeew")
  previewNode.id = ""
  var previewTemplate = previewNode.parentNode.innerHTML
  previewNode.parentNode.removeChild(previewNode)

  if (myDropzone) {
    myDropzone.destroy();
  }
  var arrayFiles = [];
  var myDropzone = new Dropzone(document.body, { // Make the whole body a dropzone
    url: "/", // Set the url
    init: function() {
      this.on("addedfile", function(file) {
        //console.log(arrayFiles);

        if (file.type != "application/pdf") {
          arrayFiles.push(file);
          //var index = arrayFiles.indexOf(file);
          //arrayFiles.splice(index, 1);
          this.removeFile(file);
        } else {
          arrayFiles.push(file);
        }

        //console.log(arrayFiles);
      });
      this.on("removedfile", function(file) {
        var index = arrayFiles.indexOf(file);
        arrayFiles.splice(index, 1);
        console.log("hli" + arrayFiles);
      });
    },
    //addRemoveLinks: true,
    //aceptedFile:"image/jpg",
    //maxFilesize:2,
    //maxFiles:1,
    //maxFilesize: 1,
    //maxThumbnailFilesize: 1,
    acceptedFiles: "application/pdf",
    thumbnailWidth: 80,
    thumbnailHeight: 80,
    parallelUploads: 20,
    previewTemplate: previewTemplate,
    autoQueue: false, // Make sure the files aren't queued until manually added
    previewsContainer: "#previews", // Define the container to display the previews
    clickable: ".fileinput-button" // Define the element that should be used as click trigger to select files.
  })

  myDropzone.on("addedfile", function(file) {
    // Hookup the start button
    file.previewElement.querySelector(".start").onclick = function() {
      myDropzone.enqueueFile(file)
    }
    //dropzoneForm.removeFile(file);
  })

  // Update the total progress bar
  /* myDropzone.on("totaluploadprogress", function(progress) {
     document.querySelector("#total-progress .progress-bar").style.width = progress + "%"
   })*/

  myDropzone.on("sending", function(file) {
    // Show the total progress bar when upload starts
    // document.querySelector("#total-progress").style.opacity = "1"
    // And disable the start button
    //file.previewElement.querySelector(".start").setAttribute("disabled", "disabled")
  })

  // Hide the total progress bar when nothing's uploading anymore
  /*myDropzone.on("queuecomplete", function(progress) {
    document.querySelector("#total-progress").style.opacity = "0"
  })*/

  // Setup the buttons for all transfers
  // The "add files" button doesn't need to be setup because the config
  // `clickable` has already been specified.
  /*document.querySelector("#actions .start").onclick = function() {
    myDropzone.enqueueFiles(myDropzone.getFilesWithStatus(Dropzone.ADDED))
  }*/
  document.querySelector("#actions .cancel").onclick = function() {
    myDropzone.removeAllFiles(true)
  }
</script>
<script type="text/javascript">
  function prueba() {
    alert(arrayFiles);
    // body...
  }
  //Dropzone.prototype.defaultOptions.dictInvalidFileType = "Formato no permitido";
</script>