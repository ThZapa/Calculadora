const resposta = document.getElementById("resposta");
const ligaDesliga = document.getElementById("ligaDesliga");
const limparNumeros = document.getElementById("limparConta");
const botaoIgual = document.getElementById("igual");
const botaoLimpaHistorico = document.getElementById("limparTudo");
const botaoHistorico = document.getElementById("historico");
const maxNumeros = 18;

let numerosInseridos = 0;
let powerOn = false;
let historicoContas = [];
let numeroAtual = 0;
let operacao = "";
let contasFeitas = 0;
let esperaClicar = false;
let valorAcumulado = null;

ligaDesliga.onclick = function () {
    if (powerOn) {
        powerOn = false;
        resposta.textContent = "Desligado";
        ligaDesliga.textContent = "Ligar";
        tocarBeep();
        resetarCalculadora();
        return;
    }
    tocarBeep();
    powerOn = true;
    resposta.textContent = "0";
    ligaDesliga.textContent = "Desligar";
}

function addNumero(pos) {
    if (!powerOn) return;
    if (esperaClicar || resposta.textContent === "0") {
        resposta.textContent = "";
        esperaClicar = false;
    }
    if (numerosInseridos == maxNumeros) return;
    resposta.textContent += pos;
    numerosInseridos += 1;

}

function fazOperacoes(proxOperacao) {
    numeroAtual = Number(resposta.textContent);
    if(String(numeroAtual).length >= (maxNumeros - 2) || resposta.textContent === "Número muito grande"){
        resposta.textContent = "Número muito grande";
        numeroAtual = 0;
        numerosInseridos = 0;
        valorAcumulado = null;
        return;
    }
    if (!powerOn || resposta.textContent === "" || resposta.textContent === "Desligado") return;
    
    
    if (valorAcumulado === null) {
        valorAcumulado = numeroAtual;
    } 
    else if (operacao !== "") {
        if (operacao == '+') valorAcumulado += numeroAtual;
        else if (operacao == '-') valorAcumulado -= numeroAtual;
        else if (operacao == '*') valorAcumulado *= numeroAtual;
        else if (operacao == '/') {
            if (numeroAtual == 0) {
                resposta.textContent = "Não é possível dividir por 0";
                resetarCalculadora();
                return;
            }
            valorAcumulado /= numeroAtual;
        }
    }
    

    resposta.textContent = valorAcumulado;
    
    operacao = proxOperacao;
    
    
    numerosInseridos = 0;
    esperaClicar = true; 
}

botaoIgual.onclick = function () {
    if (!powerOn || operacao === "" || esperaClicar) return;

    numeroAtual = Number(resposta.textContent);

    if (operacao == '+') valorAcumulado += numeroAtual;
    else if (operacao == '-') valorAcumulado -= numeroAtual;
    else if (operacao == '*') valorAcumulado *= numeroAtual;
    else if (operacao == '/') {
        if (numeroAtual == 0) {
            resposta.textContent = "Não é possível dividir por 0";
            resetarCalculadora();
            return;
        }
        valorAcumulado /= numeroAtual;
        valorAcumulado = Number(valorAcumulado.toFixed(2)); // Limita casas decimais na divisão
    }

    resposta.textContent = valorAcumulado;

    historicoContas.push(valorAcumulado);
    contasFeitas += 1;

    operacao = "";
    valorAcumulado = null;
    numerosInseridos = 0;
    esperaClicar = true;
}

limparNumeros.onclick = function () {
    if (!powerOn) return;
    resposta.textContent = "0";
    numerosInseridos = 0;
}

botaoLimpaHistorico.onclick = function () {
    if (!powerOn) return;
    historicoContas = [];
    contasFeitas = 0;
    resetarCalculadora();
    resposta.textContent = "0";
}

botaoHistorico.onclick = function() {
    if (!powerOn || historicoContas.length == 0) return;
    resposta.textContent = historicoContas.join("   ");
    esperaClicar = true;
}

function resetarCalculadora() {
    valorAcumulado = null;
    numeroAtual = 0;
    operacao = "";
    numerosInseridos = 0;
    esperaClicar = false;
}

function tocarBeep() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.type = "sawtooth";
    oscillator.frequency.setValueAtTime(1800, audioCtx.currentTime);

    oscillator.start();
    setTimeout(() => {
        oscillator.stop();
        audioCtx.close();
    }, 200);
}