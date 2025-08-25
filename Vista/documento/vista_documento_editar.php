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
<link rel="stylesheet" href="_Plantilla/plugins/dropzone/min/dropzone.min.css">
<script src="_Plantilla/plugins/dropzone/min/dropzone.min.js?rev=<?php echo time(); ?>"></script>
<link rel="stylesheet" href="_Plantilla/plugins/icheck-bootstrap/icheck-bootstrap.min.css">
<section class="content-header">
  <div class="container-fluid">
    <div class="row mb-2">
      <div class="col-sm-6">
        <h1 class="m-0 text-dark">Tr&aacute;mite <label style="color:#9B0000" id="lb_idseguimiento_editar"></label></h1>
      </div>
      <div class="col-sm-6">
        <ol class="breadcrumb float-sm-right">
          <li class="breadcrumb-item"><a href="index.php"><i class="fa fa-home"></i> Inicio</a></li>
          <li class="breadcrumb-item active"> Editar Tr&aacute;mite</li>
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
            <h3 class="card-title">Buscar Tr&aacute;mite <label style="color:#9B0000" id="lb_idseguimiento2_editar"></label> </h3>
            <button class="btn btn-danger btn-sm float-right" onclick="cargar_contenido('contenido_principal','documento/vista_documento_registro.php')"><i class="fas fa-plus"></i>&nbsp;Nuevo registro</button><label class="float-right">&nbsp;</label>
            <button class="btn btn-success btn-sm float-right" onclick="limpiar_campos_editar()"><i class="fas fa-pen-alt"></i>&nbsp;Nueva B&uacute;squeda</button>
          </div>
          <div class="card-body">
            <div class="row" id="div_buscar">
              <div class="col-md-3 form-group"></div>
              <div class="col-md-3 form-group">
                <label>Buscar Tr&aacute;mite:</label>
                <input type="text" class="form-control" placeholder="Ingresar nro seguimiento" onkeypress="return soloNumerosyletras(event)" id="txt_nroseguimiento" maxlength="15">
              </div>
              <div class="col-md-3 form-group">
                <label><br></label>
                <button style="width:100%" class="btn btn-success" id="btn_buscar" onclick="buscar_tramites_boton()"><i class="fa fa-search"></i> Buscar</button>
              </div>
              <div class="col-md-3 form-group"></div>
            </div>
            <div class="row" id="div_contenido" style="display:none;">
              <div class="card-header d-flex p-0">
                <ul class="nav nav-pills ml-auto p-2">
                  <li class="nav-item"><a class="nav-link active" href="#tab_info" data-toggle="tab">Editar Informaci&oacute;n</a></li>
                  <li class="nav-item"><a class="nav-link" href="#tab_archivo_principal" data-toggle="tab">Editar Archivo Principal</a></li>
                </ul>
              </div>
              <div class="card-body" style="padding: 0rem;">
                <div class="tab-content">
                  <div class="tab-pane active" id="tab_info">
                    <input type="text" id="txt_verificar" hidden value="<?php echo $_SESSION['tipo_usuario_sistematramite'] ?>">
                    <input type="text" id="txt_nroseguimiento_actual" hidden>
                    <form autocomplete="false">
                      <div class="row">
                        <div class="col-md-6">
                          <div class="card ">
                            <div class="card-header">
                              <h3 class="card-title"><b>Editar Datos del Remitente</b></h3>
                              <div class="card-tools">
                                <button type="button" class="btn btn-primary" data-card-widget="collapse"><i class="fas fa-minus"></i></button>
                              </div>
                            </div>
                            <div class="card-body">
                              <div class="">
                                <div class="row">
                                  <div class="col-lg-5 form-group">
                                    <label>Nº Cédula <span style="color: red;">(*)</span>:</label>
                                    <div class="input-group margin">
                                      <input class="form-control" type="text" placeholder="Ingresar Cédula" maxlength="10" id="txtdni_editar" name="txtdni_editar" onkeypress="return soloNumeros(event)" onkeyup="if(event.keyCode == 13)" readonly>
                                    </div>
                                  </div>
                                  <div class="col-lg-7 form-group">
                                    <label>Nombre <span style="color: red;">(*)</span>:</label>
                                    <input class="form-control" disabled type="text" placeholder="Ingresar nombre" maxlength="150" id="txtnombre_editar" name="txtnombre_editar" onkeypress="return soloLetras(event)">
                                  </div>
                                  <div class="col-lg-6 form-group">
                                    <label>Apellido Paterno <span style="color: red;">(*)</span>:</label>
                                    <input class="form-control" disabled type="text" placeholder="Ingresar apellido paterno" maxlength="70" id="txtapepat_editar" name="txtapepat_editar" onkeypress="return soloLetras(event)">
                                  </div>
                                  <div class="col-lg-6 form-group">
                                    <label>Apellido Materno <span style="color: red;">(*)</span>:</label>
                                    <input class="form-control" disabled type="text" placeholder="Ingresar apellido materno" maxlength="70" id="txtapemat_editar" name="txtapemat_editar" onkeypress="return soloLetras(event)">
                                  </div>
                                  <!-- <div class="col-lg-2 form-group" style="text-align: center;">
                                    <label style="color:white;">&nbsp;
                                    </label><br>
                                    <button class="btn btn-danger" type="button" onclick="limpiar_busqueda_editar()" title="Limpiar Busqueda"><i class="fa fa-trash-alt"></i></button>
                                  </div> -->
                                  <div class="col-lg-6 form-group">
                                    <label>Celular:</label>
                                    <input class="form-control" onkeypress="return soloNumeros(event)" type="text" placeholder="Ingresar nro de celular" maxlength="10" id="txtcelular_editar" name="txtcelular_editar">
                                  </div>
                                  <div class="col-lg-6 form-group">
                                    <label>Email <span style="color: red;">(*)</span>:</label>
                                    <input class="form-control" onkeypress="return soloNumerosyletras(event)" type="text" placeholder="Ingresar email" maxlength="250" id="txtemail_editar" name="txtemail_editar">
                                  </div>
                                  <div class="col-lg-12 form-group">
                                    <label>Direcci&oacute;n <span style="color: red;">(*)</span>:</label>
                                    <input class="form-control" onkeypress="return soloNumerosyletras(event)" type="text" placeholder="Ingresar direcci&oacute;n" id="txt_direccion_editar" name="txt_direccion_editar" maxlength="255">
                                  </div>
                                  <div class="col-md-12">
                                    <div class="col-12 row">
                                      <label>En representacion de <span style="color: red;">(*)</span>:</label>
                                    </div>
                                    <div class="col-12 row">
                                      <input type="text" hidden id="txt_representacion_editar" name="txt_representacion_editar">
                                      <div class="col-4 form-group clearfix">
                                        <div class="icheck-danger d-inline">
                                          <input type="radio" id="rad_representacion1_editar" value="A Nombre Propio" name="r1" checked>
                                          <label for="rad_representacion1_editar" style="font-size: 15px !important;font-weight: normal;"> A Nombre Propio </label>
                                        </div>
                                      </div>
                                      <div class="col-4 form-group clearfix" hidden>
                                        <div class="icheck-primary d-inline">
                                          <input type="radio" id="rad_representacion2_editar" value="A otra Persona Natural" name="r1">
                                          <label for="rad_representacion2_editar" style="font-size: 15px !important;font-weight: normal;">A otra Persona Natural</label>
                                        </div>
                                      </div>
                                      <div class="col-4 form-group clearfix">
                                        <div class="icheck-success d-inline">
                                          <input type="radio" id="rad_representacion3_editar" value="Persona Jurídica" name="r1">
                                          <label for="rad_representacion3_editar" style="font-size: 15px !important;font-weight: normal;">Persona Jur&iacute;dica</label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div id="div_juridico_editar" class="col-12" style="display: none;">
                                    <div class="row">
                                      <div class="col-md-4 form-group">
                                        <label>RUC <span style="color: red;">(*)</span>:</label>
                                        <input type="text" id="txt_ruc_editar" name="txt_ruc_editar" maxlength="12" onkeypress="return soloNumeros(event)" placeholder="Ingresar ruc" class="form-control">
                                      </div>
                                      <div class="col-md-8 form-group">
                                        <label>Empresa <span style="color: red;">(*)</span>:</label>
                                        <input type="text" id="txt_empresa_editar" onkeypress="return soloNumerosyletras(event)" name="txt_empresa_editar" placeholder="Ingresar datos de la empresa" class="form-control">
                                      </div>
                                    </div>
                                  </div>
                                  <div class="col-lg-12" style="text-align: left;font-weight: bold;color: #9B0000">
                                    Campos Obligatorios (*)
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-md-6">
                          <div class="card ">
                            <div class="card-header">
                              <h3 class="card-title"><b>Editar Datos del Documento</b></h3>
                              <div class="card-tools">
                                <button type="button" class="btn btn-primary" data-card-widget="collapse"><i class="fas fa-minus"></i></button>
                              </div>
                            </div>
                            <div class="card-body">
                              <div class="row">
                                <div class="col-md-12 form-group">
                                  <label>Procedencia del Documento <span style="color: red;">(*)</span>:</label>
                                  <select disabled class="select2-danger select2" name="cmb_procedenciadocumento_editar" data-dropdown-css-class="select2-danger" id="cmb_procedenciadocumento_editar" style="width: 100%;">
                                  </select>
                                </div>
                                <div class="col-md-12 form-group">
                                  <label>Unidad de Destino <span style="color: red;">(*)</span>:</label>
                                  <select disabled class="select2-danger select2" name="cmb_area_destino_editar" data-dropdown-css-class="select2-danger" id="cmb_area_destino_editar" style="width: 100%;">
                                  </select>
                                </div>
                                <div class="col-md-12 form-group">
                                  <label>Tipo Documento <span style="color: red;">(*)</span>:</label>
                                  <select class="select2-danger select2" name="cmb_tipodocumento_editar" data-dropdown-css-class="select2-danger" id="cmb_tipodocumento_editar" style="width: 100%;">
                                  </select>
                                </div>
                                <div class="col-md-12 form-group">
                                  <label>Nº Documento <span style="color: red;">(*)</span>:</label>
                                  <input type="text" class="form-control" onkeypress="return soloNroDocumento(event)" id="txt_nrodocumentos_editar" name="txt_nrodocumentos_editar" placeholder="Ingrese nro del documento" readonly>
                                </div>

                                <div class="col-md-12 form-group">
                                  <label>Asunto del Tr&aacute;mite <span style="color: red;">(*)</span>:</label>
                                  <textarea rows="2" name="txt_asunto_editar" onkeypress="return soloLetras(event)" id="txt_asunto_editar" class="form-control" style='resize: none' maxlength="255" placeholder="Asunto del documento"></textarea>
                                </div>
                                <div class="col-md-12 form-group">
                                  <label>Nº Folios:</label>
                                  <input type="text" class="form-control" onkeypress="return soloNumeros(event)" id="txt_folios_editar" name="txt_folios_editar" maxlength="3" placeholder="Ingrese nro de hojas" readonly>
                                </div>
                                <div class="col-lg-12 form-group" style="text-align:left;font-weight:bold;color: #9B0000">
                                  Campos Obligatorios (*)
                                </div>
                                <div class="col-md-12 fom-group">
                                  <a style="cursor:pointer;color: white !important" id="btn_subir" onclick="Editar_datos_tramite();" class="btn btn-block btn-success"><b>&nbsp;Editar datos del Tr&aacute;mite</b></a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                  <div class="tab-pane" id="tab_archivo_principal">
                    <div class="row">
                      <div class="col-md-12"><br></div>
                      <div class="col-md-10 form-group">
                        <label for="txt_archivo">Adjuntar documento (pdf):</label>
                        <div class="input-group">
                          <div class="custom-file">
                            <input type="file" accept=".pdf,.PDF" class="custom-file-input form-control pdf" id="txt_archivo" name="txt_archivo">
                            <label class="custom-file-label" id="lb_archivo" for="txt_archivo">Seleccionar Archivo</label>
                          </div>
                        </div>
                      </div>
                      <div class="col-md-2 form-group">
                        <input type="text" id="txtformato" hidden>
                        <label>&nbsp;</label>
                        <br>
                        <button style="width:100%" id="btn_registrar" onclick="registrar_archivo()" class="btn btn-success"><i class="fa fa-plus"></i> Registrar</button>
                      </div>
                      <div class="col-12 form-group">
                        <br>
                        <div class="table-responsive">
                          <table id="tabla_archivos_anexados_2" style="table-layout:fixed;width: 100%" class="table tabel-display table-nowrap">
                            <thead>
                              <tr>
                                <th style="text-align: center;width: 60px;word-wrap: break-word;">#</th>
                                <th style="text-align: center;width: 100px;word-wrap: break-word;">Archivo Anexado</th>
                                <th style="text-align: center;width: 100px;word-wrap: break-word;"></th>
                              </tr>
                            </thead>
                            <tbody>
                            </tbody>
                            <tfoot>
                              <tr>
                                <th style="text-align: center;width: 60px;word-wrap: break-word;">#</th>
                                <th style="text-align: center;width: 100px;word-wrap: break-word;">Archivo Anexado</th>
                                <th style="text-align: center;width: 100px;word-wrap: break-word;"></th>
                              </tr>

                            </tfoot>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<script src="js/console_tramite.js?rev=<?php echo time(); ?>"></script>

