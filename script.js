let valorUm = Number(prompt("Digite o valor da sua compra:"));
let desconto = valorUm * (2 / 100);
let cashback = valorUm * (2 / 100);
let valorFinal = valorUm - desconto

if (isNaN(valorUm)) {
    alert("Valor inválido");
} else {
    if (valorUm >= 150) {

        // Usado "to.Fixed" para fazer o arredondamento dos valores

        alert(`Você terá um desconto de ${desconto.toFixed(2)} e o valor final da sua compra será de ${valorFinal.toFixed(2)}`);
    } else {
        alert(`Você terá um cashback de ${cashback.toFixed(2)} e o valor que você ira pagar será de ${valorUm.toFixed(2)}`);
    }
}