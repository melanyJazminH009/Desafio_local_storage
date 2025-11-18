document.addEventListener("DOMContentLoaded", function () {

    let span = document.getElementById("data");
    let guardado = localStorage.getItem("datoGuardado");

    if (guardado) {
        span.textContent = guardado;
    } else {
        span.textContent = "No hay datos guardados";
    }

});
