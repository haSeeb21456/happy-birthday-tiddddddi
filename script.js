const countdownScreen = document.getElementById('countdownScreen');
const loadingScreen = document.getElementById('loadingScreen');
const landingScreen = document.getElementById('landingScreen');
const cakeScreen = document.getElementById('cakeScreen');
const memoryScreen = document.getElementById('memoryScreen');
const messageScreen = document.getElementById('messageScreen');

const countdownNumber = document.getElementById('countdownNumber');

const startSurpriseBtn = document.getElementById('startSurpriseBtn');
const cakeNextBtn = document.getElementById('cakeNextBtn');
const openMessageBtn = document.getElementById('openMessageBtn');
const finalNextBtn = document.getElementById('finalNextBtn');

const instructionHeading = document.getElementById('instructionHeading');
const characterIllustration = document.getElementById('characterIllustration');

const canvas = document.getElementById('confettiCanvas');
let ctx = canvas.getContext('2d');
let animationId = null;
let confettiActive = false;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

let particles = [];

function createConfetti() {
    const colors = ['#FF1493', '#FF69B4', '#FFB6C1', '#FFC0CB', '#FFD700'];
    return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 5 + 3,
        speedX: (Math.random() - 0.5) * 3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10
    };
}

function drawConfetti() {
    if (!ctx || !confettiActive) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation * Math.PI / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
        ctx.restore();
        
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;
        
        if (p.y > canvas.height) {
            particles[i] = createConfetti();
        }
    }
    
    animationId = requestAnimationFrame(drawConfetti);
}

function startConfetti() {
    if (confettiActive) return;
    confettiActive = true;
    particles = [];
    for (let i = 0; i < 100; i++) {
        particles.push(createConfetti());
    }
    drawConfetti();
}

function stopConfetti() {
    confettiActive = false;
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
    if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

function createStarConfetti() {
    const starCount = 40;
    const container = document.body;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star-particle';
        star.innerHTML = ['✨', '⭐', '💖', '🎉', '🌸', '💫'][Math.floor(Math.random() * 6)];
        star.style.left = Math.random() * window.innerWidth + 'px';
        star.style.bottom = '50%';
        star.style.position = 'fixed';
        star.style.fontSize = (Math.random() * 20 + 15) + 'px';
        star.style.pointerEvents = 'none';
        star.style.zIndex = '1001';
        star.style.animation = `floatUp ${Math.random() * 1 + 0.8}s ease forwards`;
        container.appendChild(star);
        
        setTimeout(() => {
            star.remove();
        }, 1500);
    }
}

