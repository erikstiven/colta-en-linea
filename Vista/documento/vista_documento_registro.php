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
<link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
<section class="content-header">
  <div class="container-fluid">
    <div class="row mb-2">
      <div class="col-sm-6">
        <h1 class="m-0 text-dark">Mantenimiento Tr&aacute;mite Interno</h1>
      </div>
      <div class="col-sm-6">
        <ol class="breadcrumb float-sm-right">
          <li class="breadcrumb-item"><a href="index.php"><i class="fa fa-home"></i> Inicio</a></li>
          <li class="breadcrumb-item"><a> Tr&aacute;mite</a></li>
          <li class="breadcrumb-item active"> Create</li>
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
            <h3 class="card-title">Registro Tr&aacute;mite Interno</h3>
          </div>
          <div class="card-body" style="background-color: #ececed;">
            <input type="text" id="txt_verificar" hidden value="<?php echo $_SESSION['tipo_usuario_sistematramite'] ?>">
            <form autocomplete="false">
              <div class="row">
                <div class="w-full md:w-1/2 px-4">
                  <div class="card ">
                    <div class="bg-gradient-to-r from-red-500 to-red-700 text-white p-4 flex justify-between items-center rounded-t-lg">
                      <h3 class="text-lg font-bold text-white">Datos del Remitente</h3>
                      <div class="card-tools bg-gradient-to-r from-red-500 to-red-700">
                        <button type="button" class="btn btn-tool border border-white rounded" data-card-widget="collapse">
                          <i class="fas fa-minus"></i>
                        </button>
                      </div>
                    </div>
                    <div class="card-body">
                      <div class="">
                        <div class="row">
                          <div class="col-lg-6 form-group">
                            <label>Nº Cédula <span style="color: red;">(*)</span>:</label>
                            <input class="form-control border border-blue-500" type="text" disabled placeholder="Ingresar Cédula" maxlength="10" id="txtdni" name="txtdni" onkeypress="return soloNumeros(event)" onkeyup="if(event.keyCode == 13) Buscar_reniec_interno()">
                          </div>
                          <div class="col-lg-6 form-group">
                            <label>Nombre <span style="color: red;">(*)</span>:</label>
                            <input class="form-control border-1 border-blue-500" disabled type="text" placeholder="Ingresar nombre" maxlength="150" id="txtnombre" name="txtnombre" onkeypress="return soloLetras(event)">
                          </div>
                          <div class="col-lg-6 form-group">
                            <label>Apellido Paterno <span style="color: red;">(*)</span>:</label>
                            <input class="form-control border-1 border-blue-500" disabled type="text" placeholder="Ingresar apellido paterno" maxlength="70" id="txtapepat" name="txtapepat" onkeypress="return soloLetras(event)">
                          </div>
                          <div class="col-lg-6 form-group">
                            <label>Apellido Materno <span style="color: red;">(*)</span>:</label>
                            <input class="form-control border-1 border-blue-500" disabled type="text" placeholder="Ingresar apellido materno" maxlength="70" id="txtapemat" name="txtapemat" onkeypress="return soloLetras(event)">
                          </div>

                          <div class="col-lg-6 form-group">
                            <label>Celular:</label>
                            <input class="form-control border-1 border-blue-500" onkeypress="return soloNumeros(event)" type="text" placeholder="Ingresar nro de celular" maxlength="10" id="txtcelular" name="txtcelular">
                          </div>
                          <div class="col-lg-6 form-group">
                            <label>Email <span style="color: red;">(*)</span>:</label>
                            <input class="form-control border-1 border-blue-500" onkeypress="return soloNumerosyletras(event)" type="text" placeholder="Ingresar email" maxlength="250" id="txtemail" name="txtemail">
                          </div>
                          <div class="col-lg-12 form-group">
                            <label>Direcci&oacute;n <span style="color: red;">(*)</span>:</label>
                            <input class="form-control border-1 border-blue-500" onkeypress="return soloNumerosyletras(event)" type="text" placeholder="Ingresar direcci&oacute;n" id="txt_direccion" name="txt_direccion" maxlength="255">
                          </div>
                          <div class="col-md-12">
                            <div class="col-12 row">
                              <label>En representacion de <span style="color: red;">(*)</span>:</label>
                            </div>
                            <div class=" row">
                              <input type="text" hidden id="txt_representacion" name="txt_representacion">
                              <div class="col-6 form-group clearfix">
                                <div class="icheck-danger d-inline">
                                  <input type="radio" id="rad_representacion1" value="A Nombre Propio" name="r1" checked>
                                  <label for="rad_representacion1" style="font-size: 15px !important;font-weight: normal;"> A Nombre Propio </label>
                                </div>
                              </div><br>
                              <!-- <div class="col-4 form-group clearfix">
                                <div class="icheck-primary d-inline">
                                  <input type="radio" id="rad_representacion2" value="A otra Persona Natural" name="r1">
                                  <label for="rad_representacion2" style="font-size: 15px !important;font-weight: normal;">A otra Persona Natural</label>
                                </div>
                              </div> -->
                              <div class="col-6 form-group clearfix">
                                <div class="icheck-success d-inline">
                                  <input type="radio" id="rad_representacion3" value="Persona Jurídica" name="r1">
                                  <label for="rad_representacion3" style="font-size: 15px !important;font-weight: normal;">Persona Jur&iacute;dica</label>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div id="div_juridico" class="col-12" style="display: none;">
                            <div class="row">
                              <div class="col-md-4 form-group">
                                <label>RUC <span style="color: red;">(*)</span>:</label>
                                <input type="text" id="txt_ruc" name="txt_ruc" maxlength="12" onkeypress="return soloNumeros(event)" placeholder="Ingresar ruc" class="form-control">
                              </div>
                              <div class="col-md-8 form-group">
                                <label>Empresa <span style="color: red;">(*)</span>:</label>
                                <input type="text" id="txt_empresa" onkeypress="return soloNumerosyletras(event)" name="txt_empresa" placeholder="Ingresar datos de la empresa" class="form-control">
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
                <div class="w-full md:w-1/2 px-4">
                  <div class="card ">
                    <div class="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-4 flex justify-between items-center rounded-t-lg">
                      <h3 class="text-lg font-bold text-white"><b>Datos del Documento</b></h3>
                      <div class="card-tools bg-gradient-to-r from-blue-500 to-blue-700">
                        <button type="button" class="btn btn-tool border border-white rounded" data-card-widget="collapse"><i class="fas fa-minus"></i></button>
                      </div>
                    </div>
                    <div class="card-body">
                      <div class="row">
                        <div class="col-md-12 form-group">
                          <label>Procedencia del Documento <span style="color: red;">(*)</span>:</label>
                          <select class="select2-danger select2 border-2 border-blue-500" name="cmb_procedenciadocumento" data-dropdown-css-class="select2-danger" id="cmb_procedenciadocumento" style="width: 100%;">
                          </select>
                        </div>
                        <div class="col-6 form-group div_datos_derivar">
                          <label>Dirección Destino <span style="color: red;">(*)</span>:</label>
                          <select class="select2-purple select2" name="cmd_direccion_destino" data-dropdown-css-class="select2-purple" id="cmd_direccion_destino" style="width: 100%;">
                          </select>
                          <input type="hidden" id="txt_direccion_cod_destino" name="txt_direccion_cod_destino" readonly>
                        </div>
                        <div class="col-md-6 form-group">
                          <label>Unidad de Destino <span style="color: red;">(*)</span>:</label>
                          <select class="select2-danger select2" name="cmb_area_destino" data-dropdown-css-class="select2-danger" id="cmb_area_destino" style="width: 100%;">
                          </select>
                          <input id="txt_area_cod_destino" name="txt_area_cod_destino" hidden>

                        </div>
                        <div class="col-6 form-group div_datos_derivar">
                          <input type="text" value="<?php echo $_SESSION['id_usuario_sistematramite']; ?>" id="txtidusuario_principal_usuario" hidden>
                          <label>Cargo Destino <span style="color: red;">(*)</span>:</label>
                          <input id="txt_cargo_cod_destino" name="txt_cargo_cod_destino" hidden>
                          <select class="select2-purple select2" name="cmb_cargo_destino" data-dropdown-css-class="select2-purple" id="cmb_cargo_destino" style="width: 100%;">
                          </select>

                        </div>
                        <div class="col-md-12 form-group" hidden>
                          <label>Remitir copia a:</label>
                          <select class="select2-danger select2" multiple="multiple" data-placeholder="Remitir copia a" name="cmb_area_copia" data-dropdown-css-class="select2-danger" id="cmb_area_copia" style="width: 100%;">
                          </select>
                        </div>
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
                        <div class="col-md-12 form-group" hidden>
                          <label>Nº Documento <span style="color: red;">(*)</span>:</label>
                          <input type="text" class="form-control border-1 border-blue-500" onkeypress="return soloNroDocumento(event)" id="txt_nrodocumentos" name="txt_nrodocumentos" placeholder="Ingrese nro del documento">
                        </div>

                        <div class="col-md-12 form-group">
                          <label>Asunto del Tr&aacute;mite <span style="color: red;">(*)</span>:</label>
                          <textarea class="form-control border-1 border-blue-500" rows="2" name="txt_asunto" onkeypress="return soloNumerosyletras(event)" id="txt_asunto" class="form-control" style='resize: none' maxlength="255" placeholder="Asunto del documento"></textarea>
                        </div>
                        <div class="col-md-12 form-group">
                          <label>Observacion:</label>
                          <textarea class="form-control border-1 border-blue-500" rows="2" name="txt_observacion" id="txt_observacion" onkeypress="return soloNumerosyletras(event)" class="form-control" style='resize: none' maxlength="255" placeholder="Observaciones"></textarea>
                        </div>
                        <div class="col-md-10 form-group" hidden>
                          <label for="txt_archivo">Adjuntar documento (pdf,docx,zip,jpg,png,rar,xlsx)<br>(Adjuntar en un solo archivo todos los requisitos):</label>
                          <div class="input-group">
                            <div class="custom-file">
                              <input type="file" accept=".pdf,.PDF,.docx,.zip,.jpg,.png,.jpeg,.rar,.xls,.xlsx" class="custom-file-input form-control pdf" id="txt_archivo" name="txt_archivo">
                              <label class="custom-file-label" id="lb_archivo" for="txt_archivo">Seleccionar Archivo</label>
                            </div>
                          </div>
                        </div>
                        <div class="col-md-12 form-group" hidden>
                          <label>Nº Folios:</label>
                          <input type="text" class="form-control border-1 border-blue-500" onkeypress="return soloNumeros(event)" id="txt_folios" name="txt_folios" maxlength="3" placeholder="Ingrese nro de hojas">
                        </div>
                        <div class="col-md-12">
                          <div id="actions" class="row">
                            <div class="col-lg-12">
                              <div class="btn-group w-100">
                                <span class="btn btn-success col fileinput-button">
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
                                    <span>Delete</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="col-md-12">
                          <div class="form-group clearfix">
                            <div class="icheck-warning d-inline">
                              <input type="checkbox" class="check_opcion" onclick="opcion_verificar()" id="checkaceptar">
                              <label for="checkaceptar" style="text-align: justify;">
                                Declaro bajo penalidad de perjurio, que toda la <br> información proporcionada es correcta y verídica.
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
                          <a style="cursor:pointer;color: white !important" type="button" id="btn_subir" onclick="registrar_tramite_interno();" class="btn btn-block btn-success"><b>&nbsp;Enviar Tr&aacute;mite</a>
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
</section>
<div id="div_progress">
  <div class="modal fade bs-example-modal-lg" id="modal_procesar_datos">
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
<script src="js/console_tramite.js?rev=<?php echo time(); ?>"></script>

<script src="_Plantilla/plugins/bs-custom-file-input/bs-custom-file-input.min.js"></script>

<script type="text/javascript">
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
  traer_idunico_interno();
  $('.pdf').on('change', function() {
    var ext = $(this).val().split('.').pop();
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

  $("#cmb_tipodocumento").change(function() {
    traer_requisitos_interno();
  });
  var cbm_representacion = "";
  var porrepresentacion = document.getElementsByName("r1");
  for (var i = 0; i < porrepresentacion.length; i++) {
    if (porrepresentacion[i].checked)
      cbm_representacion = porrepresentacion[i].value;
    //alert(cbm_representacion);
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
  traer_datosremitente();
  combo_tipodocumento_interno();
  combo_area_interno();
  opcion_verificar();

  // combo_area_destino_interno();
  combo_direccion_destino_interno()
  combo_areas_copias();

  function opcion_verificar() {
    if (document.getElementById('checkaceptar').checked == false) {
      $("#btn_subir").addClass("disabled");
    } else {
      $("#btn_subir").removeClass("disabled");
    }
  }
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
        //console.log(arrayFiles);
      });
    },
    //addRemoveLinks: true,
    //aceptedFile:"image/jpg",
    //maxFilesize:2,
    //maxFiles:2,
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