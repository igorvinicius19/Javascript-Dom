
// Seleciona os dois botões
const botaoVermelho = document.querySelector("#vermelho");
const botaoVerde = document.querySelector("#verde");

// Cria uma variável para controlar o botão vermelho
let vermelhoInvertido = false;

// Cria uma variável para controlar o botão verde
let verdeInvertido = false;

// Adiciona um evento de clique no botão vermelho
botaoVermelho.addEventListener("click", function() {

    // Verifica se o botão já está invertido
    if (vermelhoInvertido === false) {

        // Deixa o fundo branco e o texto vermelho
        botaoVermelho.style.backgroundColor = "white";
        botaoVermelho.style.color = "red";

        vermelhoInvertido = true;

    } else {

        // Restaura as cores originais
        botaoVermelho.style.backgroundColor = "red";
        botaoVermelho.style.color = "white";

        vermelhoInvertido = false;
    }
});

// Adiciona um evento de clique no botão verde
botaoVerde.addEventListener("click", function() {

    // Verifica se o botão já está invertido
    if (verdeInvertido === false) {

        // Deixa o fundo branco e o texto verde
        botaoVerde.style.backgroundColor = "white";
        botaoVerde.style.color = "green";

        verdeInvertido = true;

    } else {

        // Restaura as cores originais
        botaoVerde.style.backgroundColor = "green";
        botaoVerde.style.color = "white";

        verdeInvertido = false;
    }
});
