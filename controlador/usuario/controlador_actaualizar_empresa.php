<?php
if (isset($_POST['validacion'])) {
	include '../../modelo/modelo_usuario.php';
	$MC = new Modelo_usuario();
	$txt_idempresa         = htmlspecialchars($_POST['txt_idempresa'],ENT_QUOTES,'UTF-8');
	$txt_razon_empresa     = htmlspecialchars($_POST['txt_razon_empresa'],ENT_QUOTES,'UTF-8');
    $txt_email_empresa 	   = htmlspecialchars($_POST['txt_email_empresa'],ENT_QUOTES,'UTF-8');
	$txt_correo_contrasena = htmlspecialchars($_POST['txt_correo_contrasena'],ENT_QUOTES,'UTF-8');
	$txt_smtp              = htmlspecialchars($_POST['txt_smtp'],ENT_QUOTES,'UTF-8');
    $txt_codigo_empresa    = htmlspecialchars($_POST['txt_codigo_empresa'],ENT_QUOTES,'UTF-8');
    $txt_celular_empresa   = htmlspecialchars($_POST['txt_celular_empresa'],ENT_QUOTES,'UTF-8');
    $txt_direccion_empresa = htmlspecialchars($_POST['txt_direccion_empresa'],ENT_QUOTES,'UTF-8');
    $formato  	           = htmlspecialchars($_POST['txtformato'],ENT_QUOTES,'UTF-8');


	if (!empty($_FILES["txt_archivo"]["name"])) {
		$total_imagenes = count(glob('../../Vista/usuario/logo/{*.jpg,*.png,*.jpeg}',GLOB_BRACE));
		$archivo  = "logo/".($total_imagenes+1).".".$formato;
		$nombre   = "../../Vista/usuario/logo/".($total_imagenes+1).".".$formato;
		$ruta1    = $_FILES['txt_archivo']['tmp_name'];
	}else{
		$archivo  = ""; 
	}
	
	$consulta = $MC->actualizar_datos_empresa($txt_idempresa,$txt_razon_empresa,$txt_email_empresa,$txt_codigo_empresa,$txt_celular_empresa,$txt_direccion_empresa,$archivo,$txt_smtp,$txt_correo_contrasena);
	if (!empty($_FILES["txt_archivo"]["name"])) {
		if ($consulta) {
			if ($archivo!="") {
				move_uploaded_file($_FILES["txt_archivo"]["tmp_name"], $nombre);
			}
		}
	}

	echo $consulta;
}else{
	header('Location: ../../index.php');
}
?>

