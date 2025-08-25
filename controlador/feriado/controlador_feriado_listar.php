<?php
	if (isset($_POST['validacion'])) {
	    require '../../modelo/modelo_feriado.php';
		$MA = new Modelo_feriado();
		$consulta = $MA->listar_feriado();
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
