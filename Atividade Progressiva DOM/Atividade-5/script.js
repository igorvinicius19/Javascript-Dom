
// Cria uma variável para armazenar a contagem
let contador = 0;

// Seleciona o título que mostra o número
const numero = document.getElementById("numero");

// Seleciona o botão Adicionar
const botaoAdicionar = document.getElementById("adicionar");

// Seleciona o botão Zerar
const botaoZerar = document.getElementById("zerar");

// Função para adicionar um clique
function adicionarClique() {

    // Aumenta o contador em 1
    contador++;

    // Atualiza o número mostrado na página
    numero.textContent = contador;
}

// Função para zerar a contagem
function zerarContagem() {

    // Retorna o contador para zero
    contador = 0;

    // Atualiza o número mostrado na página
    numero.textContent = contador;
}

// Executa a função ao clicar em Adicionar
botaoAdicionar.addEventListener("click", adicionarClique);

// Executa a função ao clicar em Zerar
botaoZerar.addEventListener("click", zerarContagem);
