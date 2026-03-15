// mis funciones
let DB;

function conectarDB() {
    const abrirConexion = window.indexedDB.open('crm', 1.0);
    abrirConexion.onerror = () => {
        console.log('Hubo un error');
    };
    abrirConexion.onsuccess = function() {
        DB = abrirConexion.result;
    };
};

function imprimirAlerta(mensaje, tipo) {
    const formulario = document.querySelector('#formulario');
    // validacion previa de alerta
    const alerta = document.querySelector('.alerta');
    if(!alerta) {
        // crear la alerta
        const divMensaje = document.createElement('div');
        divMensaje.classList.add('px-4', 'py-3', 'rounded', 'max-w-lg', 'mx-auto', 'mt-6', 'text-center', 'border', 'alerta');
        if(tipo === 'error') {
            divMensaje.classList.add('bg-red-100', 'border-red-400', 'text-red-700');
        } else {
            divMensaje.classList.add('bg-green-100', 'border-green-400', 'text-green-700');
        }
        divMensaje.textContent = mensaje;
        // agregar al DOM
        formulario.appendChild(divMensaje);
        setTimeout( () => {
            divMensaje.remove();
        }, 3000);
    };
};