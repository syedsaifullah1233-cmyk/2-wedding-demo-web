/**
 * THE ROYAL NEON ENGINE
 * Handles: 3D Tilt, Audio, Countdown, Reveal, Particle Canvas
 */

// 1. LOADER LOGIC
window.addEventListener('load', () => {
    const loader = document.getElementById('master-loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 1000);
    }, 2500);
});

// 2. 3D TILT ENGINE (Optimized for Mobile/PC)
const tiltCard = document.getElementById('tilt-card');
document.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 1000) return; // Disable on small screens for better UX
    let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    tiltCard.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// 3. AUDIO ENGINE & UNLOCK WEBSITE
const mainTrack = document.getElementById('main-track');
let isMusicPlaying = false;

function igniteExperience() {
    const overlay = document.getElementById('invitation-overlay');
    const content = document.getElementById('web-content');
    
    // Play Music (Browser allows this because it's a click event)
    mainTrack.play().then(() => {
        isMusicPlaying = true;
    }).catch(err => console.log("Audio Play Failed:", err));

    // Cinematic Animation
    tiltCard.style.transition = "1.5s cubic-bezier(0.68, -0.55, 0.27, 1.55)";
    tiltCard.style.transform = "scale(0) rotateZ(360deg)";
    overlay.style.opacity = "0";
    
    setTimeout(() => {
        overlay.style.display = "none";
        content.classList.remove('locked');
        content.style.opacity = "1";
        startTypewriter();
        initScrollReveal();
    }, 1200);
}

function toggleAudio() {
    if (isMusicPlaying) {
        mainTrack.pause();
        document.querySelector('.music-visual').style.opacity = "0.3";
    } else {
        mainTrack.play();
        document.querySelector('.music-visual').style.opacity = "1";
    }
    isMusicPlaying = !isMusicPlaying;
}

// 4. TYPEWRITER EFFECT
function startTypewriter() {
    const text = "A Match Made in the Heavens... Tying the Knot into Forever.";
    let i = 0;
    const target = document.getElementById('typewriter');
    function type() {
        if (i < text.length) {
            target.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    type();
}

// 5. COUNTDOWN SYSTEM
const weddingDate = new Date("July 12, 2026 11:00:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    const diff = weddingDate - now;
    
    document.getElementById('days').innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById('hours').innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById('mins').innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById('secs').innerText = Math.floor((diff % (1000 * 60)) / 1000);
}, 1000);

// 6. SCROLL REVEAL (INTERSECTION OBSERVER)
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
        observer.observe(el);
    });
}

// 7. NEON PARTICLE CANVAS
const canvas = document.getElementById('neon-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = Math.random() > 0.5 ? '#FFD700' : '#FF007F';
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
        if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 60; i++) particles.push(new Particle());

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// Handle Window Resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});