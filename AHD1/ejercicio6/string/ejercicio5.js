let primeraEdad = Number(prompt("Ingrese la primera edad"))
let segundaEdad = Number(prompt("Ingrese la segunda edad"))
let terceraEdad = Number(prompt("Ingrese la tercera edad"))

let datosEdades = [primeraEdad, segundaEdad, terceraEdad]

let sumaEdades = datosEdades[0] + datosEdades[1] + datosEdades[2];
let promedio = sumaEdades / 3 
console.log("El promedio de las tres edades es", promedio)

