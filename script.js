// Selección de elementos del DOM para los botones y el modal (Document Object Model)
const btnSaludo = document.getElementById('btn-saludo'); // Botón que activa el modal de saludo
const btnColor = document.getElementById('btn-color'); // Botón que cambia el color del fondo líquido
const modalContainer = document.getElementById('modal-container'); // Contenedor del modal, inicialmente oculto con la clase 'hidden'
const btnCerrarModal = document.getElementById('btn-cerrar-modal');// Botón dentro del modal para cerrarlo

//logica del botón de saludo (modal)
if (btnSaludo && modalContainer) {
    btnSaludo.addEventListener('click', function() {// Verificamos que los elementos existan antes de agregar los event listeners
        modalContainer.classList.remove('hidden');// Al hacer clic en el botón de saludo, se muestra el modal eliminando la clase 'hidden'
    });

    btnCerrarModal.addEventListener('click', function() {
        modalContainer.classList.add('hidden');
    });

    modalContainer.addEventListener('click', function(e) {
        if (e.target === modalContainer) {
            modalContainer.classList.add('hidden');
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modalContainer.classList.contains('hidden')) {
            modalContainer.classList.add('hidden');
        }
    });
}

// logica del botón de cambio de color del fondo líquido
if (btnColor) {
    btnColor.addEventListener('click', function() {
        const tono1 = Math.floor(Math.random() * 360); // Se genera un tono aleatorio entre 0 y 359 grados para el matiz (Hue) del color
        const tono2 = (tono1 + 50) % 360; 
        const tono3 = (tono1 + 100) % 360; 
        
        const color1 = `hsl(${tono1}, 80%, 82%)`;
        const color2 = `hsl(${tono2}, 80%, 82%)`;
        const color3 = `hsl(${tono3}, 80%, 82%)`;
        
        document.documentElement.style.setProperty('--color-liquido-1', color1); // Se inyecta la variable al CSS global utilizando el método setProperty en el elemento raíz (document.documentElement)
        document.documentElement.style.setProperty('--color-liquido-2', color2);
        document.documentElement.style.setProperty('--color-liquido-3', color3);
    });
}

// Efecto de movimiento en botones y enlaces del menú al pasar el mouse (hover)
const botones = document.querySelectorAll('button, nav a');

botones.forEach(boton => {
    boton.addEventListener('mousemove', function(e) { // Al mover el mouse sobre el botón, calculamos la posición del cursor relativa al centro del botón para crear un efecto de movimiento sutil
        const rect = this.getBoundingClientRect(); // Obtenemos las dimensiones y posición del botón en la pantalla utilizando getBoundingClientRect()
        const xCentro = rect.width / 2;
        const yCentro = rect.height / 2;
        
        const xDistancia = (e.clientX - rect.left) - xCentro;
        const yDistancia = (e.clientY - rect.top) - yCentro;
        
        const xMovimiento = xDistancia * 0.3;
        const yMovimiento = yDistancia * 0.3;
        
        this.style.transform = `translate(${xMovimiento}px, ${yMovimiento}px) scale(1.03)`; // Aplica una transformación CSS para mover el botón en la dirección del cursor y escalarlo ligeramente para mejorar la sensación de interactividad
    });

    boton.addEventListener('mouseleave', function() {
        this.style.transform = ''; 
    });
});