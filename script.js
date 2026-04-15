// Usado parseInt para converte o número que o usuário digitar pra número inteiro
let numUm = parseInt(prompt("Digite um número inteiro"));

// isNaN usado para identificar se o valor armazenado na variável é ou não um número

if (isNaN(numUm)) {
    alert("Número inválido");
} else {

    // Usado "%" para pegar a sobra da divisão do numUm por 2
    // Usado dois iguais "==" para comparar comparar apenas o valor
    
    if (numUm % 2 == 0) {
        alert(`O ${numUm} é um número par`);
    } else {
        alert(`O ${numUm} é um número ímpar`);
    }
}