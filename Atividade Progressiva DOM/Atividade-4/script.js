
// Seleciona o parágrafo da mensagem
const mensagem = document.getElementById("mensagem");

// Seleciona o botão
const botao = document.getElementById("alternar");

// Variável para controlar se o texto está visível
let textoVisivel = true;

// Adiciona um evento de clique no botão
botao.addEventListener("click", function() {

    // Verifica se o texto está visível
    if (textoVisivel === true) {

        // Esconde o parágrafo
        mensagem.style.display = "none";

        // Altera o texto do botão
        botao.textContent = "Mostrar";

        // Atualiza o estado do texto
        textoVisivel = false;

    } else {

        // Mostra novamente o parágrafo
        mensagem.style.display = "block";

        // Altera o texto do botão
        botao.textContent = "Esconder";

        // Atualiza o estado do texto
        textoVisivel = true;
    }
});
