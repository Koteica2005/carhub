
window.addEventListener('scroll', () => {
    const background = document.querySelector('.main-background');
    const scrolled = window.pageYOffset;
    if (background) {
        background.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.id = 'particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 1;
        pointer-events: none;
    `;
    document.body.insertBefore(particlesContainer, document.body.firstChild);
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 3 + 1;
        const xPos = Math.random() * 100;
        const yPos = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(0, 212, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${xPos}%;
            top: ${yPos}%;
            animation: float ${duration}s linear infinite;
            box-shadow: 0 0 ${size * 3}px rgba(0, 212, 255, 0.5);
        `;
        
        particlesContainer.appendChild(particle);
    }
}
document.addEventListener("DOMContentLoaded", function() {
    createParticles();
    
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    elementsToAnimate.forEach(el => observer.observe(el));
});

const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(100px);
            opacity: 0;
        }
    }
    
    @keyframes glowPulse {
        0%, 100% {
            box-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
        }
        50% {
            box-shadow: 0 0 40px rgba(0, 212, 255, 0.8), 0 0 60px rgba(255, 0, 110, 0.4);
        }
    }
    
    .glow-element {
        animation: glowPulse 2s ease-in-out infinite;
    }
`;
document.head.appendChild(style);

document.addEventListener('mousemove', (e) => {
    const glowElements = document.querySelectorAll('.main-car-image, .grid-item');
    
    glowElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const isNear = x > -100 && x < rect.width + 100 && y > -100 && y < rect.height + 100;
        
        if (isNear) {
            element.style.boxShadow = `0 0 30px rgba(0, 212, 255, 0.6), 0 0 60px rgba(255, 0, 110, 0.3)`;
        }
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.8s ease-out';
});

const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(fadeInStyle);

document.addEventListener('DOMContentLoaded', function() {
    const backButton = document.querySelector('.back-to-menu');
    if (backButton) {
        backButton.addEventListener('click', function() {
            const urlParams = new URLSearchParams(window.location.search);
            const modal = urlParams.get('modal');
            if (modal) {
                window.location.href = `?page=home&modal=${modal}`;
            } else {
                window.location.href = '?page=home';
            }
        });
    }
});