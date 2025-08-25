<?php
	require '../../modelo/modelo_chat.php';
	$MC = new Modelo_chat();
    $idremi = htmlspecialchars($_POST['idremi'],ENT_QUOTES,'UTF-8');
    $iddest = htmlspecialchars($_POST['iddest'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->traer_mensajes_del_chat($idremi,$iddest);
	echo json_encode($consulta);
?>