<script src="_Plantilla/plugins/bs-custom-file-input/bs-custom-file-input.min.js"></script>
<script type="text/javascript">
  $("#txt_nroseguimiento").focus();
  $(".select2").select2();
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
  traer_idunico_interno();
  $("#cmb_tipodocumento").change(function() {
    //traer_requisitos_interno();
  });
  var cbm_representacion = "";
  var porrepresentacion = document.getElementsByName("r1");
  for (var i = 0; i < porrepresentacion.length; i++) {
    if (porrepresentacion[i].checked)
      cbm_representacion = porrepresentacion[i].value;
    //alert(cbm_representacion);
  }
  $("#txt_representacion_editar").val(cbm_representacion);

  if (cbm_representacion === "A Nombre Propio") {
    document.getElementById('div_juridico_editar').style.display = 'none';
  }
  if (cbm_representacion === "A otra Persona Natural") {
    document.getElementById('div_juridico_editar').style.display = 'none';
  }
  if (cbm_representacion === "Persona Jurídica") {
    document.getElementById('div_juridico_editar').style.display = 'block';
  }
  $('#rad_representacion1_editar').on('click', function() {
    document.getElementById('div_juridico_editar').style.display = 'none';
    $("#txt_representacion_editar").val("A Nombre Propio");
  });
  $('#rad_representacion2_editar').on('click', function() {
    document.getElementById('div_juridico_editar').style.display = 'none';
    $("#txt_representacion_editar").val("A otra Persona Natural");
  });
  $('#rad_representacion3_editar').on('click', function() {
    document.getElementById('div_juridico_editar').style.display = 'block';
    $("#txt_representacion_editar").val("Persona Jurídica");
  });
  //combo_tipodocumento_interno();
  //combo_area_interno();
  //combo_area_destino_interno();
