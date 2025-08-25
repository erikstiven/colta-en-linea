<?php
session_start();
if (isset($_SESSION['id_usuario_sistematramite'])) {
  header('Location: Vista/index.php');
}
?>
<!DOCTYPE html>
<html>

<head>
  <meta charset="euc-jp">

  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Inicio de sesion </title>
  <link rel="icon" href="Vista/plantilla/assets/img/icon.ico" type="image/x-icon" />
  <!-- Tell the browser to be responsive to screen width -->
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <!-- Font Awesome -->
  <link rel="stylesheet" href="Vista/_Plantilla/plugins/fontawesome-free/css/all.min.css">
  <!-- Ionicons -->
  <link rel="stylesheet" href="https://code.ionicframework.com/ionicons/2.0.1/css/ionicons.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

  <!-- icheck bootstrap -->
  <link rel="stylesheet" href="Vista/_Plantilla/plugins/icheck-bootstrap/icheck-bootstrap.min.css">
  <!-- Theme style -->
  <link rel="stylesheet" href="Vista/_Plantilla/dist/css/adminlte.min.css">
  <!-- Google Font: Source Sans Pro -->
  <link href="https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,400i,700" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">
  <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css">
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
  <link rel="icon" type="image/x-icon" href="/assets/logo-vt.svg" />

  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <!-- SweetAlert2 CSS -->

  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.0/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-gH2yIJqKdNHPEq0n4Mqa/HGKIhSkIHeL5AyhkYV8i59U5AR6csBvApHHNl/vI1Bx" crossorigin="anonymous" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/sweetalert2@10">

  <link rel="stylesheet" href="Vista/plantilla/assets/css/bootstrap.min.css">
  <link rel="stylesheet" href="Vista/plantilla/assets/css/atlantis.min.css">

  <style>
    .error {
      border: 1px solid red !important;
    }

    .success {
      border: 1px solid green !important;
    }
  </style>
  <style type="text/css">
    .btn-primary {
      background: #007bff linear-gradient(180deg, #268fff, #007bff) repeat-x !important;
    }
  </style>
  <style>
    body {
      background-image: url('https://gadcolta.gob.ec/gadcolta/images/2024/INICIO/Medios/430992035_302919866139560_2665487269006229876_n.jpg');
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      margin: 0;
      padding: 0;
    }

    .nav-border {
      border-bottom: 1px solid rgba(0, 0, 0, 0.1);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .container {
      padding-top: 160px;
      max-width: 900px;
      margin: 0 auto;
    }

    /* Estilo de la pantalla difuminada */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      display: none;
      justify-content: center;
      align-items: center;
      backdrop-filter: blur(5px);
      -webkit-backdrop-filter: blur(5px);

      /* Para compatibilidad con navegadores WebKit */
    }

    nav {
      position: fixed;
      top: 0;
      width: 100%;
      z-index: 1000;
    }

    .btn-primary {
      background: #007bff linear-gradient(180deg, #268fff, #007bff) repeat-x !important;
    }

    .modal-backdrop-blur {
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }

    /* Otros estilos... */
  </style>
</head>

