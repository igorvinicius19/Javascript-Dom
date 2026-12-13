// Seleciona o título da página pelo ID
const titulo = document.getElementById("titulo");

// Seleciona o botão pelo ID
const botao = document.getElementById("botao");

// Cria a função que altera o título
function alterarTitulo() {

    // Altera o texto do título
    titulo.textContent = "Estou aprendendo DOM!";
}

// Executa a função quando o botão for clicado
botao.addEventListener("click", alterarTitulo);