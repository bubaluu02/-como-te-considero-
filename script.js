document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('miBoton');
    const mostrarResultado = document.getElementById('mostrarResultado');
    const imagenContainer = document.getElementById('imagenContainer');

    const imagenes = [
        { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6qLzEkcG1nqLP7rHCopr76kR2r2E2jmduMw&s', descripcion: 'un pendejo jajaja' },
       
    ];

    boton.addEventListener('click', () => {
        const imagenAleatoria = imagenes[Math.floor(Math.random() * imagenes.length)];
        
        mostrarResultado.textContent = `Te considero ${imagenAleatoria.descripcion}.`;
        
        const imgElement = document.createElement('img');
        imgElement.src = imagenAleatoria.url;
        imgElement.alt = imagenAleatoria.descripcion;
        
        imagenContainer.innerHTML = '';
        imagenContainer.appendChild(imgElement);
    });
});