const style = document.createElement('style');
style.textContent = `
    .star-particle {
        animation: floatUp 1s ease forwards;
    }
    @keyframes floatUp {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);

function showScreen(screenToShow) {
    const screens = [countdownScreen, loadingScreen, landingScreen, cakeScreen, memoryScreen, messageScreen];
    screens.forEach(screen => {
        if (screen) screen.classList.remove('active');
    });
    screenToShow.classList.add('active');
}

let countdownInterval;
function startCountdown() {
    let count = 3;
    countdownNumber.textContent = count;
    
    countdownInterval = setInterval(() => {
        count--;
        if (count >= 1) {
            countdownNumber.textContent = count;
        } else {
            clearInterval(countdownInterval);
            showScreen(loadingScreen);
            setTimeout(() => {
                showScreen(landingScreen);
            }, 2000);
        }
    }, 1000);
}

let cakeCut = false;

function cutCake() {
    if (cakeCut) return;
    cakeCut = true;
    
    instructionHeading.textContent = 'Happy Birthday, My Girl! 💖';
    
    characterIllustration.innerHTML = `
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="100" cy="130" rx="45" ry="40" fill="#FFB6C1"/>
            <circle cx="100" cy="90" r="45" fill="#FFE4E9"/>
            <polygon points="65,55 55,25 80,45" fill="#FFB6C1"/>
            <polygon points="135,55 145,25 120,45" fill="#FFB6C1"/>
            <polygon points="70,70 55,60 60,80" fill="#FF1493"/>
            <polygon points="70,70 85,60 80,80" fill="#FF1493"/>
            <circle cx="70" cy="70" r="5" fill="#FF69B4"/>
            <path d="M80 85 Q85 78 90 85" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <path d="M110 85 Q115 78 120 85" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <path d="M90 100 Q100 115 110 100" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <line x1="65" y1="90" x2="45" y2="85" stroke="#FFB6C1" stroke-width="2"/>
            <line x1="65" y1="95" x2="45" y2="95" stroke="#FFB6C1" stroke-width="2"/>
            <line x1="135" y1="90" x2="155" y2="85" stroke="#FFB6C1" stroke-width="2"/>
            <line x1="135" y1="95" x2="155" y2="95" stroke="#FFB6C1" stroke-width="2"/>
            <line x1="55" y1="120" x2="35" y2="100" stroke="#FFB6C1" stroke-width="6" stroke-linecap="round"/>
            <line x1="145" y1="120" x2="165" y2="100" stroke="#FFB6C1" stroke-width="6" stroke-linecap="round"/>
            <rect x="70" y="105" width="15" height="12" rx="2" fill="#FFE4B5" transform="rotate(-15 77 111)"/>
            <rect x="115" y="108" width="15" height="12" rx="2" fill="#FFE4B5" transform="rotate(10 122 114)"/>
            <rect x="90" y="115" width="12" height="10" rx="2" fill="#FFB6C1"/>
            <text x="30" y="70" font-size="18" fill="#FFD700">✨</text>
            <text x="160" y="65" font-size="18" fill="#FFD700">✨</text>
            <text x="50" y="140" font-size="14" fill="#FFD700">⭐</text>
            <text x="140" y="145" font-size="14" fill="#FFD700">⭐</text>
        </svg>
    `;
    
    characterIllustration.classList.add('celebrating');
    createStarConfetti();
    startConfetti();
    cakeNextBtn.style.display = 'inline-block';
    
    setTimeout(() => {
        stopConfetti();
        characterIllustration.classList.remove('celebrating');
    }, 3000);
}

function initCakeCutListener() {
    const cakeArea = cakeScreen;
    cakeArea.addEventListener('click', (e) => {
        if (e.target === cakeNextBtn || cakeNextBtn.contains(e.target)) return;
        if (!cakeCut) cutCake();
    });
    
    cakeArea.addEventListener('touchstart', (e) => {
        if (e.target === cakeNextBtn || cakeNextBtn.contains(e.target)) return;
        if (!cakeCut) cutCake();
    });
}

startSurpriseBtn.addEventListener('click', () => {
    showScreen(cakeScreen);
    if (cakeCut) {
        cakeCut = false;
        instructionHeading.textContent = 'Swipe anywhere to cut the cake!';
        characterIllustration.innerHTML = `
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="100" cy="130" rx="45" ry="40" fill="#FFB6C1"/>
                <circle cx="100" cy="90" r="45" fill="#FFE4E9"/>
                <polygon points="65,55 55,25 80,45" fill="#FFB6C1"/>
                <polygon points="135,55 145,25 120,45" fill="#FFB6C1"/>
                <polygon points="70,70 55,60 60,80" fill="#FF1493"/>
                <polygon points="70,70 85,60 80,80" fill="#FF1493"/>
                <circle cx="70" cy="70" r="5" fill="#FF69B4"/>
                <circle cx="85" cy="85" r="4" fill="#333"/>
                <circle cx="115" cy="85" r="4" fill="#333"/>
                <ellipse cx="100" cy="95" rx="4" ry="3" fill="#FFB6C1"/>
                <line x1="65" y1="90" x2="45" y2="85" stroke="#FFB6C1" stroke-width="2"/>
                <line x1="65" y1="95" x2="45" y2="95" stroke="#FFB6C1" stroke-width="2"/>
                <line x1="135" y1="90" x2="155" y2="85" stroke="#FFB6C1" stroke-width="2"/>
                <line x1="135" y1="95" x2="155" y2="95" stroke="#FFB6C1" stroke-width="2"/>
                <rect x="80" y="100" width="40" height="25" rx="3" fill="#FFE4B5"/>
                <rect x="85" y="95" width="30" height="8" rx="2" fill="#FFB6C1"/>
                <circle cx="100" cy="93" r="4" fill="#FF6347"/>
                <ellipse cx="100" cy="88" rx="3" ry="6" fill="#FFA500"/>
                <ellipse cx="100" cy="85" rx="2" ry="3" fill="#FFD700"/>
            </svg>
        `;
        cakeNextBtn.style.display = 'none';
        stopConfetti();
    }
});

cakeNextBtn.addEventListener('click', () => {
    showScreen(memoryScreen);
    stopConfetti();
});

openMessageBtn.addEventListener('click', () => {
    showScreen(messageScreen);
});

finalNextBtn.addEventListener('click', () => {
    showScreen(landingScreen);
    cakeCut = false;
});

function init() {
    resizeCanvas();
    startCountdown();
    initCakeCutListener();
}

init();