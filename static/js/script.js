$("#formContato").submit(function(event){

    // Impede atualizar página
    event.preventDefault();

    // Obtém dados
    var nome = $("#nome").val();

    var email = $("#email").val();

    var mensagemTexto = $("#mensagem").val();

    // Cria objeto
    var mensagem = {

        nome: nome,

        email: email,

        mensagem: mensagemTexto
    };

    // Salva mensagem
    inserirMensagem(mensagem);

    // Mensagem sucesso
    alert("Mensagem enviada!");

    // Limpa formulário
    $("#nome").val("");

    $("#email").val("");

    $("#mensagem").val("");
});