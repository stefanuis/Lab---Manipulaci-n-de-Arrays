//Buscar Producto en Inventario
function buscarProducto(nombre, inventario){
let producto = inventario.find(item => item.nombre === nombre);
  return producto || null;
}

const inventario = [
  { nombre: "Camisa", precio: 20 },
  { nombre: "Zapatos", precio: 50 },
  { nombre: "Pantalón", precio: 35 }
];

console.log(buscarProducto("Camisa", inventario));   // → { nombre: "Camisa", precio: 20 }
console.log(buscarProducto("Sombrero", inventario))