<body class="bg-info d-flex justify-content-center align-items-center vh-100">
  <nav class="bg-white shadow-lg border-b-2 border-gray-200"> <!-- Agregado el borde sombreado  -->
    <div class="container mx-auto flex justify-between items-center px-4 py-2">
      <a href="#" class="flex items-center">
        <!-- Mueve el enlace del logo aquí  -->
        <img src="https://gadcolta.gob.ec/gadcolta/LOGO_GAD_HORIZONTAL.png" alt="Logo GAD COLTA" class="h-8">
      </a>
      <div class="text-right">
        <!-- Alinea el texto a la derecha -->
        <ul class="flex space-x-4">
          <li class="nav-item">
            <a class="text-black hover:text-rgb(0, 70, 186)" href="tramite_nuevo.php">Trámite Nuevo</a>
          </li>
          <li class="nav-item">
            <a class="text-black hover:text-rgb(0, 70, 186)" href="seguimiento.php">Rastrear Trámite</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
  <div class="bg-white p-5 rounded-5 text-secondary shadow" style="width: 25rem">
    <form class="form-horizontal" onsubmit="return false" autocomplete="false"></form>
    <div class="d-flex justify-content-center">
      <span class=" fa-6x fa-sharp fa-regular fa-circle-user" style=" height: 7rem"></span>
    </div>
    <div class="text-center fs-1 fw-bold">Iniciar Sesión</div>
    <div class="input-group mt-4">
      <div class="input-group-text">
        <span class="fas fa-envelope" style="height: 1rem"></span>
      </div>
      <input type="email" class="form-control bg-light" id="txt_usuario" onkeypress="return soloNroDocumento(event)" placeholder="Correo">
    </div>
    <div class="input-group mt-1">
      <div class="input-group-text">
        <span class="fa fa-lock" style="height: 1rem"></span>
      </div>
      <input type="password" class="form-control bg-light" id="txt_pass" onkeyup="if(event.keyCode == 13) VerificarUsuario()" onkeypress="return soloNroDocumento(event)" placeholder="Contraseña">
      <div class="input-group-text bg-light" onclick="togglePasswordVisibility()">
        <i class="fas fa-eye" id="toggleIcon"></i>
      </div>
    </div>
    <div class="d-flex justify-content-around mt-1">
      <div class="d-flex align-items-center gap-1">
        <input class="form-check-input" type="checkbox" id="remember" />
        <div class="pt-1" style="font-size: 0.9rem">Recordarme</div>
      </div>
      <div class="pt-1">
        <a onclick="abrirModalRecuperar()" class="text-decoration-none text-info fw-semibold fst-italic" style="font-size: 0.9rem">Recuperar contraseña?</a>
      </div>
    </div>

    <div>
      <button onclick="VerificarUsuario()" class="btn btn-info text-white w-100 mt-4 fw-semibold shadow-sm" style="background-color: #1572e8;">Ingresar</button>

    </div>

    </form>
  </div>
  <div id="modalOverlay" class="modal-overlay"></div>

  <!-- RECUPERAR CONTRASEÑA -->

  <div class="modal fade" id="modal_recuperar_contraseña">
    <div class="modal-dialog" role="document">
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title" style="color: black;"><b>Recuperar contraseña</b></h3>
          <button type="button" class="close" data-dismiss="modal" aria-label="Close">
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div class="modal-body">
          <form class="form-horizontal" onsubmit="return false" autocomplete="false">
            <div class="col-12 row">
              <div class="col-md-12 form-group">
                <label>Correo Electrónico <span style="color: red;">(*)</span>:</label>
                <input class="form-control" onkeypress="return soloNumerosyletras(event)" type="email" placeholder="Ingresar su email" maxlength="250" id="txtemail_recu" name="txtemail_recu">
              </div>
              <div class="col-md-12 form-group">
                <label>Usuario <span style="color: red;">(*)</span>:</label>
                <input class="form-control" onkeypress="return soloNumerosyletras(event)" type="text" placeholder="Usuario" maxlength="250" id="txtusuario_recu" name="txtusuario_recu">
              </div>
              <div class="col-md-12 form-group">
                <label>Cédula <span style="color: red;">(*)</span>:</label>
                <input class="form-control" onkeypress="return soloNumeros(event)" type="text" placeholder="Cédula de Identidad" maxlength="10" id="txtcedula_recu" name="txtcedula_recu">
              </div>
              <div class="col-lg-12 form-group" style="text-align: left;font-weight: bold;color: #9B0000">
                Campos Obligatorios (*)
              </div>
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-sm btn-outline-danger" data-dismiss="modal"><i class="fa fa-times"></i><b> Cerrar</b></button>
          <button type="button" style="cursor:pointer;" onclick="restablecer_contrasena();" class="btn btn-sm btn-success"><i class="fa fa-user-plus"></i><b>&nbsp;Registrar</b>&nbsp;</button>&nbsp;&nbsp;
        </div>
      </div>
    </div>
  </div>


  <!-- /.login-box -->



  <!-- jQuery -->
  <script src="Vista/_Plantilla/plugins/jquery/jquery.min.js"></script>
  <!-- Bootstrap 4 -->
  <script src="Vista/_Plantilla/plugins/bootstrap/js/bootstrap.bundle.min.js"></script>
  <!-- AdminLTE App -->
  <script src="Vista/_Plantilla/dist/js/adminlte.min.js"></script>

  <script src="Vista/js/sweetalert2.js"></script>
  <script src="Vista/js/console_usuario.js?rev=<?php echo time(); ?>"></script>
  <!-- SweetAlert2 JS -->
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@10"></script>
</body>
<style type="text/css">
  .btn {
    font-weight: bold;
  }
</style>

</html>
<script type="text/javascript">
  traer_logo();

  function togglePasswordVisibility() {
    const passwordInput = document.getElementById('txt_pass');
    const toggleIcon = document.getElementById('toggleIcon');
    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      toggleIcon.classList.remove('fa-eye');
      toggleIcon.classList.add('fa-eye-slash');
    } else {
      passwordInput.type = 'password';
      toggleIcon.classList.remove('fa-eye-slash');
      toggleIcon.classList.add('fa-eye');
    }
  }

  function soloNroDocumento(e) {
    key = e.keyCode || e.which;
    tecla = String.fromCharCode(key).toLowerCase();
    letras = "abcdefghijklmnopqrstuvwxyz0123456456789\@-_+*/";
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
  $(".form-control").on('paste', function(e) {
    e.preventDefault();
  })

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
</script>
<style type="text/css">
  .a {
    color: #9B0000;
  }

  .a:hover {
    color: black;
  }

  @media (min-width:102px) {
    .ancho {
      width: 350px;
    }
  }

  @media (min-width:580px) {
    .ancho {
      width: 500px;
    }
  }

  @media (min-width:1600px) {
    .ancho {
      width: 500px;
    }
  }
</style>