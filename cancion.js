const misCanciones = [
    { titulo: "Nuestra Favorita", archivo: "uno.mp3", letra: "🎼 'Y si te vas...'" },
    { titulo: "Ese primer paseo", archivo: "dos.mp3", letra: "🌳 'Caminando juntos...'" },
    { titulo: "Noche de música", archivo: "tres.mp3", letra: "✨ 'Bajo las estrellas...'" },
    { titulo: "Para siempre", archivo: "cuatro.mp3", letra: "❤️ 'Tú y yo...'" }
];

let idx = 0;
const audioObj = document.getElementById('player');

function actualizar() {
    document.getElementById('display-title').innerText = misCanciones[idx].titulo;
    document.getElementById('display-lyrics').innerText = misCanciones[idx].letra;
    audioObj.src = misCanciones[idx].archivo;
}

function toggle() {
    if (audioObj.paused) audioObj.play();
    else audioObj.pause();
}

function cambiar(dir) {
    idx = (idx + dir + misCanciones.length) % misCanciones.length;
    actualizar();
    audioObj.play();
}

// Iniciar
actualizar();