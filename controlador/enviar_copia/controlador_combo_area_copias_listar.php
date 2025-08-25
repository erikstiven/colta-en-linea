<?php
	require '../../modelo/modelo_enviarcopia.php';
	$MC = new Modelo_enviarcopia();
    $cbm_area_origen   = htmlspecialchars($_POST['cbm_area_origen'],ENT_QUOTES,'UTF-8');
    $cmb_area_destino  = htmlspecialchars($_POST['cmb_area_destino'],ENT_QUOTES,'UTF-8');
	$consulta = $MC->combo_area_copia($cbm_area_origen,$cmb_area_destino);
	echo json_encode($consulta);
?>
