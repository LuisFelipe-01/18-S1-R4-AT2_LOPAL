let altura = Number(prompt("Digite sua altura atual em metros"));

if (isNaN(altura)) {
    alert("Valor inválido");

} else {
    if (altura >= 1.4) {
        alert("Você pode entrar no brinquedo");
    } else {
        alert("Você tem altura insuficiente");
    }
}