<?php
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_libro.php';
	$MC = new Modelo_libro();
    $txt_id           = htmlspecialchars($_POST['txt_id'],ENT_QUOTES,'UTF-8');
    $txt_ruta         = htmlspecialchars($_POST['txt_ruta'],ENT_QUOTES,'UTF-8');
    $txt_titulo       = htmlspecialchars($_POST['txt_titulo'],ENT_QUOTES,'UTF-8');
    $text_descripcion = $_POST['text_descripcion'];
    $formato = htmlspecialchars($_POST['txtformato'],ENT_QUOTES,'UTF-8');

    if (!empty($_FILES["txt_archivo"]["name"])) {
        $archivo  = "fotos/libro_".uniqid().".".$formato;
        $nombre   = "../../Vista/libro/" .$archivo;
        //$archivo  = $carpeta[1].'/Vista/empresa/'.$archivo;
    }else{
        $archivo  = ""; 
    }

    $consulta = $MC->modificar_datos_libro($txt_id,$txt_titulo,$text_descripcion,$archivo);
    if (!empty($_FILES["txt_archivo"]["name"])) {
        if ($consulta == 1) {
            //$len = strlen($url.'/'.$carpeta[1]);
            if ($archivo!="") {
                move_uploaded_file($_FILES["txt_archivo"]["tmp_name"], $nombre);
                if ($txt_ruta != '') {
                    //$new_path = substr($txt_ruta, $len, strlen($txt_ruta)-$len); 
                    //echo " -> ".$new_path; 
                    unlink('../../Vista/libro/'.$txt_ruta);
                }
                
            }
        }
    }
    echo $consulta;
}else{
    header('Location: ../../index.php');
}
?>