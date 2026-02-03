// 10) DESAFIO FINAL
let x3 = 5;
let y3 = 10;

/*
x++ usa o valor 5 e depois incrementa para 6
--y decrementa antes, y passa a valer 9
5 * 9 = 45
45 / 2 = 22.5
9 % 3 = 0
Resultado final: 22.5
*/

let z = (x3++ * --y3) / 2 + (y3 % 3);

console.log("Valor final de z:", z);