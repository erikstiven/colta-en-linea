<?php
	class Modelo_chat{
		private $conexion;
		function __construct()
		{
		    require_once 'modelo_conexion.php';
		    $this->conexion = new conexion();
			$this->conexion->conectar();
		}
		function registrar_mensaje($idremi,$iddest,$idusuario,$mensaje){
			$sql = "call PA_REGISTRAR_MENSAJE('$idremi','$iddest','$idusuario','$mensaje')";	
			if ($consulta = $this->conexion->conexion->query($sql)) {
				if ($row = mysqli_fetch_array($consulta)) {
                        return $id= trim($row[0]);//retorna valores
				}
				$this->conexion->cerrar();
			}
		}
		function actualizar_estate($idremi,$iddest){
			$sql = "call PA_ACTUALIZAR_ESTATE_MENSAJE('$idremi','$iddest')";	
			if ($consulta = $this->conexion->conexion->query($sql)) {
				if ($row = mysqli_fetch_array($consulta)) {
                        return $id= trim($row[0]);//retorna valores
				}
				$this->conexion->cerrar();
			}
		}
		function traer_chat($idarea){
			$sql = "call PA_TRAERCHAT('$idarea')";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function traer_mensajes_del_chat($idremi,$iddest){
			$sql = "call PA_TRAERMENSAJECHAT('$idremi','$iddest')";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
	}
?>