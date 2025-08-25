<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_documento.php';
	$MC = new Modelo_documento();
	$txt_nroseguimiento = htmlspecialchars($_POST['txt_nroseguimiento'],ENT_QUOTES,'UTF-8');
	$txtdni  		    = htmlspecialchars($_POST['txtdni'],ENT_QUOTES,'UTF-8');
    $txtnombre 		    = htmlspecialchars($_POST['txtnombre'],ENT_QUOTES,'UTF-8');
    $txtapepat          = htmlspecialchars($_POST['txtapepat'],ENT_QUOTES,'UTF-8');
    $txtapemat  	    = htmlspecialchars($_POST['txtapemat'],ENT_QUOTES,'UTF-8');

    $txtcelular  	    = htmlspecialchars($_POST['txtcelular'],ENT_QUOTES,'UTF-8');
    $txtemail 		    = htmlspecialchars($_POST['txtemail'],ENT_QUOTES,'UTF-8');
    $txt_direccion      = htmlspecialchars($_POST['txt_direccion'],ENT_QUOTES,'UTF-8');
    $txt_representacion = htmlspecialchars($_POST['txt_representacion'],ENT_QUOTES,'UTF-8');

    $txt_ruc  	  	    = htmlspecialchars($_POST['txt_ruc'],ENT_QUOTES,'UTF-8');
    $txt_empresa  	    = htmlspecialchars($_POST['txt_empresa'],ENT_QUOTES,'UTF-8');

    $cmb_tipodocumento  = htmlspecialchars($_POST['cmb_tipodocumento'],ENT_QUOTES,'UTF-8');
    $txt_nrodocumentos  = htmlspecialchars($_POST['txt_nrodocumentos'],ENT_QUOTES,'UTF-8');
    $txt_folios  	    = htmlspecialchars($_POST['txt_folios'],ENT_QUOTES,'UTF-8');
    $txt_asunto         = htmlspecialchars($_POST['txt_asunto'],ENT_QUOTES,'UTF-8');

	$consulta = $MC->editar_documento($txt_nroseguimiento,$txtdni,$txtnombre,$txtapepat,$txtapemat,$txtcelular,$txtemail,$txt_direccion,$txt_representacion,$txt_ruc,$txt_empresa,$cmb_tipodocumento,$txt_nrodocumentos,$txt_folios,$txt_asunto);
	echo $consulta;
}else{
    header('Location: ../../index.php');
}
?>

