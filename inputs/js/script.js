const btnCrear = document.getElementById('btnCrear');
const contenedor = document.getElementById('contenedor-productos');

btnCrear.addEventListener('click', () => {
    // 1. Capturamos los valores de texto
    const nombre = document.getElementById('nombre').value;
    const precio = document.getElementById('precio').value;
    const imagen = document.getElementById('imagen').value; // Volvemos a leer el texto (URL)
    let cantidad = parseInt(document.getElementById('cantidad').value);

    // 2. Validación simple
    if (nombre === "" || precio === "" || imagen === "") {
        alert("Por favor, completa todos los campos.");
        return;
    }

    if (isNaN(cantidad) || cantidad < 1) {
        cantidad = 1;
    }

    // 3. Bucle FOR: Crea la tarjeta tantas veces como diga la cantidad
    for (let i = 0; i < cantidad; i++) {
        const cardHTML = `
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <img src="${imagen}" class="card-img-top" alt="${nombre}">
                    <div class="card-body">
                        <h5 class="card-title">${nombre}</h5>
                        <p class="card-text text-success fw-bold">$${precio}</p>
                    </div>
                </div>
            </div>
        `;
        
        contenedor.insertAdjacentHTML('beforeend', cardHTML);
    }

    // 4. Limpiar los campos
    document.getElementById('nombre').value = "";
    document.getElementById('precio').value = "";
    document.getElementById('imagen').value = ""; 
    document.getElementById('cantidad').value = "1";
});