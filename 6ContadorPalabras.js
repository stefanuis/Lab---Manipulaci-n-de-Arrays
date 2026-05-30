function contarPalabras(texto) {
  if (texto.trim() === "") return 0;
  return texto.trim().split(" ").length;
}
//Ejercicio 6: Contador de Palabras

console.log(contarPalabras("Hola mundo"));         
console.log(contarPalabras("JavaScript :)")); 
console.log(contarPalabras(""));    