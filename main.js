const imageContainer = document.querySelector('.image-container');
const btnAtras = document.getElementById('atras');
const btnAdelante = document.getElementById('adelante');

let rotation = 0;

btnAdelante.addEventListener('click', () => {
    rotation += 45;
    imageContainer.style.transform = `perspective(1000px) rotateY(${rotation}deg)`;
});

btnAtras.addEventListener('click', () => {
    rotation -= 45;
    imageContainer.style.transform = `perspective(1000px) rotateY(${rotation}deg)`;
});