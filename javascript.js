// HTML Graphics - Dibujo en Canvas
var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");
ctx.fillStyle = "blue";
ctx.fillRect(50, 50, 99, 100);

// HTML APIs - Geolocalización
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function (position) {
            document.getElementById("location").innerHTML =
                "Latitud: " + position.coords.latitude + "<br>Longitud: " + position.coords.longitude;
        });
    } else {
        document.getElementById("location").innerHTML = "La geolocalización no es soportada por este navegador.";
    }
}


function myFunction() {
    let contador = 1;
    let email = document.getElementById("email");
    let contenido = email.value;
    alert("Email capturado con exito " + contenido + contador++);
    console.log("Email capturado con exito" + contenido + contador++);
}

function hipervinculo() {
    window.location.href = "https://youtu.be/Swr1OHf6vF0?si=hagdaiwcAWR20F_1";
    console.log("exito");
}