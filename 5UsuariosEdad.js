
const usuarios = [
  { nombre: "Ana", edad: 25 },
  { nombre: "Luis", edad: 16 },
  { nombre: "stefany", edad: 30 },
  { nombre: "Pepito", edad: 15 },
  { nombre: "Sofía", edad: 18 }
];

function filtrarUsuarios(usuarios, edadMinima) {
  let resultado = usuarios.filter(usuario => usuario.edad >= edadMinima);

  if (resultado.length === 0) {
    return 
  }

  return resultado;
}

let edadMinima = parseInt(prompt("Ingresa la edad mínima:"));
let usuariosFiltrados = filtrarUsuarios(usuarios, edadMinima);
console.log(usuariosFiltrados);