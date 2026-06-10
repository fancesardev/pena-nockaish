function actualizarCountdown() {
    // Fecha del evento: 12 de junio de 2026 a las 00:00:00
    const fechaEvento = new Date(2026, 5, 12); // ¡Los meses van de 0 a 11! (5 = junio)
    const ahora = new Date();

    const diferencia = fechaEvento - ahora; // Diferencia en milisegundos

    // Si la fecha ya pasó, mostrar todo en cero
    if (diferencia <= 0) {
        document.getElementById("dias").textContent = "00";
        document.getElementById("horas").textContent = "00";
        document.getElementById("minutos").textContent = "00";
        document.getElementById("segundos").textContent = "00";
        return;
    }

    // Cálculos
    const segundosTotales = Math.floor(diferencia / 1000);
    const dias = Math.floor(segundosTotales / 86400);
    const horas = Math.floor((segundosTotales % 86400) / 3600);
    const minutos = Math.floor((segundosTotales % 3600) / 60);
    const segundos = segundosTotales % 60;

    document.getElementById("dias").textContent = String(dias).padStart(2, "0");
    document.getElementById("horas").textContent = String(horas).padStart(2, "0");
    document.getElementById("minutos").textContent = String(minutos).padStart(2, "0");
    document.getElementById("segundos").textContent = String(segundos).padStart(2, "0");
}

actualizarCountdown();
setInterval(actualizarCountdown, 1000);