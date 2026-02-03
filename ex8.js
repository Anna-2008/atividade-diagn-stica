// 8) PRECEDÊNCIA DE OPERADORES
let resultado = 10 + 5 * 2 > 20 && !false;

/*
Ordem de execução:
5 * 2 = 10
10 + 10 = 20
20 > 20 = false
!false = true
false && true = false
*/

console.log("Resultado:", resultado);