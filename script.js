const actividad = document.getElementById('actividad')
const button = document.getElementById('buttonRegistrar')

const main = document.querySelector('main')
const arregloTareas = []

button.addEventListener('click', () => {
    arregloTareas.push(actividad.value)

    main.innerHTML = ''
    
    arregloTareas.forEach(tarea => {
        main.innerHTML += `<p>${tarea}</p>`
    })
})

// Reto 1
// Un botón que elimine todo
const btnEliminarTodo = document.createElement('button')
btnEliminarTodo.textContent = "Eliminar Todo"
btnEliminarTodo.style.margin = "10px"   // Para separar
document.body.appendChild(btnEliminarTodo)

btnEliminarTodo.addEventListener('click', () => {
    arregloTareas.length = 0
    main.innerHTML = ''
})

// Reto 2
// Producto y precio (2 inputs)
const inputProducto = document.createElement('input')
inputProducto.placeholder = "Producto..."
inputProducto.style.margin = "10px"
document.body.insertBefore(inputProducto, main)

const inputPrecio = document.createElement('input')
inputPrecio.placeholder = "Precio..."
inputPrecio.type = "number"
inputPrecio.style.margin = "10px"
document.body.insertBefore(inputPrecio, main)

const btnAgregarProducto = document.createElement('button')
btnAgregarProducto.textContent = "Registrar Producto"
btnAgregarProducto.style.margin = "10px"
document.body.insertBefore(btnAgregarProducto, main)

const arregloProductos = []

btnAgregarProducto.addEventListener('click', () => {
    const producto = inputProducto.value
    const precio = Number(inputPrecio.value)

    arregloProductos.push({ producto, precio })

    main.innerHTML = ''
    arregloProductos.forEach(item => {
        main.innerHTML += `<p>${item.producto} - S/. ${item.precio}</p>`
    })
})

// Reto 3 
// Botón que sume los precios
const btnSuma = document.createElement('button')
btnSuma.textContent = "Sumar Precios"
btnSuma.style.margin = "10px"
document.body.appendChild(btnSuma)

btnSuma.addEventListener('click', () => {
    let total = 0
    arregloProductos.forEach(item => {
        total += item.precio
    })

    const resultado = document.createElement('p')
    resultado.innerText = "Total: S/. " + total
    main.appendChild(resultado)
})






