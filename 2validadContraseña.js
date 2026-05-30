let contraseña = "12345678";

function validarContraseña(contraseña){
let resultado = (contraseña.length >= 8 && /\d/.test(contraseña) && /[A-Z]/.test(contraseña)); 
return resultado;
    
}

console.log(validarContraseña("12345678"));   
console.log(validarContraseña("Hola1234")); 