function CalcularIMC() {


    //ENTRADA DE DADOS
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;


    //PROCESSAMENTO
    let imc = peso / (altura * altura);

    let classificacao = "";
    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
        }
        
        else if (imc >= 18.5 && imc < 25) {
        classificacao = "Peso normal";
         } 
         
         else if (imc >= 25 && imc < 30) {
        classificacao = "Sobrepeso";
         } 
         
         else {
        classificacao = "Obesidade";
         }

    //SAIDA
    document.getElementById("resultado").textContent = "Você se encontra: " + classificacao;

}