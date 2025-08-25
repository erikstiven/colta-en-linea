function traer_chats(){
    //console.log("d");
    let idarea = $("#txtidarea_principal").val(); 
    $.ajax({
        url:'../controlador/chat/controlador_traer_chat.php',
        type:'POST',
        data:{
            idarea:idarea,
            validacion:''
        }
    })
    .done(function(resp){
        var data = JSON.parse(resp);
        if (data.length > 0) {
            var cadena = "";
            for (var i = 0; i < data.length; i++) {
                cadena += '<div class="col-md-12 form-group">'+
                            '<a class="btn btn-danger boton_chat" id="boton_'+data[i][0]+'" name="'+data[i][0]+"_"+data[i][1]+'" onclick="traer_mensajes(this)" style="width:100%;color:white;">'+
                              '<span class="float-right bg-green" style="border-radius: 5px; border: 1px solid black;">&nbsp;<span style="color:white" id="lb_'+data[i][0]+'">'+data[i][4]+'</span>&nbsp;</span>'+
                              '<i class="fa fa-envelope"></i> '+data[i][1]+
                            '</a>'+
                          '</div>';
            }
            $("#div_listado_chat").html(cadena);
        }
        else{
            var cadena = "";
            $("#div_listado_chat").html(cadena);
        }
    })
}
function traer_mensajes(control) {
    let data = control.name;
    let split = data.split("_");
    var iddesti = split[0];
    let nombre = split[1];
    
    $("#h_title").html(nombre);
    //alert(split[1]);
    //console.log("#lb_"+iddesti);
    $(".boton_chat").removeClass("boton_negro");
    $("#boton_"+iddesti).addClass("boton_negro");  
    $("#lb_"+iddesti).html("0");
    $("#txt_iddesti").val(iddesti);
    let idremi = $("#txtidarea_principal").val();
    clearInterval(iniciar_mensajes);
    $.ajax({
        url:'../controlador/chat/traer_mensajes.php',
        type:'POST',
        data:{
            idremi:idremi,
            iddest:iddesti,
            validacion:''
        }
    })
    .done(function(resp) {
        var data = JSON.parse(resp);
        if (data.length > 0) {
            var cadena = '';
            //$("#h_title").html(data[0][6]);
            document.getElementById('div_chat').style.display='block';
            for (var i = 0; i < data.length; i++) {
                if (data[i][8]!=null) {
                    if (data[i][0] == idremi) {
                    cadena +=  '<div class="col-md-2"></div> <div class="col-md-10 direct-chat-msg right">';
                    }else{
                    cadena +=  '<div class="col-md-10 direct-chat-msg ">';
                    }
                        cadena += '<div class="direct-chat-info clearfix" >'+
                                    '<span class="direct-chat-name pull-left">user: '+data[i][8]+'</span>'+
                                    '<span class="direct-chat-timestamp  float-right" style="font-size:12px"> '+data[i][3]+' '+data[i][4]+'</span>'+
                                  '</div>'+
                                   '<img class="direct-chat-img" src="img/user_1.jpg" alt="Message User Image">'+
                                   '<div class="direct-chat-text">'+data[i][2]+'</div>'+
                                '</div>';
                                if (data[i][0] != idremi) {
                                    cadena +=  '<div class="col-md-2"></div>';
                                }
                }
            }
            $("#div_mensajes").html(cadena);
            document.getElementById('final').scrollIntoView(true);
            $("#txt_mensaje").focus();
            actualizar_estate(idremi,iddesti);
            //setTimeout('iniciar_msj()', 10000);
            setInterval('traer_mensajes2()',30000);
            
        }else{
            //$("#h_title").html('d');
            //document.getElementById('div_chat').style.display='block';
            $("#div_mensajes").html('');
            //setTimeout('iniciar_msj()', 5000);
        }

    })
}
function traer_mensajes2() {
    var iddesti = $("#txt_iddesti").val();
    let idremi  = $("#txtidarea_principal").val();
    $.ajax({
        url:'../controlador/chat/traer_mensajes.php',
        type:'POST',
        data:{
            idremi:idremi,
            iddest:iddesti,
            validacion:''
        }
    })
    .done(function(resp) {
        var data = JSON.parse(resp);
        if (data.length > 0) {
            var cadena = '';
            //$("#h_title").html(data[0][6]);
            document.getElementById('div_chat').style.display='block';
            for (var i = 0; i < data.length; i++) {
                if (data[i][8]!=null) {
                    if (data[i][0] == idremi) {
                    cadena +=  '<div class="col-md-2"></div> <div class="col-md-10 direct-chat-msg right">';
                    }else{
                    cadena +=  '<div class="col-md-10 direct-chat-msg ">';
                    }
                        cadena += '<div class="direct-chat-info clearfix" >'+
                                    '<span class="direct-chat-name pull-left">user: '+data[i][8]+'</span>'+
                                    '<span class="direct-chat-timestamp  float-right" style="font-size:12px"> '+data[i][3]+' '+data[i][4]+'</span>'+
                                  '</div>'+
                                   '<img class="direct-chat-img" src="img/user_1.jpg" alt="Message User Image">'+
                                   '<div class="direct-chat-text">'+data[i][2]+'</div>'+
                                '</div>';
                                if (data[i][0] != idremi) {
                                    cadena +=  '<div class="col-md-2"></div>';
                                }
                }
            }
            $("#div_mensajes").html(cadena);
            document.getElementById('final').scrollIntoView(true);
            $("#txt_mensaje").focus();
            actualizar_estate(idremi,iddesti);
            //iniciar_mensajes = setTimeout('traer_mensajes2()', 10000);
        }else{
            //$("#h_title").html('d');
            //document.getElementById('div_chat').style.display='block';
            $("#div_mensajes").html('');
            //iniciar_mensajes = setTimeout('traer_mensajes2()', 10000);
        }

    })
}
function cerrar() {
    $("#txt_iddesti").val("");
    clearInterval(iniciar_mensajes);
}
function iniciar_msj() {
    //iniciar_mensajes = setInterval('traer_mensajes2()',5000);
}
function actualizar_estate(idremi,iddest) {
    $.ajax({
        url:'../controlador/chat/controlador_actualizar_estate.php',
        type:'POST',
        data:{
            idremi:idremi,
            iddest:iddest,
            validacion:''
        }
    })
    .done(function(resp) {
        
    })
}
function registrar_mensaje() {
    let iddest = $("#txt_iddesti").val();
    let idremi = $("#txtidarea_principal").val();
    let idusua = $("#txtidusuario_principal_usuario").val();
    let mensaje = $("#txt_mensaje").val();
    if (mensaje.length==0) {
        $("#txt_mensaje").focus();
        return Swal.fire("Ingrese un mensaje","","warning");
    }
    $.ajax({
        url:'../controlador/chat/controlador_registrar_mensaje.php',
        type:'POST',
        data:{
            idremi:idremi,
            iddest:iddest,
            idusuario:idusua,
            mensaje:mensaje,
            validacion:''
        }
    })
    .done(function(resp) {
        if (resp>0) {
            let nom_usuario = $("#txtnombre_principal_usuario").val();
            let today = new Date();
            let day   = today.getDate();
            let month = today.getMonth() + 1;
            let year  = today.getFullYear();
            let mes   = '';
            if (month==1) {mes='Ene';}
            if (month==2) {mes='Feb';}
            if (month==3) {mes='Mar';}
            if (month==4) {mes='Abr';}
            if (month==5) {mes='May';}
            if (month==6) {mes='Jun';}
            if (month==7) {mes='Jul';}
            if (month==8) {mes='Ago';}
            if (month==9) {mes='Sep';}
            if (month==10) {mes='Oct';}
            if (month==11) {mes='Nov';}
            if (month==12) {mes='Doc';}
            let minuto = today.getMinutes() < 10 ? '0'+today.getMinutes() : today.getMinutes();
            let segundo = today.getSeconds() < 10 ? '0'+today.getSeconds() : today.getSeconds();
            let formato = today.getHours() >= 12 ? 'PM' : 'AM';
            let horas  = today.getHours() % 12;
            horas = horas ? horas : 12; 
            let hora = horas + ':' + minuto + ':' + segundo + ' ' + formato;
            let fecha = day+" "+mes+" " +year+" " +hora;

            let cadena = '';
            cadena +=  '<div class="col-md-2"></div> <div class="col-md-10 direct-chat-msg right">';
               cadena += '<div class="direct-chat-info clearfix" >'+
                            '<span class="direct-chat-name pull-left">user: '+nom_usuario+'</span>'+
                            '<span class="direct-chat-timestamp  float-right" style="font-size:12px"> '+fecha+'</span>'+
                          '</div>'+
                           '<img class="direct-chat-img" src="img/user_1.jpg" alt="Message User Image">'+
                           '<div class="direct-chat-text">'+mensaje+'</div>'+
                        '</div>';        
            $("#div_mensajes").append(cadena);
            $("#txt_mensaje").val("");
            $("#txt_mensaje").focus();
            document.getElementById('final').scrollIntoView(true);
        }
    })
}

