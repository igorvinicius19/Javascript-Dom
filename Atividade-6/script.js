
// Seleciona a caixa
const caixa = document.getElementById("caixa");

// Seleciona os botões
const botaoAzul = document.getElementById("azul");
const botaoVerde = document.getElementById("verde");
const botaoVermelho = document.getElementById("vermelho");
const botaoRestaurar = document.getElementById("restaurar");

// Seleciona o parágrafo de status
const status = document.getElementById("status");

// Função para selecionar a cor azul
function selecionarAzul() {
    caixa.style.backgroundColor = "blue";
    status.textContent = "Cor selecionada: Azul";
}

// Função para selecionar a cor verde
function selecionarVerde() {
    caixa.style.backgroundColor = "green";
    status.textContent = "Cor selecionada: Verde";
}

// Função para selecionar a cor vermelha
function selecionarVermelho() {
    caixa.style.backgroundColor = "red";
    status.textContent = "Cor selecionada: Vermelho";
}

// Função para restaurar a cor original
function restaurar() {
    caixa.style.backgroundColor = "gray";
    status.textContent = "Nenhuma cor selecionada";
}

// Eventos de clique dos botões
botaoAzul.addEventListener("click", selecionarAzul);
botaoVerde.addEventListener("click", selecionarVerde);
botaoVermelho.addEventListener("click", selecionarVermelho);
botaoRestaurar.addEventListener("click", restaurar);
