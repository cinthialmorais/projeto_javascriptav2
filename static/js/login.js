document
.getElementById("formLogin")
.addEventListener("submit", function(event){

    event.preventDefault();

    var email =
    document.getElementById("email").value;

    var senha =
    document.getElementById("senha").value;

    var objLoginSenha = {

        email: email,
        senha: senha
    };

    var usuarioValido =
    validarUsuario(objLoginSenha);

    if(usuarioValido == true){

        window.location.href = "/mensagens";

    }else{

        alert("E-mail e Senha inválidos!");
    }

});