<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_libro.php';
	$MC = new Modelo_libro();
    $tipodoc             = htmlspecialchars($_POST['tipodoc'],ENT_QUOTES,'UTF-8');
    $txt_dni             = htmlspecialchars($_POST['txt_dni'],ENT_QUOTES,'UTF-8');
    $txt_nombre          = htmlspecialchars($_POST['txt_nombre'],ENT_QUOTES,'UTF-8');
    $txt_apellidopaterno = htmlspecialchars($_POST['txt_apellidopaterno'],ENT_QUOTES,'UTF-8');
    $txt_apellidomaterno = htmlspecialchars($_POST['txt_apellidomaterno'],ENT_QUOTES,'UTF-8');
    $txt_correo          = htmlspecialchars($_POST['txt_correo'],ENT_QUOTES,'UTF-8');
    $txt_telefono        = htmlspecialchars($_POST['txt_telefono'],ENT_QUOTES,'UTF-8');
    $txt_celular         = htmlspecialchars($_POST['txt_celular'],ENT_QUOTES,'UTF-8');
    $txt_direccion       = htmlspecialchars($_POST['txt_direccion'],ENT_QUOTES,'UTF-8');
    $combo_tiporeclamo   = htmlspecialchars($_POST['combo_tiporeclamo'],ENT_QUOTES,'UTF-8');
    $text_descripcion    = htmlspecialchars($_POST['text_descripcion'],ENT_QUOTES,'UTF-8');
    $formato             = htmlspecialchars($_POST['txtformato'],ENT_QUOTES,'UTF-8');


    if (!empty($_FILES["txt_archivo"]["name"])) {
        $archivo  = "fotos/libro_".uniqid().".".$formato;
        $nombre   = "../../Vista/libro/" .$archivo;
    }else{
        $archivo  = ""; 
    }

    $consulta = $MC->registrar_reclamo($tipodoc,$txt_dni,$txt_nombre,$txt_apellidopaterno,$txt_apellidomaterno,$txt_correo,$txt_telefono,$txt_celular,$txt_direccion,$combo_tiporeclamo,$text_descripcion,$archivo);
    if (!empty($_FILES["txt_archivo"]["name"])) {
        if ($consulta == 1) {
            //$len = strlen($url.'/'.$carpeta[1]);
            if ($archivo!="") {
                move_uploaded_file($_FILES["txt_archivo"]["tmp_name"], $nombre);
            }
        }
    }
    echo $consulta;
}else{
    header('Location: ../../index.php');
}
?>