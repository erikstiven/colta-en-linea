<?php 
if (isset($_POST['validacion'])) {
	require '../../modelo/modelo_documento.php';
	$MC = new Modelo_documento();
	if (isset($_FILES['file'])) {
		if (isset($_FILES['file']['tmp_name']) && !empty($_FILES['file']['tmp_name'])) {
			//list($ancho,$alto)=getimagesize($_FILES['file']['tmp_name']);
			$archivo_   = $_FILES['file']['name'];
			$txt_iddocumento = htmlspecialchars($_POST['iddocumento'],ENT_QUOTES,'UTF-8');
			$extension = pathinfo($archivo_, PATHINFO_EXTENSION);
			//$total_imagenes = count(glob('../../Vista/documento/archivo/{*.pdf,*.PDF,*.docx,*.DOCX,*.jpg,*.JPG,*.png,*.PNG,*.jpeg,*.JPEG,*.rar,*.RAR,*.zip,*.ZIP,*.xlsx,*.XLSX,*.xls,*.XLS}',GLOB_BRACE));
			$uniqid   = uniqid();
			$archivo  = "archivo/".$uniqid.".".$extension;
			$nombre   = "../../Vista/documento/archivo/".$uniqid.".".$extension;
			move_uploaded_file($_FILES["file"]["tmp_name"], $nombre);
			//sleep(1);
			$consulta = $MC->registrar_documento_archivo($archivo,$txt_iddocumento);
			echo $consulta;
		}
	}
}else{
	header('Location: ../../index.php');
}
?>