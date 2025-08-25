<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../PHPMailer/src/Exception.php';
require '../PHPMailer/src/PHPMailer.php';
require '../PHPMailer/src/SMTP.php';
require_once '../../modelo/modelo_usuario.php';
require '../documento/conexion.php';

if (isset($_POST['validacion'])) {
    $usuario = htmlspecialchars($_POST['usuario'], ENT_QUOTES, 'UTF-8');
    $clave = password_hash($_POST['clave'], PASSWORD_DEFAULT, ['cost' => 10]);
    $contraseña = htmlspecialchars($_POST['clave'], ENT_QUOTES, 'UTF-8');
    $empleado = htmlspecialchars($_POST['empleado'], ENT_QUOTES, 'UTF-8');
    $area = htmlspecialchars($_POST['area'], ENT_QUOTES, 'UTF-8');
    $rol = htmlspecialchars($_POST['rol'], ENT_QUOTES, 'UTF-8');
    $nombre_empleado = htmlspecialchars($_POST['nombre_empleado'], ENT_QUOTES, 'UTF-8');
    $email_des = htmlspecialchars($_POST['email'], ENT_QUOTES, 'UTF-8');

    $MC = new Modelo_usuario();
    $consulta = $MC->registrar_usuario($usuario, $clave, $empleado, $area, $rol);

    if ($consulta == 1) {
        echo '1';

        function smtpmailer($to, $from, $from_name, $subject, $smtp, $contrasena, $emailG, $usuario, $contraseña, $nombre_empleado)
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

                // Destinatarios
                $mail->setFrom($from, $from_name);
                $mail->addAddress($to);

                // Contenido
                $mail->isHTML(true);
                $mail->Subject = $subject;
                $mail->Body = '
                <!DOCTYPE html>
                    <html lang="es">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>Registro de Usuario</title>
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
                                margin: 0;
                                color: black;
                            }
                            p {
                                font-size: 18px;
                                margin: 0;
                            }
                            .logo {
                                font-size: 5px;
                                margin-top: 20px;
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
                    <body>
                        <div class="container">
                            <img class="responsive-img" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi9RNo0KE0CdL59xOkIOF3779QTPGOjqB6SYXxbUA2K95NAJUSfYjrV4wqLivZLj0e2PCeO8z-4FEh_jeH6VRAGUHbc5ra9OkcAKq5wL1BSf1RHp1ULY37oz5yyOw0uLd5_Yu5lXqJAHMkXntwgWqfgQSdZrWQbHg0XqQbo5_9HWBHQjg9Z2VM0kQAY_Sc/s16000/gad-encabezado.png" alt="Encabezado">
                            <h2>GAD MUNICIPAL DEL CANTÓN COLTA</h2>
                            <div class="icon">
                                <img class="responsive-img" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhNim466X23SkUGAbQxblKm4qtsU36028SvzJK6GLCQbeSee5m8sNTOhm-4xo562NrxvXZIZn14dodxOscW7JjnAq8-YduRH8cNDRLts8j2o9_7HoXm660WK0pAHFHtaNEojoNG40qIkI1KSdAN1x4fEgS-WseTBraLGJ4egbsIbSL3dDLjekLuhmXgUag/s320/Logo%20Colta.png" alt="Icono">
                            </div>
                            <h1>Nuevo Usuario</h1>
                            <h4>Estimado Señor(a): ' . htmlspecialchars($nombre_empleado, ENT_QUOTES, 'UTF-8') . ' le informamos que se ha creado un usuario para el sistema de trámite virtual del GAD MUNICIPAL DEL CANTÓN COLTA</h4>
                            <h2>Usuario: </h2>
                            <h4>' . htmlspecialchars($usuario, ENT_QUOTES, 'UTF-8') . ' </h4>
                            <h2>Contraseña: </h2>
                            <h4>' . htmlspecialchars($contraseña, ENT_QUOTES, 'UTF-8') . '</h4>
                            <a class="button" href="https://' . $_SERVER['SERVER_NAME'] . '/programa">Ingresar</a>
                            <img class="responsive-img" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiP_rquwd9NMvy1ddahLYeO6Z-6RF0kWqODR4nKHcLCt9MZ2XJFZKuugQtjcztvxMENbRplEwr9JUCpvVZXzBDLji8TSJgGGBcWsDiXvydzwtmQQbwtIa2GUz2EDyA5gnt-8jpyKH1XDMSRipYFXqlK1Sa2pKnWPY6GAsm4Y5bo1nhmbzjp8zb8GvTm1Bw/s16000/gad-pie%20pagina.png" alt="Pie de página">
                        </div>
                    </body>
                    </html>';
                $mail->AltBody = 'Nuevo Usuario: ' . $usuario . ' Contraseña: ' . $contraseña;

                $mail->send();
            } catch (Exception $e) {
                echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
            }
        }

        $query2 = "SELECT
            empresa.empresa_id,
            UPPER(empresa.emp_razon) AS emp_razon,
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
        $resultado2 = $mysqli->query($query2);
        $razon = "";
        $email_empre = "";
        $txt_smtp = "";
        $txt_contrasena = "";

        while ($row2 = $resultado2->fetch_assoc()) {
            $razon = $row2['emp_razon'];
            $email_empre = $row2['emp_email'];
            $txt_smtp = $row2['emp_smtp'];
            $txt_contrasena = $row2['emp_contrasena'];
        }

        $emailG = $email_empre;
        $nombre_emple = $nombre_empleado;
        $usuario_n = $usuario;
        $to1 = $email_des; // Corregido: usar la variable $email en lugar de $txtemail que no está definida
        $from1 = $emailG;
        $name1 = $razon;
        $subj1 = 'Nuevo registro de Usuario ';
        $smtp = $txt_smtp;
        $contrasena = $txt_contrasena;
        $contraseña_n = $contraseña;

        $error = smtpmailer($to1, $from1, $name1, $subj1, $smtp, $contrasena, $emailG, $usuario_n, $contraseña_n, $nombre_emple);
    } else {
        echo $consulta;
    }
} else {
    header('Location: ../../index.php');
}
?>
