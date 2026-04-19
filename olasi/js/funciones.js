function esPrimo(num) {
    if (num < 2) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }

    return true;
}

function calcularPrimos() {
    var inicio = parseInt(document.getElementById("inicio").value);
    var fin = parseInt(document.getElementById("fin").value);

    var primos = [];

    for (var i = inicio; i <= fin; i++) {
        if (esPrimo(i)) {
            primos.push(i);
        }
    }

    document.getElementById("resultado").innerHTML =
        "<strong>Primos:</strong> " + primos.join(", ") +
        "<br><strong>Total:</strong> " + primos.length;
}

function crearPetalo() {
    const petalo = document.createElement("div");
    petalo.classList.add("petalo");

    petalo.style.left = Math.random() * window.innerWidth + "px";

    const size = Math.random() * 10 + 10;
    petalo.style.width = size + "px";
    petalo.style.height = size + "px";

    petalo.style.animationDuration = (Math.random() * 8 + 4) + "s";

    document.body.appendChild(petalo);

    setTimeout(() => {
        petalo.remove();
    }, 7000);
}

setInterval(crearPetalo, 300);