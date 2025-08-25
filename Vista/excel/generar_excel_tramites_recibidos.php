<?php
ini_set('memory_limit', '1024M');
require "vendor/autoload.php";

use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;

require_once 'conexion_excel.php';

// Asegurar que PHP use UTF-8 internamente
mb_internal_encoding('UTF-8');

$spread = new Spreadsheet();
$documento = new Spreadsheet();
$documento
    ->getProperties()
    ->setCreator("Gobierno Municipal de Colta")
    ->setLastModifiedBy('Gobierno Municipal de Colta')
    ->setTitle('Archivo exportado desde web');

$hojaDeProductos = $documento->getActiveSheet();
$hojaDeProductos->setTitle("LISTADO DE TRAMITES");

$encabezado = ["#", "FECHA REGISTRO", "FECHA RECEPCIÓN EN LA UNIDAD", "NRO SEGUIMIENTO", "DATOS REMITENTE", "TIPO DOCUMENTO", "ASUNTO", "ORIGEN", "ESTADO", "DERIVADO A"];

$hojaDeProductos->setCellValue('A1', 'LISTADO DE TRAMITES');
$hojaDeProductos->getStyle('A1:I4')->getFont()->setBold(true);
$hojaDeProductos->getStyle('A1:J2')->getAlignment()->setHorizontal('center');
$hojaDeProductos->getStyle('A2:J4')->getAlignment()->setHorizontal('center');
$hojaDeProductos->getStyle('F2:J2')->getAlignment();
$hojaDeProductos->setCellValue('A2', 'Fecha Inicio: ' . $_GET['fecnainicio'] . ' hasta ' . $_GET['fecnafin']);

$hojaDeProductos->getRowDimension('1')->setRowHeight(36);
$hojaDeProductos->getRowDimension('2')->setRowHeight(26);
$hojaDeProductos->getRowDimension('3')->setRowHeight(26);
$hojaDeProductos->mergeCells('A1:I1');
$hojaDeProductos->mergeCells('A2:I2');
$hojaDeProductos->mergeCells('A3:I3');
$hojaDeProductos->getStyle('A1:J5')->getAlignment()->setVertical('center')->setWrapText(true);
$hojaDeProductos->fromArray($encabezado, null, 'A4');

$consulta = "
    SELECT
    DATE_FORMAT(movimiento.mov_fecharegistro,'%d/%m/%Y') AS fecharegistro,
    origen.area_cod AS id_origen,
    IF(CONCAT_WS('',movimiento.area_origen_id,movimiento.areadestino_id)='11','EXTERIOR',origen.area_nombre ) AS origen,
    area.area_cod AS id_destino,
    area.area_nombre AS destino,
    documento.documento_id,
    documento.doc_fecharegistro,
    DATE_FORMAT(movimiento.mov_fecharegistro,'%d/%m/%Y %H:%i:%S') as mov_fecharegistro,
    movimiento.mov_estatus,
    tipo_documento.tipodo_descripcion,
    movimiento.area_origen_id,
    CONCAT_WS(' ',documento.doc_nombreremitente,documento.doc_apepatremitente,documento.doc_apematremitente) AS remitente,
    documento.doc_asunto,
    origen.area_nombre AS  area_nombre_real
    FROM
    movimiento
    LEFT JOIN area as origen ON movimiento.area_origen_id = origen.area_cod
    LEFT JOIN area ON movimiento.areadestino_id = area.area_cod
    INNER JOIN documento ON movimiento.documento_id = documento.documento_id
    INNER JOIN tipo_documento ON documento.tipodocumento_id = tipo_documento.tipodocumento_id
    WHERE origen.area_cod LIKE '" . $_GET['txtidarea_actual'] . "' AND movimiento.mov_estatus LIKE '" . $_GET['estado'] . "'  AND
    (DATE_FORMAT(movimiento.mov_fecharegistro,'%Y-%m-%d') BETWEEN '" . $_GET['fecnainicio'] . "' AND '" . $_GET['fecnafin'] . "')
    AND documento.area_origen = 0
    ORDER BY 
    movimiento.documento_id,
    movimiento.mov_fecharegistro ASC";

