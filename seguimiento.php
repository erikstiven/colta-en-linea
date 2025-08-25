<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <title>Tr&aacute;mite Virtual</title>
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

  <link rel="stylesheet" href="Vista/_Plantilla/plugins/datatables-bs4/css/dataTables.bootstrap4.min.css">
  <link rel="stylesheet" href="Vista/_Plantilla/plugins/datatables-responsive/css/responsive.bootstrap4.min.css">


  <script src="Vista/_Plantilla/plugins/bs-custom-file-input/bs-custom-file-input.min.js"></script>

  <style type="text/css">
    .btn-success {
      background: #28a745 linear-gradient(180deg, #48b461, #28a745) repeat-x !important;
      color: white;
    }

    .btn-warning,
    .bg-yellow {
      background: #ffc107 linear-gradient(180deg, #ffca2c, #ffc107) repeat-x !important;
      /*color:white;*/
    }

    .card-danger.card-outline {
      border-top: 3px solid #dc3545 linear-gradient(180deg, #e15361, #dc3545) repeat-x !important;
    }

    .card-danger:not(.card-outline)>.card-header {
      background: #dc3545 linear-gradient(180deg, #e15361, #dc3545) repeat-x !important;
    }

    .btn-danger,
    .bg-red {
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
    .swal2-confirm,
    .bg-blue {
      background: #007bff linear-gradient(180deg, #268fff, #007bff) repeat-x !important;
    }

    .card-purple:not(.card-outline)>.card-header {
      background: #6f42c1 linear-gradient(180deg, #855eca, #6f42c1) repeat-x !important;
    }

    .card-success:not(.card-outline)>.card-header {
      background: #28a745 linear-gradient(180deg, #48b461, #28a745) repeat-x !important;
    }

    .card-orange:not(.card-outline)>.card-header {
      background: #fd7e14 linear-gradient(180deg, #fd9137, #fd7e14) repeat-x !important;
    }

    .card-primary:not(.card-outline)>.card-header {
      background: #007bff linear-gradient(180deg, #268fff, #007bff) repeat-x !important;
    }

    .form-control {
      border: 2px solid #ccc;
      padding: 10px;
      font-size: 16px;
    }

    #txt_dni {
      width: 200px;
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

    .nav-pills .nav-link.active,
    .nav-pills .show>.nav-link {
      color: #fff;
      /*background-color: #007bff;*/
      background: #007bff linear-gradient(180deg, #268fff, #007bff) repeat-x !important;
    }
  </style>
  <style>
    #tabla_documento_externo {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      table-layout: fixed;
      border-radius: 15px;
      overflow: hidden;
    }

    #tabla_documento_externo thead {
      background: linear-gradient(to right, #1572e8, #224b94, #005dcf);
      color: #fff;
    }



    #tabla_documento_externo td {
      background-color: #ececed;
    }
  </style>
</head>

