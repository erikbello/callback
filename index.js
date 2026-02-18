// index.js

// Función que recibe un callback y lo ejecuta
function miCallback(callback) {
    return callback();
}

// Callback que retorna un string
const miFuncion = () => "Hola desde mi callback";

// Ejecutamos y mostramos el resultado
const resultado = miCallback(miFuncion);
console.log(resultado);
