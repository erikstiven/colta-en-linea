<?php
	if (isset($_POST['validacion'])) {
	    include '../../modelo/modelo_usuario.php';
		$MA = new Modelo_usuario();
		$consulta = $MA->listar_dia_laborable();
		if ($consulta) {
			echo json_encode($consulta);
		}else{
			echo '{
			    "sEcho": 1,
			    "iTotalRecords": "0",
			    "iTotalDisplayRecords": "0",
			    "aaData": []
			}';
		}
	}else{
		header('Location: ../../index.php');
	}
?>
