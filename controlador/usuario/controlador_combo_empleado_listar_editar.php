<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_usuario.php';
	$MC = new Modelo_Usuario();
	$id = htmlspecialchars($_POST['idempleado'],ENT_QUOTES,'UTF-8');  
	$consulta = $MC->combo_empleado_editar($id);
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
