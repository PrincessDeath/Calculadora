const visor = document.getElementById('txtVisor');
const botoes = document.getElementById('botoes');

botoes.addEventListener('click', (event) => {
    if (!event.target.classList.contains('botao')) return;

    const valor = event.target.innerText;

    if(visor.value === 'Error') {
        visor.value = '';
    }

    if(valor === 'C') {
        visor.value = '';
        return;
    }

    if(valor === '=') {
        if(visor.value === '') return;
        calcular();
        return;
    }

    if(valor === 'X') {
        visor.value += '*';
        return;
    }

    if(valor === ',') {
        visor.value += '.';
        return;
    }

    if(valor === '()') {
        const texto = visor.value;
        const ultimo = texto.slice(-1);

        const operadores = ['+', '-', '*', '/','('];
        const numeros = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

        const aberto = (texto.match(/\(/g) || []).length;
        const fechado = (texto.match(/\)/g) || []).length;

        if(texto === '' || operadores.includes(ultimo) || aberto === fechado) {
            visor.value += '(';
        } else if((numeros.includes(ultimo) || ultimo === ')') && aberto > fechado) {
            visor.value += ')';
        }
        return;
    }

    const ultimo = visor.value.slice(-1);
    const operadores = ['+', '-', '*', '/'];

    if(operadores.includes(valor) && operadores.includes(ultimo)) {
        return;
    }

    visor.value += valor;
});

function calcular() {
    try {
        const resultado = eval(visor.value);
      
        if(resultado === Infinity || isNaN(resultado)) {
            visor.value = 'Erro';
        } else {
            visor.value = resultado;
        }
    } catch (error) {
        visor.value = 'Erro';
    }   
}
