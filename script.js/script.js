function calcularNivel(vitorias) {
    if (vitorias < 10) return "Ferro";
    if (vitorias <= 20) return "Bronze";
    if (vitorias <= 50) return "Prata";
    if (vitorias <= 80) return "Ouro";
    if (vitorias <= 90) return "Diamante";
    if (vitorias <= 100) return "Lendário";
    return "Imortal";
}

function calcular() {
    let vitorias = Number(document.getElementById("vitorias").value);
    let derrotas = Number(document.getElementById("derrotas").value);

    if (Number.isNaN(vitorias)) vitorias = 0;
    if (Number.isNaN(derrotas)) derrotas = 0;

    let saldo = vitorias - derrotas;
    let nivel = calcularNivel(vitorias);

    document.getElementById("resultado").textContent =
        `O Herói tem saldo de ${saldo} e está no nível ${nivel}`;
}