<body class="hold-transition sidebar-collapse layout-top-nav">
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
              <a href="tramite_nuevo.php" class="nav-link"><i class="fa fa-plus"></i> &nbsp;Tr&aacute;mite Nuevo</a>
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
        <div class="container">
          <div class="row mb-2">
            <div class="col-sm-6">
              <h1 class="m-0 text-dark"> Tr&aacute;mite Virtual <small></small></h1>
            </div><!-- /.col -->
            <div class="col-sm-6">
              <ol class="breadcrumb float-sm-right">
                <li class="breadcrumb-item active" style="font-weight: bold;"><i class="far fa-file-word"></i> Tr&aacute;mite</li>
              </ol>
            </div><!-- /.col -->
          </div><!-- /.row -->
        </div><!-- /.container-fluid -->
      </div>
      <div class="content">
        <div class="container">
          <div class="row">
            <div class="col-12">
              <div class="card   card-outline ">
                <div class="card-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
                  <img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
                  <h4 class="modal-title" id="exampleModalLabel" style="flex-grow: 1; text-align: center; margin: 0;"><b>Rastrear Tr&aacute;mite</b></h4>
                </div>
                <section class="content">
                  <div class="container-fluid">
                    <div class="row">
                      <div class="col-md-12">
                        <div id="div_buscartramite">
                          <div class="card ">
                            <div class="card-body">
                              <form onsubmit="return false" autocomplete="false">
                                <div class="row">
                                  <div class="col-lg-3 form-group">
                                    <label>Buscar por:</label>
                                    <select class="form-control select2" id="combo_buscar">
                                      <option value="seguimiento">N&#176; SEGUIMIENTO</option>
                                      <option value="dni">CÉDULA</option>
                                    </select>
                                  </div>
                                  <div class="col-lg-3 form-group seguimiento">
                                    <label>N&#176; Seguimiento:</label>
                                    <input class="form-control" type="text" placeholder="Nro seguimiento" maxlength="15" id="txtnrodocumento" onkeypress="return soloNroDocumento(event)">
                                  </div>
                                  <div class="col-lg-3 form-group dni" style="display: none;">
                                    <label>N&#176; CÉDULA:</label>
                                    <input class="form-control" type="text" placeholder="Nro cedula" maxlength="10" id="txtnrodocumento_cedula" onkeypress="return soloNumeros(event)">
                                  </div>
                                  <div class="col-lg-3 form-group">
                                    <label>A&ntilde;o del documento</label>
                                    <select id="cbm_anio" style="text-align: center;width: 100%" class="select2 select2-danger" data-dropdown-css-class="select2-danger">
                                      <option>2000</option>
                                      <option>2001</option>
                                      <option>2002</option>
                                      <option>2003</option>
                                      <option>2004</option>
                                      <option>2005</option>
                                      <option>2006</option>
                                      <option>2007</option>
                                      <option>2008</option>
                                      <option>2009</option>
                                      <option>2010</option>
                                      <option>2011</option>
                                      <option>2012</option>
                                      <option>2013</option>
                                      <option>2014</option>
                                      <option>2015</option>
                                      <option>2016</option>
                                      <option>2017</option>
                                      <option>2018</option>
                                      <option>2019</option>
                                      <option>2020</option>
                                      <option>2021</option>
                                      <option>2022</option>
                                      <option>2023</option>
                                      <option>2024</option>
                                      <option>2025</option>
                                      <option>2026</option>
                                      <option>2027</option>
                                      <option>2028</option>
                                      <option>2029</option>
                                      <option>2030</option>
                                      <option>2031</option>
                                      <option>2032</option>
                                    </select>
                                  </div>
                                  <div class="col-md-3 fom-group dni" style="display: none;">
                                    <label>&nbsp;</label>
                                    <button id="btn_buscar" onclick="buscar_orden_externo_dni()" class="btn btn-block bg-success" style="color: white;"><i class="fa fa-search"></i></button>
                                  </div>
                                  <div class="col-md-3 fom-group seguimiento">
                                    <label>&nbsp;</label>
                                    <button id="btn_buscar" onclick="buscar_orden_externo()" class="btn btn-block bg-success" style="color: white;"><i class="fa fa-search"></i></button>
                                  </div>
                                </div>
                              </form>
                            </div>
                          </div>
                        </div>
                        <div id="div_datostramite" style="display: none;">
                          <div class="card card-orange">
                            <div class="card-body">
                              <form onsubmit="return false" autocomplete="false">
                                <div class="row">
                                  <div class="col-lg-12 ">
                                    <div class="container-fluid">
                                      <div class="row mb-2">
                                        <div class="col-sm-6">
                                        </div>
                                        <div class="col-sm-6">
                                          <ol class="float-sm-right">
                                            <button class="btn btn-success btn-sm" style="width: 100%;" onclick="nueva_busqueda_interna()"><i class="fa fa-search"></i> &nbsp;Nueva Busqueda</button>
                                          </ol>
                                          <ol class="float-sm-right" id="ol_notificar" style="display:none">
                                            <button class="btn btn-danger btn-sm" style="width: 100%;" onclick="notificar_remitente()"><i class="fa fa-envelope"></i> &nbsp;Notificar al Remitente</button>
                                          </ol>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="col-lg-12 dni">
                                    <div class="table-responsive">
                                      <table id="tabla_documento_externo" style="table-layout:fixed;width: 100%;font-size: small;" class="table tabel-display table-nowrap">
                                        <thead>
                                          <tr>
                                            <th style="text-align: center;width: 60px;word-wrap: break-word;">Nro Seguimiento</th>
                                            <th style="width: 50px;word-wrap: break-word;">Tipo Documento</th>
                                            <th style="text-align: center;width: 40px;word-wrap: break-word;">Cédula Remi.</th>
                                            <th style="width: 90px;word-wrap: break-word;">Datos Remitente</th>
                                            <th style="text-align: left;width: 50px;word-wrap: break-word;">Origen</th>
                                            <th style="text-align: left;width: 50px;word-wrap: break-word;">Localizado en</th>
                                            <th style="text-align: center;width: 40px;word-wrap: break-word;">Estado del Doc.</th>
                                            <th style="text-align: center;width: 40px;word-wrap: break-word;">Seguimiento</th>

                                          </tr>
                                        </thead>
                                        <tbody>
                                        </tbody>

                                      </table>
                                    </div>
                                  </div>
                                  <div class="col-lg-6 seguimiento">
                                    <div class="">
                                      <table class="table" style="width: 100%;">
                                        <tr>
                                          <td style="width: 100%;text-align: center;font-weight: bold;border-top: 2px solid black;background-color: #E4E4E4" colspan="2">
                                            DATOS DEL REMITENTE
                                          </td>
                                        </tr>
                                        <tr>
                                          <td style="width: 30%;font-weight: bold;background-color: #E4E4E4">CÉDULA</td>
                                          <td style="width: 70%;"><label id="lb_dni"></label></td>
                                        </tr>
                                        <tr>
                                          <td style="width: 30%;font-weight: bold;background-color: #E4E4E4">NOMBRES - APELLIDOS</td>
                                          <td style="width: 70%;" id="lb_datos"></td>
                                        </tr>
                                        <tr>
                                          <td style="width: 30%;font-weight: bold;background-color: #E4E4E4">DIRECCI&Oacute;N</td>
                                          <td style="width: 70%;" id="lb_direccion"></td>
                                        </tr>
                                        <tr>
                                          <td style="width: 30%;font-weight: bold;background-color: #E4E4E4">E-MAIL</td>
                                          <td style="width: 70%;" id="lb_email"></td>
                                        </tr>
                                        <tr>
                                          <td style="width: 30%;font-weight: bold;background-color: #E4E4E4">REPRESENTACI&Oacute;N</td>
                                          <td style="width: 70%;" id="lb_representacion"></td>
                                        </tr>
                                      </table>
                                    </div>
                                  </div>
                                  <div class="col-lg-6 seguimiento">
                                    <div class="table-responsive">
                                      <table class="table" style="width: 100%;">
                                        <tr>
                                          <td style="width: 100%;text-align: center;font-weight: bold;border-top: 2px solid black;background-color: #E4E4E4" colspan="2">
                                            DATOS DEL DOCUMENTO
                                          </td>
                                        </tr>
                                        <tr>
                                          <td style="width: 30%;font-weight: bold;background-color: #E4E4E4">TIPO DOCUMENTO</td>
                                          <td style="width: 70%;" id="lb_tipodocumento"></td>
                                        </tr>
                                        <tr>
                                          <td style="width: 30%;font-weight: bold;background-color: #E4E4E4">NRO DOCUMENTO</td>
                                          <td style="width: 70%;">
                                            <label id="lb_nrodocumento"></label>
                                            <label hidden id="lb_iddocumento"></label>
                                          </td>
                                        </tr>
                                        <tr>
                                          <td style="width: 30%;font-weight: bold;background-color: #E4E4E4">ASUNTO</td>
                                          <td style="width: 70%;" rowspan="3" id="lb_asunto"></td>
                                        </tr>
                                        <tr>
                                          <td style="border: 0px solid black;">&nbsp;</td>
                                        </tr>
                                        <tr>
                                          <td style="border: 0px solid black;">&nbsp;</td>
                                        </tr>
                                      </table>
                                    </div>
                                  </div>
                                </div>
                              </form>
                            </div>
                            <div class="card  seguimiento">
                              <div class="card-header">
                                <h3 class="card-title"><b>Seguimiento Tr&aacute;mite</b></h3>
                              </div>
                              <div class="card-body">
                                <form onsubmit="return false" autocomplete="false">
                                  <div class="row">
                                    <div class="col-12">
                                      <div class="timeline">
                                        <div id="div_historial2"></div>
                                        <div id="div_historial"></div>
                                      </div>
                                    </div>
                                  </div>
                                </form>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <!-- /.col -->
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="modal fade bs-example-modal-lg" id="modal_ver_seguimiento">
      <div class="modal-dialog modal-lg modal-dialog-centered maximo" style="max-width: 1000px">
        <div class="modal-content">
          <div class="modal-header" style="background: linear-gradient(to right, #1572e8, #1269db); color: white; display: flex; align-items: center; justify-content: space-between;">
            <img src="https://www.gadcolta.gob.ec/gadcolta/images/2024/INICIO/logo.png" alt="Logo" class="brand-image" style="height: 30px; width: auto;">
            <div style="text-align: center; flex-grow: 1;">
              <h5 class="modal-title" id="exampleModalLabel">
                <b>Seguimiento del Tr&aacute;mite</b>
              </h5>
              <label style="color: white;" id="txt_nroseguimiento"></label>
            </div>
            <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="color: white;">
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div class="modal-body">
            <form class="form-horizontal" onsubmit="return false" autocomplete="false">
              <div class="box-body">
                <div style="overflow:auto;height:450px;">
                  <div class="row" style="margin-right: 0px;">
                    <div class="col-lg-6">
                      <div class="">
                        <table class="table" style="width: 100%;">
                          <tr>
                            <td class="td_estilo" style="width: 100%;text-align: center;font-weight: bold;border-top: 2px ;background-color: #E4E4E4" colspan="2">
                              DATOS DEL REMITENTE
                            </td>
                          </tr>
                          <tr>
                            <td class="td_estilo" style="width: 30%;font-weight: bold;background-color: #E4E4E4">CÉDULA</td>
                            <td class="td_estilo" style="width: 70%;"><label id="lb_dni_modal"></label></td>
                          </tr>
                          <tr>
                            <td class="td_estilo" style="width: 30%;font-weight: bold;background-color: #E4E4E4">NOMBRES - APELLIDOS</td>
                            <td class="td_estilo" style="width: 70%;" id="lb_datos_modal"></td>
                          </tr>
                          <tr>
                            <td class="td_estilo" style="width: 30%;font-weight: bold;background-color: #E4E4E4">DIRECCI&Oacute;N</td>
                            <td class="td_estilo" style="width: 70%;" id="lb_direccion_modal"></td>
                          </tr>
                          <tr>
                            <td class="td_estilo" style="width: 30%;font-weight: bold;background-color: #E4E4E4">E-MAIL</td>
                            <td class="td_estilo" style="width: 70%;" id="lb_email_modal"></td>
                          </tr>
                          <tr>
                            <td class="td_estilo" style="width: 30%;font-weight: bold;background-color: #E4E4E4">REPRESENTACI&Oacute;N</td>
                            <td class="td_estilo" style="width: 70%;" id="lb_representacion_modal"></td>
                          </tr>
                        </table>
                      </div>
                    </div>
                    <div class="col-lg-6">
                      <div class="table-responsive">
                        <table class="table" style="width: 100%;">
                          <tr>
                            <td class="td_estilo" style="width: 100%;text-align: center;font-weight: bold;border-top: 2px ;background-color: #E4E4E4" colspan="2">
                              DATOS DEL DOCUMENTO
                            </td>
                          </tr>
                          <tr>
                            <td class="td_estilo" style="width: 30%;font-weight: bold;background-color: #E4E4E4">TIPO DOCUMENTO</td>
                            <td class="td_estilo" style="width: 70%;" id="lb_tipodocumento_modal"></td>
                          </tr>
                          <tr>
                            <td class="td_estilo" style="width: 30%;font-weight: bold;background-color: #E4E4E4">NRO DOCUMENTO</td>
                            <td class="td_estilo" style="width: 70%;">
                              <label id="lb_nrodocumento_modal"></label>
                              <label hidden id="lb_iddocumento_modal"></label>
                            </td>
                          </tr>
                          <tr>
                            <td class="td_estilo" style="width: 30%;font-weight: bold;background-color: #E4E4E4">ASUNTO</td>
                            <td class="td_estilo" style="width: 70%;" rowspan="3" id="lb_asunto_modal"></td>
                          </tr>
                          <tr>
                            <td class="td_estilo" style="border: 0px solid black;">&nbsp;</td>
                          </tr>
                          <tr>
                            <td class="td_estilo" style="border: 0px solid black;">&nbsp;</td>
                          </tr>
                        </table>
                      </div>
                    </div>
                  </div>
                  <div class="card ">
                    <div class="card-header">
                      <h3 class="card-title"><b>Seguimiento Tr&aacute;mite</b></h3>
                    </div>
                    <div class="card-body">
                      <form onsubmit="return false" autocomplete="false">
                        <div class="row">
                          <div class="col-12">
                            <div class="timeline">
                              <div id="div_historial2_modal"></div>
                              <div id="div_historial_modal"></div>
                            </div>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <div class="form-group">
              <button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>

            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- /.content-wrapper -->

    <!-- Control Sidebar -->

    <!-- /.control-sidebar -->

    <!-- Main Footer -->

  </div>
  <!-- ./wrapper -->

  <!-- REQUIRED SCRIPTS -->

  <!-- jQuery -->
  <script src="Vista/_Plantilla/plugins/jquery/jquery.min.js"></script>

  <!-- Datatables -->
  <script src="Vista/plantilla/assets/js/plugin/datatables/datatables.min.js"></script>

  <!-- Bootstrap 4 -->
  <script src="Vista/_Plantilla/plugins/bootstrap/js/bootstrap.bundle.min.js"></script>
  <script src="Vista/_Plantilla/plugins/bs-custom-file-input/bs-custom-file-input.min.js"></script>

  <script src="Vista/_Plantilla/dist/js/adminlte.min.js"></script>

  <script src="Vista/_Plantilla/plugins/select2/js/select2.full.min.js"></script>
  <script src="Vista/js/sweetalert2.js"></script>
  <script src="Vista/js/console_usuario.js?rev=<?php echo time(); ?>"></script>
  <script src="Vista/js/console_tramite.js?rev=<?php echo time(); ?>"></script>
