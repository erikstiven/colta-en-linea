<?php

class Modelo_feriado
{
    private $conexion;

    function __construct()
    {
        require_once 'modelo_conexion.php';
        $this->conexion = new conexion();
        $this->conexion->conectar();
    }
    function listar_feriado(){
        $sql = "call SP_LISTAR_FERIADO";
        $arreglo = array();
        if ($consulta = $this->conexion->conexion->query($sql)) {
            while ($consulta_VU = mysqli_fetch_assoc($consulta)) {
                $arreglo["data"][] = $consulta_VU;
            }
            return $arreglo;
            $this->conexion->cerrar();
        }
    }
    function registrar_feriado($dia_feriado,$mes_feriado){
        $sql = "call PA_REGISTRAR_FERIADO('$dia_feriado','$mes_feriado')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $id = trim($row[0]);//retorna valores
            }
            $this->conexion->cerrar();
        }
    }
    function modificar_feriado($id_feriado,$dia_feriado,$mes_feriado){
        $sql = "call PA_MODIFICAR_FERIADO('$id_feriado','$dia_feriado','$mes_feriado')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $id = trim($row[0]);//retorna valores
            }
            $this->conexion->cerrar();
        }
    }
    function eliminar_feriado($feriados_id){
        $sql = "call PA_ELIMINAR_FERIADO('$feriados_id')";
        if ($consulta = $this->conexion->conexion->query($sql)) {
            if ($row = mysqli_fetch_array($consulta)) {
                return $id = trim($row[0]);//retorna valores
            }
            $this->conexion->cerrar();
        }
    }
}

?>