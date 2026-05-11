function openTab(tabId, event) {
    // Ocultar todas las pestañas
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('active');
    });

    // Quitar clase activa de los botones
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(button => {
        button.classList.remove('active');
    });

    // Mostrar la pestaña seleccionada
    document.getElementById(tabId).classList.add('active');
    
    // Añadir clase activa al botón clickeado
    if(event) {
        event.currentTarget.classList.add('active');
    }

    // Scroll suave hacia arriba si el usuario bajó mucho
    window.scrollTo({ top: 0, behavior: 'smooth' });
}