$resultado1 = $mysqli->query($consulta);

$numeroDeFila = 5;
$count = 0;
$hojaDeProductos->getColumnDimension('A')->setWidth(15);
$hojaDeProductos->getColumnDimension('B')->setWidth(25);
$hojaDeProductos->getColumnDimension('C')->setWidth(25);
$hojaDeProductos->getColumnDimension('D')->setWidth(25);
$hojaDeProductos->getColumnDimension('E')->setWidth(60);
$hojaDeProductos->getColumnDimension('F')->setWidth(40);
$hojaDeProductos->getColumnDimension('G')->setWidth(60);
$hojaDeProductos->getColumnDimension('H')->setWidth(30);
$hojaDeProductos->getColumnDimension('I')->setWidth(20);
$hojaDeProductos->getColumnDimension('J')->setWidth(30);

while ($row = $resultado1->fetch_assoc()) {
    $hojaDeProductos->setCellValue('A3', 'UNIDAD: ' . $row['area_nombre_real']);
    $count++;
    
    $hojaDeProductos->getStyle('H')->getFont()->setBold(true);
    $hojaDeProductos->getStyle('J')->getFont()->setBold(true);
    $hojaDeProductos->getStyle('A' . $numeroDeFila)->getAlignment()->setHorizontal('center');
    $hojaDeProductos->getStyle('B' . $numeroDeFila . ':E' . $numeroDeFila)->getAlignment()->setHorizontal('center');
    $hojaDeProductos->getStyle('F' . $numeroDeFila)->getAlignment()->setHorizontal('center');
    $hojaDeProductos->getStyle('H' . $numeroDeFila . ':J' . $numeroDeFila)->getAlignment()->setHorizontal('center');
    
    $hojaDeProductos->setCellValueByColumnAndRow(1, $numeroDeFila, $count);

    $hojaDeProductos->getStyle('B')->getNumberFormat()->setFormatCode(\PhpOffice\PhpSpreadsheet\Style\NumberFormat::FORMAT_DATE_YYYYMMDD2);
    $hojaDeProductos->setCellValueByColumnAndRow(2, $numeroDeFila, $row['doc_fecharegistro']);

    $hojaDeProductos->getStyle('C')->getNumberFormat()->setFormatCode(\PhpOffice\PhpSpreadsheet\Style\NumberFormat::FORMAT_DATE_YYYYMMDD2);
    $hojaDeProductos->setCellValueByColumnAndRow(3, $numeroDeFila, $row['mov_fecharegistro']);

    $hojaDeProductos->setCellValueByColumnAndRow(4, $numeroDeFila, $row['documento_id']);
    $hojaDeProductos->setCellValueByColumnAndRow(5, $numeroDeFila, $row['remitente']);
    $hojaDeProductos->setCellValueByColumnAndRow(6, $numeroDeFila, $row['tipodo_descripcion']);
    $hojaDeProductos->setCellValueByColumnAndRow(7, $numeroDeFila, $row['doc_asunto']);
    $hojaDeProductos->setCellValueByColumnAndRow(8, $numeroDeFila, $row['origen']);
    $hojaDeProductos->setCellValueByColumnAndRow(9, $numeroDeFila, $row['mov_estatus']);
    $hojaDeProductos->setCellValueByColumnAndRow(10, $numeroDeFila, $row['destino']);

    $hojaDeProductos->getStyle('A' . $numeroDeFila . ':J' . $numeroDeFila)->getAlignment()->setVertical('center')->setWrapText(true);
    $numeroDeFila++;
}

$writer = new Xlsx($documento);

header('Content-type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
header('Content-Disposition: attachment; filename="listado_tramites_recibidos ' . $_GET['fecnainicio'] . ' - ' . $_GET['fecnafin'] . '.xlsx"');
ob_end_clean();
$writer->save("php://output");
exit();