<?php
if (isset($_POST['validacion'])) {
	include '../../modelo/modelo_usuario.php';
	$MC = new Modelo_usuario();
	$area         = htmlspecialchars($_POST['area'],ENT_QUOTES,'UTF-8');
    $formato      = htmlspecialchars($_POST['txtformato'],ENT_QUOTES,'UTF-8');
	$idtrabajador = htmlspecialchars($_POST['idtrabajador'],ENT_QUOTES,'UTF-8');
	$txt_ruta     = htmlspecialchars($_POST['txt_ruta'],ENT_QUOTES,'UTF-8');
	if ($_FILES['txt_archivo']['tmp_name']!="") {
		$uniqid   = uniqid();
		$archivo  = "Firma/".$area."-".$uniqid.".".$formato;
		$nombre   = "../../Vista/empleado/Firma/".$area."-".$uniqid.".".$formato;
		$ruta1    = $_FILES['txt_archivo']['tmp_name'];
	}else{
		$archivo  = ""; 
	}
	
	$consulta = $MC->actualizar_firma($idtrabajador,$archivo);
	if ($_FILES['txt_archivo']['tmp_name']!="") {
		if ($consulta) {
			copy($ruta1, $nombre); 
			if($txt_ruta != ""){
				unlink("../../Vista/empleado/".$txt_ruta);
			}
		}
	}
	echo $consulta;
}else{
	header('Location: ../../index.php');
}
?>

