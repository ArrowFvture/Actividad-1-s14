document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("menuBtn");
    const menu = document.getElementById("menu");
    const themeBtn = document.getElementById("themeBtn");
    const touchArea = document.getElementById("touchArea");
    const resultado = document.getElementById("resultado");
    const fab = document.getElementById("fab");

    // 1. Funcionalidad del Menú Hamburguesa
    menuBtn.addEventListener("click", () => {
        menu.classList.toggle("open");
    });

    // 2. Funcionalidad del Modo Oscuro (Cambiar color de fondo/tarjetas)
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });

    // 3. Funcionalidad del Área Táctil (Simulación de toque)
    touchArea.addEventListener("click", () => {
        resultado.textContent = "¡Toque detectado con éxito!";
        touchArea.style.background = "#4CAF50";
        setTimeout(() => {
            touchArea.style.background = document.body.classList.contains("dark") ? "#444" : "#e0e0e0";
            resultado.textContent = "";
        }, 1000);
    });

    // 4. Funcionalidad del Botón Flotante (FAB)
    fab.addEventListener("click", () => {
        alert("Acción del botón flotante ejecutada");
    });
});