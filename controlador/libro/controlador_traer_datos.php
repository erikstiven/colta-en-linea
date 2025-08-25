<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_libro.php';
	$MC = new Modelo_libro();
	$consulta = $MC->traer_datos_editar();
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
