/**
 * Función que suma dos números
 * @param {number} a - Primer número a sumar
 * @param {number} b - Segundo número a sumar
 * @returns {number} - Resultado de la suma
 */
function suma(a, b) {
    return a + b;
}

// Ejemplos de uso
console.log("Suma de 5 + 3 =", suma(5, 3)); // Resultado: 8
console.log("Suma de 10 + 20 =", suma(10, 20)); // Resultado: 30
console.log("Suma de -5 + 8 =", suma(-5, 8)); // Resultado: 3

// También puedes usar la función con variables
let numero1 = 15;
let numero2 = 25;
let resultado = suma(numero1, numero2);
console.log(`La suma de ${numero1} + ${numero2} = ${resultado}`);

// Función alternativa que suma múltiples números
function sumarMultiples(...numeros) {
    return numeros.reduce((total, numero) => total + numero, 0);
}

console.log("Suma de múltiples números:", sumarMultiples(1, 2, 3, 4, 5)); // Resultado: 15 