function exercicio1(){

    let numero = Number(prompt("Digite um número:"));

    if(numero % 2 === 0){

        alert("O número é PAR");

    }else{

        alert("O número é ÍMPAR");

    }

}


function exercicio2(){

    let numero = Number(prompt("Digite um número:"));

    let resultado = "";

    for(let i = 1; i <= 10; i++){

        resultado += numero + " x " + i + " = " + (numero * i) + "\n";

    }

    alert(resultado);

}


function exercicio3(){

    let idade = Number(prompt("Digite sua idade:"));

    if(idade <= 12){

        alert("Criança");

    }else if(idade <= 17){

        alert("Adolescente");

    }else if(idade <= 59){

        alert("Adulto");

    }else{

        alert("Idoso");

    }

}


function exercicio4(){

    let nota = Number(prompt("Digite a nota:"));

    if(nota >= 7){

        alert("Aprovado");

    }else if(nota >= 5){

        alert("Recuperação");

    }else{

        alert("Reprovado");

    }

}


function exercicio5(){

    let num1 = Number(prompt("Digite o primeiro número:"));
    let num2 = Number(prompt("Digite o segundo número:"));

    if(num1 > num2){

        alert("O maior número é " + num1);

    }else if(num2 > num1){

        alert("O maior número é " + num2);

    }else{

        alert("Os números são iguais");

    }

}


function exercicio6(){

    let resultado = "";

    for(let i = 1; i <= 50; i++){

        if(i % 2 === 0){

            resultado += i + "\n";

        }

    }

    alert(resultado);

}


function exercicio7(){

    let soma = 0;

    for(let i = 1; i <= 5; i++){

        let numero = Number(prompt("Digite o " + i + "º número:"));

        soma += numero;

    }

    let media = soma / 5;

    alert("A média é: " + media.toFixed(2));

}


function exercicio8(){

    let palavra = prompt("Digite uma palavra:");

    let contador = 0;

    for(let letra of palavra.toLowerCase()){

        if(
            letra === "a" ||
            letra === "e" ||
            letra === "i" ||
            letra === "o" ||
            letra === "u"
        ){
            contador++;
        }

    }

    alert("Quantidade de vogais: " + contador);

}


function exercicio9(){

    let resultado = "";

    for(let numero = 2; numero <= 100; numero++){

        let primo = true;

        for(let i = 2; i < numero; i++){

            if(numero % i === 0){

                primo = false;
                break;

            }

        }

        if(primo){

            resultado += numero + "\n";

        }

    }

    alert(resultado);

}


function exercicio10(){

    let palavra = prompt("Digite uma palavra:");

    let invertida = palavra
        .split("")
        .reverse()
        .join("");

    alert("Palavra invertida: " + invertida);

}


function exercicio11(){

    const cotacao = 5.50;

    let reais = Number(prompt("Digite o valor em reais:"));

    let dolares = reais / cotacao;

    alert(
        "Valor em dólar: $" + dolares.toFixed(2)
    );

}


function exercicio12(){

    let limite = Number(prompt("Digite um número:"));

    let a = 0;
    let b = 1;

    let resultado = "0\n1\n";

    while(true){

        let proximo = a + b;

        if(proximo > limite){
            break;
        }

        resultado += proximo + "\n";

        a = b;
        b = proximo;

    }

    alert(resultado);

}