</script>
<style type="text/css">
  select[readonly].select2-hidden-accessible+.select2-container {
    pointer-events: none;
    touch-action: none;

    .select2-selection {
      background: #eee;
      box-shadow: none;
    }

    .select2-selection__arrow,
    select[readonly].select2-hidden-accessible+.select2-container .select2-selection__clear {
      display: none;
    }
  }
</style>
<script type="text/javascript">
  $('body').css('padding-right', '0');
  $(document.body).on('hide.bs.modal,hidden.bs.modal', function() {
    $('body').css('padding-right', '0');
  });
</script>
<script type="text/javascript">
  $(document).on('hidden.bs.modal', function(event) {
    $('body').css('padding-right', '0');
    if ($('.modal:visible').length) {
      $('body').addClass('modal-open');

    }
  });
</script>
<script type="text/javascript">
  $(document).ready(function() {
    bsCustomFileInput.init();
    //buscar_orden_externo();
  });
  $('.pdf').on('change', function() {
    var ext = $(this).val().split('.').pop();
    if ($(this).val() != '') {
      if (ext == "PDF" || ext == "pdf") {
        if ($(this)[0].files[0].size > 104857600) { //---- 100 MB 
          //if($(this)[0].files[0].size > 31457280){ //---- 30 MB 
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
</script>
<div class="modal fade bs-example-modal-lg" id="modal_archivo_ver">
  <div class="modal-dialog modal-lg modal-dialog-centered">
    <div class="modal-content form-horizontal">
      <div class="modal-header">

        <h4 class="modal-title"><label>Archivo:&nbsp; </label><label id="lb_codigoventa"></label></h4>
        <button class="close" type="button" data-dismiss="modal" aria-label="Close">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div class="box-body">
        <div class="col-lg-12">
          <div id="div_pdf"></div>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>

      </div>
    </div>
  </div>
</div>