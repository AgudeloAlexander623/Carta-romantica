const letterText = `Desde que llegaste a mi vida, todo tiene más color. Eres esa persona especial que ilumina mis días y hace que cada momento valga la pena.

Quería crear algo único para ti, algo que puedas guardar y recordar siempre. Porque contigo he aprendido que el amor no se trata solo de palabras, sino de momentos compartidos, de risas, de apoyo incondicional y de soñar juntos.

Gracias por ser quien eres, por tu paciencia, por tu sonrisa, y por amarme de la manera en que lo haces. Cada día a tu lado es un regalo que atesoro con todo mi corazón.

Te amo más de lo que las palabras pueden expresar. ❤️

Con todo mi amor,
Tu persona especial`;

const welcomeScreen = document.getElementById('welcomeScreen');
const letterScreen = document.getElementById('letterScreen');
const galleryScreen = document.getElementById('galleryScreen');
const typedText = document.getElementById('typedText');
const openButton = document.getElementById('openButton');
const seePhotos = document.getElementById('seePhotos');
const backToLetter = document.getElementById('backToLetter');
const restartBtn = document.getElementById('restartBtn');
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
const heartsContainer = document.getElementById('heartsContainer');

const chars = [...letterText];
let charIndex = 0;
let isTyping = false;

function createFloatingHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
            heart.style.animationDelay = Math.random() * 5 + 's';
            heartsContainer.appendChild(heart);
        }, i * 300);
    }
}

function typeWriter() {
    if (charIndex < chars.length) {
        isTyping = true;
        typedText.textContent = chars.slice(0, charIndex + 1).join('');
        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        typedText.appendChild(cursor);
        charIndex++;
        setTimeout(typeWriter, 50);
    } else {
        isTyping = false;
        typedText.textContent = letterText;
        seePhotos.classList.remove('hidden');
    }
}

function showScreen(screenToShow) {
    [welcomeScreen, letterScreen, galleryScreen].forEach(screen => {
        screen.classList.add('hidden');
    });
    screenToShow.classList.remove('hidden');
}

openButton.addEventListener('click', () => {
    showScreen(letterScreen);
    bgMusic.play().catch(e => console.log('Reproducción de audio bloqueada por el navegador'));
    charIndex = 0;
    typedText.textContent = '';
    typeWriter();
});

seePhotos.addEventListener('click', () => {
    showScreen(galleryScreen);
});

backToLetter.addEventListener('click', () => {
    showScreen(letterScreen);
});

restartBtn.addEventListener('click', () => {
    showScreen(welcomeScreen);
    charIndex = 0;
    isTyping = false;
    typedText.innerHTML = '';
    seePhotos.classList.add('hidden');
});

musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicToggle.innerHTML = '🎵';
    } else {
        bgMusic.pause();
        musicToggle.innerHTML = '🔇';
    }
});

createFloatingHearts();
