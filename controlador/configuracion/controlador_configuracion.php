<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_configurar.php';
	$MC = new Modelo_configurar();
	$consulta = $MC->traer_configuracion();
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
