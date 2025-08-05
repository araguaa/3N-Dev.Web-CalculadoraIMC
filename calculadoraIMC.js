function calculadoraIMC(peso, altura){
    const imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5){
        classificacao = "Abaixo o peso"
    }
    else if (imc < 24.9){
        classificacao = "Peso normal"
    }
    else if (imc < 29.9){
        classificacao = "Sobrepeso"
    }
    else if (imc < 34.9){
        classificacao = "Obesidade grau I"
    }
    else if (imc < 39.9){
        classificacao = "Obesidade grau II"
    }
    else{
        classificacao = "Obesiddade grau III"
    }

    console.log("Valor do IMC:", imc, "\nClassiicação de IMC:",classificacao)
}

calculadoraIMC(125, 1.91)