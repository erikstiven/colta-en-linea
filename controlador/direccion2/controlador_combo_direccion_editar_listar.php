<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_direccion2.php';
	$MC = new Modelo_Direccion2();
	$id = htmlspecialchars($_POST['iddireccion'],ENT_QUOTES,'UTF-8');  
	$consulta = $MC->combo_direccion_editar($id);
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
