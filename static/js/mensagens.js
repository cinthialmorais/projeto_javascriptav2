var mensagens = obterMensagens();

var tbody =
document.querySelector("#tabelaMensagens tbody");

mensagens.forEach(function(msg){

    var linha = document.createElement("tr");

    linha.innerHTML = `

        <td>${msg.nome}</td>

        <td>${msg.email}</td>

        <td>${msg.mensagem}</td>

    `;

    tbody.appendChild(linha);

});