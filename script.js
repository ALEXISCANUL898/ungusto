// Carrusel
const carruselInner = document.querySelector('.carrusel-inner');
const totalImagenes = document.querySelectorAll('.carrusel-inner img').length;
let indiceActual = 0;

// Función para mover el carrusel
function moverCarrusel(direccion) {
    if (direccion === 'siguiente') {
        indiceActual = (indiceActual < totalImagenes - 1) ? indiceActual + 1 : 0;
    } else if (direccion === 'anterior') {
        indiceActual = (indiceActual > 0) ? indiceActual - 1 : totalImagenes - 1;
    }
    carruselInner.style.transform = `translateX(-${indiceActual * 100}%)`;
}

// Botones de anterior y siguiente
document.querySelector('.carrusel-btn.anterior').addEventListener('click', () => {
    moverCarrusel('anterior');
});

document.querySelector('.carrusel-btn.siguiente').addEventListener('click', () => {
    moverCarrusel('siguiente');
});

// Desplazamiento automático
let intervalo = setInterval(() => {
    moverCarrusel('siguiente');
}, 3000); // Cambia la imagen cada 3 segundos

// Pausar el carrusel al hacer hover
carruselInner.addEventListener('mouseenter', () => {
    clearInterval(intervalo);
});

// Reanudar el carrusel al quitar el hover
carruselInner.addEventListener('mouseleave', () => {
    intervalo = setInterval(() => {
        moverCarrusel('siguiente');
    }, 3000);
});

// Reproductor de música
const audio = document.getElementById('audio');
const playPauseButton = document.getElementById('play-pause');
const barraProgreso = document.querySelector('.barra-progreso');
const progreso = document.querySelector('.progreso');

// Función para alternar entre play y pause
function togglePlayPause() {
    if (audio.paused) {
        audio.play(); // Reproducir la música
        playPauseButton.innerHTML = '<i class="fas fa-pause"></i>'; // Cambiar ícono a "pause"
    } else {
        audio.pause(); // Pausar la música
        playPauseButton.innerHTML = '<i class="fas fa-play"></i>'; // Cambiar ícono a "play"
    }
}

// Asignar la función al botón de play/pause
playPauseButton.addEventListener('click', togglePlayPause);

// Actualizar la barra de progreso
audio.addEventListener('timeupdate', () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    progreso.style.width = `${progress}%`;
});

// Permitir hacer clic en la barra de progreso para saltar a una parte específica de la canción
barraProgreso.addEventListener('click', (e) => {
    const clickX = e.offsetX;
    const width = barraProgreso.clientWidth;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
});