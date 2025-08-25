<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_direccion2.php';
	$MC = new Modelo_Direccion2();
	$consulta = $MC->combo_direccion();
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
