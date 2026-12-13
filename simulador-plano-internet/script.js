

// Seleciona os campos e elementos da página
const nome = document.getElementById("nome");
const plano = document.getElementById("plano");
const servico = document.getElementById("servico");
const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

// Evento para simular a contratação
formulario.addEventListener("submit", function(event) {

    // Impede que a página seja atualizada
    event.preventDefault();

    // Captura os valores informados pelo usuário
    const nomeCliente = nome.value.trim();
    const valorPlano = plano.value;
    const valorServico = servico.value;

    // Verifica se todos os campos foram preenchidos
    if (nomeCliente === "" || valorPlano === "" || valorServico === "") {

        // Exibe mensagem de erro em vermelho
        resultado.style.color = "red";
        resultado.textContent = "Erro: preencha todos os campos!";

    } else {

        // Converte os valores para números
        const precoPlano = Number(valorPlano);
        const precoServico = Number(valorServico);

        // Calcula o valor mensal total
        const total = precoPlano + precoServico;

        // Identifica os nomes selecionados
        const nomePlano = plano.options[plano.selectedIndex].text;
        const nomeServico = servico.options[servico.selectedIndex].text;

        // Exibe mensagem de sucesso em verde
        resultado.style.color = "green";

        // Apresenta o resumo da contratação
        resultado.textContent =
            "CONTRATAÇÃO REALIZADA COM SUCESSO!\n\n" +
            "Cliente: " + nomeCliente + "\n" +
            "Plano: " + nomePlano + "\n" +
            "Serviço adicional: " + nomeServico + "\n" +
            "Valor do plano: R$ " + precoPlano.toFixed(2) + "\n" +
            "Valor do serviço: R$ " + precoServico.toFixed(2) + "\n" +
            "Valor mensal total: R$ " + total.toFixed(2);
    }
});

// Evento para limpar o formulário
formulario.addEventListener("reset", function() {

    // Remove as informações apresentadas no resultado
    resultado.textContent = "";

    // Limpa a cor da mensagem
    resultado.style.color = "";

});
