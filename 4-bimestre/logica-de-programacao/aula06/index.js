const prompt = require('prompt-sync')()

const quantidadeturnos = Number(prompt("Quanto turnos?:"))

let turnosacimadameta = 0 

for(let i = 1;i <= quantidadeturnos; i++){
    const pecas = Number(prompt('Pecas do turno ${i}:'))

    if( pecas > 15 ){
        turnosacimadameta++
    }
}

module.exports=
turnosacimadameta