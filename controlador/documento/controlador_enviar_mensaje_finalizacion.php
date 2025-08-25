<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../PHPMailer/src/Exception.php';
require '../PHPMailer/src/PHPMailer.php';
require '../PHPMailer/src/SMTP.php';
require 'conexion.php';


function smtpmailer($to, $from, $from_name, $subject, $body, $smtp, $contrasena, $emailG)
{
    $mail = new PHPMailer(true);
    try {
        // Configuración del servidor
        $mail->isSMTP();
        $mail->Host = $smtp;
        $mail->SMTPAuth = true;
        $mail->Username = $emailG;
        $mail->Password = $contrasena;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        $mail->Port = 465;

        // Configuración del correo
        $mail->setFrom($from, $from_name);
        $mail->addAddress($to);
        $mail->addReplyTo($from, $from_name);
        $mail->isHTML(true);
        $mail->Subject = $subject;
        $mail->Body = $body;

        // Enviar el correo
        $mail->send();
        return "Thanks You !! Your email is sent.";
    } catch (Exception $e) {
        return "Please try Later, Error Occured while Processing... Error: {$mail->ErrorInfo}";
    }
}

$id_seguimiento = $_POST["id_seguimiento"];
$txtemail = "";

$query = "SELECT
documento.documento_id,
UPPER(area.area_nombre) AS area_final,
documento.doc_estatus,
UPPER(movimiento.mov_descripcion) AS mov_descripcion,
documento.doc_emailremitente,
UPPER(movimiento.mov_descripcion_original) AS mov_descripcion_original,
documento.doc_dniremitente,
documento.doc_nombreremitente,
documento.doc_apepatremitente,
documento.doc_apematremitente,
documento.doc_celularremitente,
UPPER(tipo_documento.tipodo_descripcion) AS tipodo_descripcion,
documento.doc_archivo_respuesta
FROM
documento
INNER JOIN area ON area.area_cod = documento.area_id
INNER JOIN movimiento ON movimiento.documento_id = documento.documento_id
INNER JOIN tipo_documento ON documento.tipodocumento_id = tipo_documento.tipodocumento_id
WHERE documento.documento_id = '$id_seguimiento' AND 
movimiento.mov_estatus = 'FINALIZADO'
GROUP BY documento.documento_id";

$query2 = "SELECT
empresa.empresa_id,
UPPER(empresa.emp_razon) as emp_razon,
empresa.emp_email,
empresa.emp_cod,
empresa.emp_telefono,
empresa.emp_direccion,
empresa.emp_logo,
empresa.emp_smtp,
empresa.emp_contrasena
FROM
empresa
LIMIT 1";

$resultado1 = $mysqli->query($query);
$resultado2 = $mysqli->query($query2);

$mensaje = "";
$razon = "";
$telefono = "";
$email = "";
$codigo = "";
$logo = "";
$txt_smtp = "";
$txt_contrasena = "";


while ($row2 = $resultado2->fetch_assoc()) {
    $razon      = $row2['emp_razon'];
    $telefono   = $row2['emp_telefono'];
    $email      = $row2['emp_email'];
    $codigo     = $row2['emp_cod'];
    $logo       = $row2['emp_logo'];
    $txt_smtp       = $row2['emp_smtp'];
    $txt_contrasena = $row2['emp_contrasena'];
}

