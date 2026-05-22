
// 01 | Selecionar e alterar parágrafos

const paragrafos = document.querySelectorAll(".atv1");

paragrafos.forEach((paragrafo) => {
    paragrafo.style.color = "darkblue";
});


// 02 | Botão "Que horas são?"

const botao = document.querySelector("#btn-hora");
const paragrafoHora = document.querySelector("#resultado-hora");

function exibirHoraAtual() {
    const agora = new Date();
    const horaFormatada = agora.toLocaleTimeString("pt-BR");
    paragrafoHora.textContent = `Hora atual: ${horaFormatada}`;
    console.log(horaFormatada);
}

botao.addEventListener("click", exibirHoraAtual);



// 03 | Input em tempo real

const inputTexto = document.querySelector("#campo-texto");
const paragrafoResultado = document.querySelector("#resultado");

inputTexto.addEventListener("input", () => {
    paragrafoResultado.textContent = inputTexto.value;
});



// 04 | Arrow function saudar(nome)

const saudar = (nome) => `Olá, ${nome.toUpperCase()}!`;

document.querySelector("#teste-1").textContent = saudar("ana");
document.querySelector("#teste-2").textContent = saudar("carlos");
document.querySelector("#teste-3").textContent = saudar("beatriz");

// 05 | Lista de frutas em CSV

const frutas = ["maçã", "banana", "uva"];
const resultadoCSV = frutas.join(", ");

const paragrafoSaida = document.querySelector("#saida");
paragrafoSaida.textContent = resultadoCSV;



// 06 | Mini calculadora de 4 operações

const n1 = document.querySelector("#num1");
const n2 = document.querySelector("#num2");
const resultadoCalc = document.querySelector("#resultado-calc");


const executarOperacao = (operacao) => {
    const valor1 = parseFloat(n1.value) || 0;
    const valor2 = parseFloat(n2.value) || 0;
    resultadoCalc.textContent = `Resultado: ${operacao(valor1, valor2)}`;
};

document.querySelector("#btn-somar").addEventListener("click", () => executarOperacao((a, b) => a + b));
document.querySelector("#btn-subtrair").addEventListener("click", () => executarOperacao((a, b) => a - b));
document.querySelector("#btn-multiplicar").addEventListener("click", () => executarOperacao((a, b) => a * b));
document.querySelector("#btn-dividir").addEventListener("click", () => executarOperacao((a, b) => b !== 0 ? a / b : "Erro (Divisão por 0)"));



// 07 | Validação de campos vazios

const val1 = document.querySelector("#val1");
const val2 = document.querySelector("#val2");
const resultadoValidacao = document.querySelector("#resultado-validacao");

document.querySelector("#btn-calcular-validacao").addEventListener("click", () => {

    if (val1.value.trim() === "" || val2.value.trim() === "") {
        resultadoValidacao.textContent = "Por favor, preencha ambos os campos.";
    } else {
        const soma = parseFloat(val1.value) + parseFloat(val2.value);
        resultadoValidacao.textContent = `Resultado da Soma: ${soma}`;
    }
});



// 08 | Arrow function: maior número


const maior = (a, b) => a === b ? "Empate" : (a > b ? a : b);


console.log("--- Testes do Exercício 08 (Maior Número) ---");
console.log("Par (5, 10):", maior(5, 10));      
console.log("Par (20, 8):", maior(20, 8));      
console.log("Par (7, 7):", maior(7, 7));        
console.log("Par (-3, -1):", maior(-3, -1));   
console.log("Par (0, 15):", maior(0, 15));      



// 09 | Formulário com preventDefault

const formulario = document.querySelector("#meu-formulario");

formulario.addEventListener("submit", (evento) => {
    
    evento.preventDefault();
    
    const nome = document.querySelector("#form-nome").value;
    const email = document.querySelector("#form-email").value;
 
    const dadosUsuario = { nome, email };
    console.log("Dados do Formulário Enviados:", dadosUsuario);
});



// 10 | Calculadora de Horas e Cursos (Integração Total)

const calcHoras = document.querySelector("#calc-horas");
const calcValor = document.querySelector("#calc-valor");
const calcCursos = document.querySelector("#calc-cursos");
const resultadoFinal10 = document.querySelector("#resultado-final-10");

document.querySelector("#btn-calcular-tudo").addEventListener("click", () => {
    let formularioValido = true;
    const campos = [calcHoras, calcValor, calcCursos];
    
    
    campos.forEach(campo => {
        if (campo.value.trim() === "" || parseFloat(campo.value) <= 0) {
            campo.style.border = "2px solid red"; 
            formularioValido = false;
        } else {
            campo.style.border = ""; 
        }
    });

    if (!formularioValido) {
        resultadoFinal10.textContent = "Por favor, preencha todos os campos com valores válidos.";
        return;
    }

    
    const totalSemanasNoMes = 4;
    const calculoTotal = parseFloat(calcHoras.value) * totalSemanasNoMes * parseFloat(calcValor.value) * parseFloat(calcCursos.value);
    

    const formatadorMoeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
    
    resultadoFinal10.textContent = `O valor total estimado do investimento é: ${formatadorMoeda.format(calculoTotal)}`;
});