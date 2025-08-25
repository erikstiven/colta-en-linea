<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_usuario.php';
	$MC = new Modelo_Usuario();
	$id = htmlspecialchars($_POST['idrol'],ENT_QUOTES,'UTF-8');  
	$consulta = $MC->combo_rol_editar($id);
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
