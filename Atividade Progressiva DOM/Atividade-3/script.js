
// Seleciona o campo de nome
const nome = document.getElementById("nome");

// Seleciona o botão Mostrar
const botaoMostrar = document.getElementById("mostrar");

// Seleciona o botão Limpar
const botaoLimpar = document.getElementById("limpar");

// Seleciona o parágrafo do resultado
const resultado = document.getElementById("resultado");

// Função para mostrar o nome do aluno
function mostrarNome() {

    // Captura o nome digitado
    const nomeDigitado = nome.value;

    // Exibe o nome no parágrafo
    resultado.textContent = "Aluno: " + nomeDigitado;
}

// Função para limpar o campo e o resultado
function limparNome() {

    // Apaga o nome digitado
    nome.value = "";

    // Apaga a mensagem exibida
    resultado.textContent = "";
}

// Executa a função ao clicar em Mostrar
botaoMostrar.addEventListener("click", mostrarNome);

// Executa a função ao clicar em Limpar
botaoLimpar.addEventListener("click", limparNome);
