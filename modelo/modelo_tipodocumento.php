<?php
	class Modelo_Tipodocumento
	{
		private $conexion;
		function __construct()
		{
		    require_once 'modelo_conexion.php';
		    $this->conexion = new conexion();
			$this->conexion->conectar();
		}
		function agregar_detalle($combo_tiporequisitos,$idtipodocumento){
            $sql = "call PA_AGREGAR_REQUISITO('$combo_tiporequisitos','$idtipodocumento')";
			if ($consulta = $this->conexion->conexion->query($sql)) {
				if ($row = mysqli_fetch_array($consulta)) {
                        return $id= trim($row[0]);//retorna valores
				}
				$this->conexion->cerrar();
			}
		}
		function eliminar_requisito($iddetalle,$idtipodocumento){
            $sql = "call PA_ELIMINAR_REQUISITO('$iddetalle','$idtipodocumento')";
			if ($consulta = $this->conexion->conexion->query($sql)) {
				if ($row = mysqli_fetch_array($consulta)) {
                        return $id= trim($row[0]);//retorna valores
				}
				$this->conexion->cerrar();
			}
		}
		function combo_tipo_requisitos(){
			$sql = "call PA_COMBOTIPOREQUISITOS";	
			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {
				while ($consulta_VU = mysqli_fetch_array($consulta)) {
					$arreglo[] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();	
			}
		}
		function listar_requisitos_asignados($idtipodocumento){
			$sql = "call PA_LISTAR_REQUISITOS_ASIGNADOS('$idtipodocumento')";

			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {

				while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
					$arreglo["data"][] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();
			}
		}
		function listar_tipodocumento(){
			$sql = "call PA_LISTAR_TIPODOCUMENTO";

			$arreglo = array();
			if ($consulta = $this->conexion->conexion->query($sql)) {

				while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
					$arreglo["data"][] = $consulta_VU;
				}
				return $arreglo;
				$this->conexion->cerrar();
			}
		}

		function Registrar_TipoDocumento($nombre,$idrequisitos_array){
            $sql = "call PA_REGISTRAR_TIPODOCUMENTO('$nombre')";
			if ($consulta = $this->conexion->conexion->query($sql)) {
				if ($row = mysqli_fetch_array($consulta)) {
					$id_tipodocumento = trim($row[0]);
					//var_dump($id_prealerta);
					if ($id_tipodocumento!='2' || $id_tipodocumento!='') {
						$array_idrequisito = explode(",",$idrequisitos_array);
						$noregistradas  = 0;
						$total          = count($array_idrequisito);
						$idtipodocumento= (int)$id_tipodocumento;
						for ($i=0; $i < count($array_idrequisito); $i++) {
							$this->conexion->conectar();
							$id_requisito  = (int)$array_idrequisito[$i];
							$sql2 = "call PA_AGREGAR_REQUISITO('$id_requisito','$idtipodocumento')";
							if ($resultado2 = $this->conexion->conexion->query($sql2)){
								if ($row2 = mysqli_fetch_array($resultado2)){
									$dato = trim($row2[0]);
									if ($dato=='1') {
										$noregistradas++;
									}
								}
							}
						}					
						return $noregistradas."*".$id_tipodocumento;
					}else{
						return $id_tipodocumento;
					}
				}
				else{
					return 0;
				}
				$this->conexion->cerrar();
			}
		}
		
		function Modificar_TipoDocumento($idtipodocumento,$nombre,$estatus){
            $sql = "call PA_MODIFICAR_TIPODOCUMENTO('$idtipodocumento','$nombre','$estatus')";
			if ($consulta = $this->conexion->conexion->query($sql)) {
				if ($row = mysqli_fetch_array($consulta)) {
                        return $id= trim($row[0]);//retorna valores
				}
				$this->conexion->cerrar();
			}
        }
		
	}
?>