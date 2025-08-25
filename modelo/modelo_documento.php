<?php
class Modelo_documento
{
	private $conexion;
	function __construct()
	{
		require_once 'modelo_conexion.php';
		$this->conexion = new conexion();
		$this->conexion->conectar();
	}
	function eliminar_archivo($id)
	{
		$sql = "call PA_ELIMINAR_ARCHIVO('$id')";
		if ($resultado = $this->conexion->conexion->query($sql)) {
			if ($row = mysqli_fetch_array($resultado)) {
				$id_documento = trim($row[0]);
				return $id_documento;
			}
		}
		$this->conexion->cerrar();
	}
	function editar_documento($txt_nroseguimiento, $txtdni, $txtnombre, $txtapepat, $txtapemat, $txtcelular, $txtemail, $txt_direccion, $txt_representacion, $txt_ruc, $txt_empresa, $cmb_tipodocumento, $txt_nrodocumentos, $txt_folios, $txt_asunto)
	{
		$sql = "call PA_EDITAR_DATOS_DOCUMENTO('$txt_nroseguimiento','$txtdni','$txtnombre','$txtapepat','$txtapemat','$txtcelular','$txtemail','$txt_direccion','$txt_representacion','$txt_ruc','$txt_empresa','$cmb_tipodocumento','$txt_nrodocumentos','$txt_folios','$txt_asunto')";
		if ($resultado = $this->conexion->conexion->query($sql)) {
			if ($row = mysqli_fetch_array($resultado)) {
				$id_documento = trim($row[0]);
				return $id_documento;
			}
		}
		$this->conexion->cerrar();
	}
	function combo_tipodocumento_editar($id)
	{
		$sql = "call PA_COMBOTIPODOCUMENTO_EDITAR('$id')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function buscar_documento_buscar($txtnrodocumento)
	{
		$sql = "call PA_BUSCARDOCUMENTO_EDITAR('$txtnrodocumento')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function listar_archivos_principal($idseguimiento)
	{
		$sql = "call PA_LISTAR_ARCHIVOS_PRINCIPAL('$idseguimiento')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
				$arreglo["data"][] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function registrar_documento_archivo($archivo, $txt_iddocumento)
	{

		$sql = "call PA_REGISTRAR_ARCHIVOS('$txt_iddocumento','$archivo')";
		if ($consulta = $this->conexion->conexion->query($sql)) {
			//var_dump($consulta);
			//die();
			if ($row = mysqli_fetch_array($consulta)) {
				return $id = trim($row[0]); //retorna valores
			}
			$this->conexion->cerrar();
		}
	}
	function registrar_anexo($txt_iddocumento, $txt_idusuario, $archivo)
	{
		$sql = "call PA_REGISTRAR_ARCHIVO_MOVIMIENTO('$txt_iddocumento','$archivo','$txt_idusuario')";
		if ($resultado = $this->conexion->conexion->query($sql)) {
			return 1;
		} else {
			return 0;
		}
		$this->conexion->cerrar();
	}
	function listar_archivos_anexados($documento_id, $idarea)
	{
		$sql = "call PA_LISTAR_ARCHIVOS_ANEXADOS('$documento_id','$idarea')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
				$arreglo["data"][] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function listar_documentos_admin_dni($txtnrodocumento, $cbm_anio)
	{
		$sql = "call PA_LISTAR_DOCUMENTOS_ADMIN_DNI('$txtnrodocumento','$cbm_anio')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
				$arreglo["data"][] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function registrar_derivacion_finalizacion_con_archivo($txt_iddocumento,$txt_idareaactual,$txt_idareadestino,$txt_descripcion,$txt_estado,$txt_idusuario,$txt_idmovimiento,$archivo,$idusuario){
		$sql = "call PA_REGISTRAR_DERIVAR_FINALIZAR_CON_ARCHIVO('$txt_iddocumento','$txt_idareaactual','$txt_idareadestino','$txt_descripcion','$txt_estado','$txt_idusuario','$txt_idmovimiento','$archivo','$idusuario')";
		if ($resultado = $this->conexion->conexion->query($sql)){
			return 1;
		}
		else{
			return 0;
		}
		$this->conexion->cerrar();
	}
	function registrar_aceptar_finalizar($txt_idmovimiento, $txt_iddocumento, $txt_asunto, $txt_tipo)
	{
		$sql = "call PA_REGISTRAR_ACEPTAR_RECHAZAR('$txt_idmovimiento','$txt_iddocumento','$txt_asunto','$txt_tipo')";
		if ($resultado = $this->conexion->conexion->query($sql)) {
			return 1;
		} else {
			return 0;
		}
		$this->conexion->cerrar();
	}
	function registrar_derivacion_finalizacion($txt_iddocumento,$txt_idareaactual,$txt_idareadestino,$txt_descripcion,$txt_estado,$txt_idusuario,$txt_idmovimiento,$idusuario){
		$sql = "call PA_REGISTRAR_DERIVAR_FINALIZAR('$txt_iddocumento','$txt_idareaactual','$txt_idareadestino','$txt_descripcion','$txt_estado','$txt_idusuario','$txt_idmovimiento','$idusuario')";
		if ($resultado = $this->conexion->conexion->query($sql)){
			return 1;
		}
		else{
			return 0;
		}
		$this->conexion->cerrar();
	}
	function combo_area_derivar($area_id)
	{
		$sql = "call PA_COMBOAREA_DERIVAR('$area_id')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function registrar_documento_interno($txtdni, $txtnombre, $txtapepat, $txtapemat, $txtcelular, $txtemail, $txt_direccion, $txt_ruc, $txt_empresa, $cmb_tipodocumento, $txt_nrodocumentos, $txt_folios, $txt_asunto, $archivo, $txt_representacion, $cmb_procedenciadocumento, $cmb_area_destino, $cmb_area_copia, $txt_observacion,$txt_cargo_cod_destino)
	{
		$sql = "call PA_REGISTRAR_DOCUMENTO_INTERNO('$txtdni','$txtnombre','$txtapepat','$txtapemat','$txtcelular','$txtemail','$txt_direccion','$txt_ruc','$txt_empresa','$cmb_tipodocumento','$txt_nrodocumentos','$txt_folios','$txt_asunto','$archivo','$txt_representacion','$cmb_procedenciadocumento','$cmb_area_destino','$txt_observacion','$txt_cargo_cod_destino')";
		if ($resultado = $this->conexion->conexion->query($sql)) {
			if ($row = mysqli_fetch_array($resultado)) {
				$id_documento = trim($row[0]);
				if ($id_documento != '') {
					$array_area_copia  = explode(",", $cmb_area_copia);
					if ($array_area_copia[0] != '') {
						for ($i = 0; $i < count($array_area_copia); $i++) {
							$this->conexion->conectar();
							$array_area = $array_area_copia[$i];
							$sql2 = "call PA_REGISTRARCOPIA('$id_documento','$array_area')";
							if ($resultado2 = $this->conexion->conexion->query($sql2)) {
								if ($row2 = mysqli_fetch_array($resultado2)) {
									$dato = trim($row2[0]);
								}
							}
						}
					}
				}
				return $id_documento;
			}
		}
		$this->conexion->cerrar();
	}
	function listar_documentos_seguimiento($idseguimiento)
	{
		$sql = "call PA_LISTAR_DOCUMENTOS_SEGUIMIENTO('$idseguimiento')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
				$arreglo["data"][] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function listar_documentos_admin($txtidarea, $combo_estado)
	{
		$sql = "call PA_LISTAR_DOCUMENTOS_ADMIN('$txtidarea','$combo_estado')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
				$arreglo["data"][] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function listar_documentos($txtidarea,$combo_estado,$rol){
		$sql = "call PA_LISTAR_DOCUMENTOS_SECRE('$txtidarea','$combo_estado','$rol')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
				$arreglo["data"][] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function buscar_documento_seguimiento_accion($idmovimiento)
	{
		$sql = "call PA_BUSCARDOCUMENTO_SEGUIMIENTO_ACCION('$idmovimiento')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function buscar_documento_seguimiento($iddocumento)
	{
		$sql = "call PA_BUSCARDOCUMENTO_SEGUIMIENTO_NUEVO('$iddocumento')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function buscar_documento_seguimiento_antiguo($iddocumento)
	{
		$sql = "call PA_BUSCARDOCUMENTO_SEGUIMIENTO('$iddocumento')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function buscar_documento_interno($txtnrodocumento, $cbm_anio)
	{
		$sql = "call PA_BUSCARDOCUMENTO_INTERNO('$txtnrodocumento','$cbm_anio')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function buscar_documento_externo($txtnrodocumento, $cbm_anio)
	{
		$sql = "call PA_BUSCARDOCUMENTO_EXTERNO('$txtnrodocumento','$cbm_anio')";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function combo_tipodocumento()
	{
		$sql = "call PA_COMBOTIPODOCUMENTO";
		$arreglo = array();
		if ($consulta = $this->conexion->conexion->query($sql)) {
			while ($consulta_VU = mysqli_fetch_array($consulta)) {
				$arreglo[] = $consulta_VU;
			}
			return $arreglo;
			$this->conexion->cerrar();
		}
	}
	function registrar_documento_externo($txtdni, $txtnombre, $txtapepat, $txtapemat, $txtcelular, $txtemail, $txt_direccion, $txt_ruc, $txt_empresa, $cmb_tipodocumento, $txt_nrodocumentos, $txt_folios, $txt_asunto, $archivo, $txt_representacion, $txt_observa, $txtcargo)
	{
		$sql = "call PA_REGISTRAR_DOCUMENTO('$txtdni','$txtnombre','$txtapepat','$txtapemat','$txtcelular','$txtemail','$txt_direccion','$txt_ruc','$txt_empresa','$cmb_tipodocumento','$txt_nrodocumentos','$txt_folios','$txt_asunto','$archivo','$txt_representacion','$txt_observa','$txtcargo')";
		if ($resultado = $this->conexion->conexion->query($sql)) {
			if ($row = mysqli_fetch_array($resultado)) {
				return $id_usuario = trim($row[0]);
			}
		} else {
			return 0;
		}
		$this->conexion->cerrar();
	}
	function combo_area_usuario_derivar($area_id,$idusuario){
		$sql = "call PA_COMBOAREA_USUARIO_DERIVAR('$area_id','$idusuario')";	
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
