//Calcular Promedio de Notas

function calcularPromedio(notas) {
  let suma = notas.reduce((acumulador, nota) => acumulador + nota, 0);
  let promedio = suma / notas.length;
  return parseFloat(promedio.toFixed(2));
}

// Ejemplos
console.log(calcularPromedio([2.5, 3.0, 3.0, 2.8])); 
console.log(calcularPromedio([1.0, 2.0, 3.0]));           


