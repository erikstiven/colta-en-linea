<?php
class Modelo_Cargo
{
	private $conexion;
	function __construct()
	{
		require_once 'modelo_conexion.php';
		$this->conexion = new conexion();
		$this->conexion->conectar();
	}
	function listar_cargo()
	{
		$sql = "call PA_LISTAR_CARGO";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
				$arreglo["data"][] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function combo_cargo_listar_sin_asignar($idunidad)
	{
		$sql = "CALL PA_COMBO_CARGO_SIN_ASIGNAR('$idunidad')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			$this->conexion->cerrar();
			return $arreglo;
		}
		return $arreglo;
	}

	function Registrar_Cargo($nombre)
	{
		$sql = "call PA_REGISTRAR_CARGO('$nombre')";
		if ($consulta = $this->conexion->conexion->query($sql)) {
			if ($row = mysqli_fetch_array($consulta)) {
				return $id = trim($row[0]); //retorna valores
			}
			$this->conexion->cerrar();
		}
	}

	function Modificar_Cargo($idcargo, $nombre, $estatus)
	{
		$sql = "call PA_MODIFICAR_CARGO('$idcargo','$nombre','$estatus')";
		if ($consulta = $this->conexion->conexion->query($sql)) {
			if ($row = mysqli_fetch_array($consulta)) {
				return $id = trim($row[0]); //retorna valores
			}
			$this->conexion->cerrar();
		}
	}
	function agregar_equipo($combo_cargo, $idunidad)
	{
		$sql = "call PA_AGREGAR_EQUIPO('$combo_cargo','$idunidad')";
		if ($consulta = $this->conexion->conexion->query($sql)) {
			if ($row = mysqli_fetch_array($consulta)) {
				return $id = trim($row[0]); //retorna valores
			}
			$this->conexion->cerrar();
		}
	}
	function eliminar_equipo($iddetalle, $idunidad)
{
	$sql = "call PA_ELIMINAR_EQUIPO('$iddetalle','$idunidad')";
	if ($consulta = $this->conexion->conexion->query($sql)) {
		if ($row = mysqli_fetch_array($consulta)) {
			return $id = trim($row[0]); //retorna valores
		}
		$this->conexion->cerrar();
	}
}
}	