</body>

</html>
<script type="text/javascript">
  $(document).ready(function() {
    bsCustomFileInput.init();
    //buscar_orden_externo();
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
  traer_logo();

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
    letras = " áéíóúabcdefghijklmnñopqrstuvwxyz0123456456789:/.,\@-_";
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

  function validarCedula(event) {
    const input = event.target;
    const icon = document.getElementById('icon');
    const cedula = input.value;

    if (cedula.length === 10 && validarCedulaEcuatoriana(cedula)) {
      input.classList.remove('invalid');
      input.classList.add('valid');
      icon.classList.remove('invalid');
      icon.classList.add('valid');
      icon.src = '../programa/Vista/img/icons8-correcto.svg';
    } else {
      input.classList.remove('valid');
      input.classList.add('invalid');
      icon.classList.remove('valid');
      icon.classList.add('invalid');
      icon.src = '../programa/Vista/img/icons8-incorrecto.svg';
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


  function soloNroDocumento() {
    const input = document.getElementById('txtnrodocumento');
    const validChars = "abcdefghijklmnñopqrstuvwxyz0123456456789@-_";
    const value = input.value.toLowerCase();

    // Filtrar caracteres no permitidos
    let filteredValue = '';
    for (let i = 0; i < value.length; i++) {
      if (validChars.indexOf(value[i]) !== -1) {
        filteredValue += value[i];
      }
    }

    // Actualizar el valor del campo de entrada
    input.value = filteredValue;
  }

  function mantenimiento() {
    Swal.fire("Mensaje de Aviso", "Opci&oacute;n en mantenimiento", "info");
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
  $("#combo_buscar").change(function() {
    var buscar = $("#combo_buscar").val();
    if (buscar == 'seguimiento') {
      var x = document.getElementsByClassName("seguimiento");
      var i;
      for (i = 0; i < x.length; i++) {
        x[i].style.display = 'block';
      }
      var x = document.getElementsByClassName("dni");
      var i;
      for (i = 0; i < x.length; i++) {
        x[i].style.display = 'none';
      }
    } else {
      var x = document.getElementsByClassName("dni");
      var i;
      for (i = 0; i < x.length; i++) {
        x[i].style.display = 'block';
      }
      var x = document.getElementsByClassName("seguimiento");
      var i;
      for (i = 0; i < x.length; i++) {
        x[i].style.display = 'none';
      }
    }
  });
  var buscar = $("#combo_buscar").val();
  if (buscar == 'seguimiento') {
    var x = document.getElementsByClassName("seguimiento");
    var i;
    for (i = 0; i < x.length; i++) {
      x[i].style.display = 'block';
    }
    var x = document.getElementsByClassName("dni");
    var i;
    for (i = 0; i < x.length; i++) {
      x[i].style.display = 'none';
    }
  } else {
    var x = document.getElementsByClassName("dni");
    var i;
    for (i = 0; i < x.length; i++) {
      x[i].style.display = 'block';
    }
    var x = document.getElementsByClassName("seguimiento");
    var i;
    for (i = 0; i < x.length; i++) {
      x[i].style.display = 'none';
    }
  }
</script>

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