<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_chat.php';
	$MC = new Modelo_chat();
    $idarea = htmlspecialchars($_POST['idarea'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->traer_chat($idarea);
	echo json_encode($consulta);
}else{
	header('Location: ../../index.php');
}
?>
