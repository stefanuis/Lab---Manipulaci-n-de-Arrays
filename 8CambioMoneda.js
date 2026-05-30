//Ejercicio 8: Cambio de Moned
let tasas = {
  USD: 0.00025,
  EUR: 0.00023
};

function convertirMoneda(monto, monedaDestino) {
  if (!tasas[monedaDestino]) {
    return "Moneda no disponible. Use USD o EUR";
  }
  let resultado = monto * tasas[monedaDestino];
  return `$${monto} COP = ${resultado.toFixed(2)} ${monedaDestino}`;
}


console.log(convertirMoneda(400000, "USD")); 
console.log(convertirMoneda(200000, "EUR")); 