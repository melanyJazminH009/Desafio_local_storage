document.addEventListener("DOMContentLoaded", function () {

    let btn = document.getElementById("buttonText");
    let input = document.getElementById("inputText");

    btn.addEventListener("click", function () {
        let valor = input.value;

        if (valor) {
            localStorage.setItem("datoGuardado", valor);
            input.value = "";
        }
    });

});
