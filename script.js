function calcularMedia() {
    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);

let media = (nota1 + nota2) / 2;
let situacao = " ";

if (media <=4.5){
    situacao = 'Aluno reprovado';
} else if (media <=6.5){
    situacao = 'Aluno em recuperação';
} else if (media <=10){
    situacao = 'Aluno aprovado';
} else {
    situacao = 'Nota inválida';
}

document.getElementById("resultado").innerHTML =
    "Média: " + media.toFixed(2) + "<br>Situacao: " + situacao;

}