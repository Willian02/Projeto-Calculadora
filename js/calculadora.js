let telaDisplay = document.getElementById('display-texto');

let primeiroNumero = '';
let segundoNumero = '';
let metodo = '';

let etapa = 0;
let resultado = ''; 

function limpar() {
    primeiroNumero = '';
    segundoNumero = '';
    metodo = '';
    resultado = '';
    etapa = 0;
    atualizarDisplay();
}

function clicou(n) {
    if (etapa === 2) {
        limpar();
    }

    if (etapa === 0) {
        primeiroNumero += n;
    } else if (etapa === 1) {
        segundoNumero += n;
    }
    atualizarDisplay();
}

function operacao(n) {
    if (etapa === 2) {
        primeiroNumero = resultado.toString();
        segundoNumero = '';
        resultado = '';
        etapa = 1;
        metodo = n;
        atualizarDisplay();
        return;
    }
    
    if (primeiroNumero !== '') {
        metodo = n;
        etapa = 1;
        atualizarDisplay();
    }
}

function calcular() {
    if (primeiroNumero === '' || segundoNumero === '' || metodo === '') {
        return;
    }

    let x = parseFloat(primeiroNumero);
    let y = parseFloat(segundoNumero);

    switch (metodo) {
        case '+':
            resultado = x + y;
            break;
        case '-':
            resultado = x - y;
            break;
        case '÷':
            if (y === 0) { 
                alert("Erro: Divisão por zero!");
                limpar();
                return;
            }
            resultado = x / y;
            break;
        case 'X':
            resultado = x * y;
            break;
    }

    etapa = 2;
    atualizarDisplay();
}

function atualizarDisplay() {
    if (etapa === 0) {
        telaDisplay.innerText = primeiroNumero || '0'; 
    } else if (etapa === 1) {
        telaDisplay.innerText = `${primeiroNumero} ${metodo} ${segundoNumero}`;
    } else if (etapa === 2) {
        telaDisplay.innerText = resultado;
    }
}

limpar();