function retirarDinero(saldo, monto) {
  if (monto > saldo) {
    return "Fondos insuficientes";
  }
  let nuevoSaldo = saldo - monto;
  return `Retiro exitoso. Nuevo saldo: $${nuevoSaldo}`;
}


console.log(retirarDinero(700, 200)); 
