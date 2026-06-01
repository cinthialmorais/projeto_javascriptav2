function inserirMensagem(mensagem){

    // Obtém mensagens
    var mensagens =
    JSON.parse(localStorage.getItem("mensagens")) || [];

    // Adiciona nova
    mensagens.push(mensagem);

    // Salva no localStorage
    localStorage.setItem(
        "mensagens",
        JSON.stringify(mensagens)
    );
}

function obterMensagens(){

    return JSON.parse(
        localStorage.getItem("mensagens")
    ) || [];
}

// NOVA FUNÇÃO
function validarUsuario(objLoginSenha){

    if(
        objLoginSenha.email == "admin@admin.com" &&
        objLoginSenha.senha == "1234"
    ){

        return true;

    }else{

        return false;
    }
}