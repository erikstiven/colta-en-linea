<?php
if (isset($_POST['validacion'])) {
	include '../../modelo/modelo_usuario.php';
	$MC = new Modelo_usuario();
	$consulta = $MC->empleados_ac_in();
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>