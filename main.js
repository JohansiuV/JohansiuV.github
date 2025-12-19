// Fondo de Partículas Dinámico
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        ctx.fillStyle = 'rgba(0, 255, 204, 0.5)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

init();
animate();

// Animación de Scroll (Reveal)
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveal.classList.add('active');
        }
    });
});

// Manejo del Formulario
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Mensaje enviado al abismo! Pronto te contactaremos con más info oculta.');
    e.target.reset();
});
const text = "Descubre el 90% de la red que permanece oculta...";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 50); // Velocidad de escritura
    }
}

// Iniciar la animación cuando cargue la página
window.onload = typeWriter;
function toggleInfo(element) {
    // Cerramos otras burbujas abiertas si queremos que solo haya una
    document.querySelectorAll('.bubble-card').forEach(card => {
        if (card !== element) card.classList.remove('active');
    });

    // Alternamos la burbuja actual
    element.classList.toggle('active');
}
// Función para voltear las cartas de mitos
function revealMyth(card) {
    card.classList.toggle('flipped');
}

// Efecto de decodificación de texto para los H2 al hacer scroll
const observerOptions = { threshold: 0.5 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const h2 = entry.target.querySelector('h2');
            if (h2) decodeText(h2);
        }
    });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => observer.observe(section));

function decodeText(element) {
    const originalText = element.innerText;
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
    let iterations = 0;
    
    const interval = setInterval(() => {
        element.innerText = originalText.split("")
            .map((char, index) => {
                if (index < iterations) return originalText[index];
                return characters[Math.floor(Math.random() * characters.length)];
            })
            .join("");
        
        if (iterations >= originalText.length) clearInterval(interval);
        iterations += 1/3;
    }, 30);
}
// Efecto de envío de formulario "Hackers"
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.cyber-btn');
    const status = document.getElementById('formStatus');
    
    btn.innerHTML = "CIFRANDO MENSAJE...";
    btn.style.opacity = "0.7";

    setTimeout(() => {
        btn.innerHTML = "TRANSMITIENDO...";
        setTimeout(() => {
            status.innerHTML = "TRANSMISIÓN EXITOSA. LA CONEXIÓN HA SIDO ELIMINADA.";
            status.style.color = "#00ffcc";
            btn.innerHTML = "ENVIADO";
            e.target.reset();
        }, 2000);
    }, 1500);
});

// Efecto Tilt (Inclinación 3D) para las tarjetas de seguridad
document.querySelectorAll('.security-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        let x = e.pageX - card.offsetLeft;
        let y = e.pageY - card.offsetTop;
        let centerX = card.offsetWidth / 2;
        let centerY = card.offsetHeight / 2;
        let rotateX = (centerY - y) / 10;
        let rotateY = (x - centerX) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    });
});
// Variar la velocidad del escaneo de forma aleatoria para cada tarjeta
document.querySelectorAll('.scan-line').forEach((line) => {
    const randomDuration = (Math.random() * 2 + 2).toFixed(2); // Entre 2s y 4s
    line.style.animationDuration = `${randomDuration}s`;
});