const prompt = require('prompt-sync')()

const dias = Number(prompt("Quantos dias?:"))

let totalproduzido = 0

for(let dia = 1;dia <= dias;dia ++){
    const producao = Number(prompt("Producao do dia ${dia}:"))

    totalproduzido = totalproduzido + producao
}

module.exports=
totalproduzido