$array_nombre = "";
while ($row1 = $resultado1->fetch_assoc()) {
    $txtemail = utf8_encode($row1['doc_emailremitente']);
    $array_nombre = explode(" ", $row1['doc_nombreremitente']);
    $mensaje .= '
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            body {
                background-color: white;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                height: 100vh;
                margin: 0;
                font-family: \'Segoe UI\', Tahoma, Geneva, Verdana, sans-serif;
            }
            .container {
                text-align: center;
                color: #0046ba;
                border-radius: 15px;
                padding: 30px;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
                max-width: 600px;
                width: 100%;
                box-sizing: border-box;
            }
            .icon {
                font-size: 48px;
                margin-bottom: 20px;
            }
            h1 {
                font-size: 24px;
                margin: 0;
            }
            h2 {
                font-size: 24px;
                margin: 0;
            }
            h4 {
                font-size: 14px;
                margin: 0;
                color: black;
            }
            p {
                font-size: 18px;
                margin:  0;
            }
            .logo {
                font-size: 5px;
                margin-top: 5px;
            }
            h1, p {
                color: #FFD700;
            }
            .button {
                display: inline-block;
                padding: 10px 20px;
                font-size: 18px;
                color: #f0f8ff;
                background-color: #0046ba;
                border: none;
                border-radius: 5px;
                text-decoration: none;
                margin-top: 20px;
                transition: background-color 0.3s, color 0.3s;
            }
            .button:hover {
                background-color: #FFD700;
                color: #f0f8ff;
            }
            .responsive-img {
                max-width: 100%;
                height: auto;
            }
            
        </style>
    </head>
    <div class="container">
        <img class="responsive-img" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi9RNo0KE0CdL59xOkIOF3779QTPGOjqB6SYXxbUA2K95NAJUSfYjrV4wqLivZLj0e2PCeO8z-4FEh_jeH6VRAGUHbc5ra9OkcAKq5wL1BSf1RHp1ULY37oz5yyOw0uLd5_Yu5lXqJAHMkXntwgWqfgQSdZrWQbHg0XqQbo5_9HWBHQjg9Z2VM0kQAY_Sc/s16000/gad-encabezado.png" alt="Encabezado">
        <h2>GAD MUNICIPAL DEL CANTÓN COLTA</h2>
        <h3>TRAMITE VIRTUAL</h3>
        <div class="icon">
            <img class="responsive-img" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhNim466X23SkUGAbQxblKm4qtsU36028SvzJK6GLCQbeSee5m8sNTOhm-4xo562NrxvXZIZn14dodxOscW7JjnAq8-YduRH8cNDRLts8j2o9_7HoXm660WK0pAHFHtaNEojoNG40qIkI1KSdAN1x4fEgS-WseTBraLGJ4egbsIbSL3dDLjekLuhmXgUag/s320/Logo%20Colta.png" alt="Icono">
        </div>
        <h1>Respuesta de Tramite</h1>
        <h4 style="text-align: justify;">Estimado(a) <b>' . utf8_encode($array_nombre[0]) . ' ' . utf8_encode($row1['doc_apepatremitente']) . ', </b><br><br>
            Es un gusto comunicarnos con usted, le saluda <a target="_blank"  style="text-decoration: none;"><b style="color:#0046ba">' . utf8_encode($razon) . '</b></a>, mediante este medio
            le enviamos informaci&oacute;n de su tramite.</h4><br>
            <table border="0" width="60%" cellspacing="0" cellpadding="5">
            <tr>
                <td width="20%" colspan="2"></td>
                <td width="60%" colspan="2" style="color:#9B0000;background-color:white;text-align:center;border: 2px solid black"><b>DATOS DEL TR&Aacute;MITE - FINALIZADO</b></td>
                <td width="20%" colspan="2"></td>
            </tr>
            <tr>
                <td width="20%" colspan="2"></td>
                <td width="22%" style="border-left: 2px solid black;border-bottom: 2px solid black;font-weight:bold">NRO SEGUIMIENTO: </td>
                <td width="38%" style="border-left: 2px solid black;border-bottom: 2px solid black;border-right: 2px solid black">' . $id_seguimiento . '</td>
                <td width="20%" colspan="2"></td>
            </tr>
            <tr>
                <td width="20%" colspan="2"></td>
                <td width="22%" style="border-left: 2px solid black;border-bottom: 2px solid black;font-weight:bold">TIPO DOCUMENTO: </td>
                <td width="38%" style="border-left: 2px solid black;border-bottom: 2px solid black;border-right: 2px solid black">' . utf8_encode($row1['tipodo_descripcion']) . '</td>
                <td width="20%" colspan="2"></td>
            </tr>
            <tr>
                <td width="20%" colspan="2"></td>
                <td width="22%" style="border-left: 2px solid black;border-bottom: 2px solid black;font-weight:bold">FINALIZO EN: </td>
                <td width="38%" style="border-left: 2px solid black;border-bottom: 2px solid black;border-right: 2px solid black">' . utf8_encode($row1['area_final']) . '</td>
                <td width="20%" colspan="2"></td>
            </tr>
            <tr>
                <td width="20%" colspan="2"></td>
                <td width="22%" style="border-left: 2px solid black;border-bottom: 2px solid black;font-weight:bold">RESPUESTA: </td>
                <td width="38%" style="border-left: 2px solid black;border-bottom: 2px solid black;border-right: 2px solid black">' . utf8_encode($row1['mov_descripcion_original']) . '</td>
                <td width="20%" colspan="2"></td>
            </tr>
            <tr>
                <td width="20%" colspan="2"></td>
                <td width="22%" style="border-left: 2px solid black;border-bottom: 2px solid black;font-weight:bold">ARCHIVO DE RESPUESTA: </td>
                <td width="38%" style="border-left: 2px solid black;border-bottom: 2px solid black;border-right: 2px solid black">';
    if ($row1['doc_archivo_respuesta'] != "") {
        $mensaje .= '<a style="font-weight:bold;text-decoration: none;" target="_blank" href="http' . (empty($_SERVER['HTTPS']) ? '' : 's') . '://' . $_SERVER['SERVER_NAME'] . '/programa/Vista/documento/descargar.php?file=' . $row1['doc_archivo_respuesta'] . '">DESCARGAR AQU&Iacute;</a>';
    } else {
        $mensaje .= '<b>NO SE ADJUNTO UN ARCHIVO DE RESPUESTA</b>';
    }
    $mensaje .= '
                </td>
                <td width="20%" colspan="2"></td>
            </tr>
            <tr>
                <td width="15%"></td>
                <td width="85%" colspan="5"><br>
                    Puede realizar el seguimiento de su tr&aacute;mite mediante el siguiente enlace: <a target="_blank" href="' . $_SERVER['HTTP_HOST'] . '/programa/seguimiento.php" style="font-weight:bold;text-decoration: none;">Clic Aqu&iacute;</a>
                </td>
            </tr>
           
        </table>
            
        <a class="button" href="' . $_SERVER['HTTP_HOST'] . '/programa/seguimiento.php" >SEGUIMIENTO</a>
        <div style="position: relative;">
            <table >
            <tr>
                <td width="17%"></td>
                <td width="45%" colspan="1" style="text-align:justify;font-size:12px;color:#757575;font-weight:bold"><br><br><br><br>
                ------------------------------------------------<br>
                Administraci&oacute;n de ' . utf8_encode($razon) . ' <br>
                N&#176; de Contacto: +' . $codigo . ' ' . $telefono . '<br>
                E-MAIL: ' . utf8_encode($email) . '
                </td>
            </tr>    
            </table>
            <img class="responsive-img" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiP_rquwd9NMvy1ddahLYeO6Z-6RF0kWqODR4nKHcLCt9MZ2XJFZKuugQtjcztvxMENbRplEwr9JUCpvVZXzBDLji8TSJgGGBcWsDiXvydzwtmQQbwtIa2GUz2EDyA5gnt-8jpyKH1XDMSRipYFXqlK1Sa2pKnWPY6GAsm4Y5bo1nhmbzjp8zb8GvTm1Bw/s16000/gad-pie%20pagina.png" alt="Pie de página" style="position: absolute; bottom: -15px; left: 0; width: 100%;">
        </div>
    </div>
</html>';
}

$to1 = $txtemail;
$from1 = $email;
$name1 = utf8_encode($razon);
$subj1 = 'Finalización del tramite: ' . $id_seguimiento;
$msg1 = $mensaje;
$smtp = $txt_smtp;
$contrasena = $txt_contrasena;
$emailG = $email;
$error = smtpmailer($to1, $from1, ($name1), $subj1, ($msg1), $smtp, $contrasena, $emailG);

$headers = 'MIME-Version: 1.0' . "\r\n";
$headers .= 'Content-type: text/html; charset=iso-8859-1' . "\r\n";
$headers .= 'From: ' . $name1 . ' <alex.kb71@gmail.com>' . "\r\n";
// mail($to1, $subj1, $msg1, $headers, '-falex.kb71@gmail.com');

echo $id_seguimiento;
