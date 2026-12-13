
// Seleciona o título do status
const status = document.getElementById("status");

// Seleciona o indicador luminoso
const indicador = document.getElementById("indicador");

// Seleciona os botões
const botaoLigar = document.getElementById("ligar");
const botaoDesligar = document.getElementById("desligar");
const botaoAlternar = document.getElementById("alternar");

// Variável para controlar o estado da máquina
let maquinaLigada = false;

// Função para ligar a máquina
function ligarMaquina() {

    // Atualiza o estado da máquina
    maquinaLigada = true;

    // Mostra a mensagem de máquina ligada
    status.textContent = "MÁQUINA LIGADA";

    // Muda o indicador para verde
    indicador.style.backgroundColor = "green";
}

// Função para desligar a máquina
function desligarMaquina() {

    // Atualiza o estado da máquina
    maquinaLigada = false;

    // Mostra a mensagem de máquina desligada
    status.textContent = "MÁQUINA DESLIGADA";

    // Muda o indicador para vermelho
    indicador.style.backgroundColor = "red";
}

// Função para alternar o estado da máquina
function alternarMaquina() {

    // Verifica se a máquina está ligada
    if (maquinaLigada === false) {

        // Se estiver desligada, liga a máquina
        ligarMaquina();

    } else {

        // Se estiver ligada, desliga a máquina
        desligarMaquina();
    }
}

// Eventos de clique dos botões
botaoLigar.addEventListener("click", ligarMaquina);
botaoDesligar.addEventListener("click", desligarMaquina);
botaoAlternar.addEventListener("click", alternarMaquina);
