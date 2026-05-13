
document.addEventListener('DOMContentLoaded', function() {

    const images = document.querySelectorAll('img');
    images.forEach((img, index) => {
        img.style.animation = `slideIn 0.8s ease-out ${index * 0.2}s both`;
    });

    const contentCard = document.querySelector('.content');

    if (contentCard) {
        contentCard.addEventListener('mousemove', function(e) {
            const rect = contentCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            contentCard.style.boxShadow = `
                0 30px 80px rgba(255, 77, 77, 0.2),
                ${(x - rect.width / 2) * 0.02}px ${(y - rect.height / 2) * 0.02}px 40px rgba(255, 77, 77, 0.15),
                inset 0 1px 0 rgba(255, 255, 255, 0.1)
            `;
        });

        contentCard.addEventListener('mouseleave', function() {
            contentCard.style.boxShadow = `
                0 20px 60px rgba(0, 0, 0, 0.8),
                inset 0 1px 0 rgba(255, 255, 255, 0.1)
            `;
        });
    }

    const listItems = document.querySelectorAll('li');
    listItems.forEach((item, index) => {
        item.style.animation = `fadeInLeft 0.6s ease-out ${0.3 + index * 0.15}s both`;
    });
    const h3Elements = document.querySelectorAll('h3');
    h3Elements.forEach((h3, index) => {
        h3.style.animation = `slideInFromLeft 0.6s ease-out ${0.4 + index * 0.15}s both`;
    });

    const textBlocks = document.querySelectorAll('.intro-text, .history-text, .legacy-text');
    textBlocks.forEach((block, index) => {
        block.style.animation = `fadeInUp 0.8s ease-out ${0.2 + index * 0.2}s both`;
    });

    const specItems = document.querySelectorAll('.spec-item');
    specItems.forEach((item, index) => {
        item.style.animation = `scaleIn 0.6s ease-out ${0.3 + index * 0.1}s both`;
    });

    observeParallaxImages();
    let keyPressCount = 0;
    document.addEventListener('keydown', function(e) {
        if (e.altKey && e.key === 'e') 
            {
            triggerSpecialEffect();
        }
        if (e.ctrlKey && e.shiftKey && e.key === 'B') 
            {
            triggerBMWEffect();
        }
    });
    function triggerSpecialEffect() 
    {
        const content = document.querySelector('.content');
        if (content) 
            {
            content.style.animation = 'none';
            setTimeout(() => 
                {
                content.style.animation = 'pulse 0.6s ease-in-out';
            }, 10);
        }
    }
    function triggerBMWEffect() 
    {
        const body = document.querySelector('body');
        const originalBg = body.style.background;
        
        body.style.background = 'linear-gradient(-45deg, #1a472a, #0f3460, #16213e, #0f1419)';
        
        setTimeout(() => {
            body.style.background = originalBg;
        }, 500);
        
        console.log('BMW E39 is ready to go!');
    }

    console.log('%c BMW E39 Interactive Page Loaded!', 'color: #ff4d4d; font-size: 16px; font-weight: bold;');
    console.log('%cТаємні комбінації клавіш:', 'color: #ffbb33; font-weight: bold;');
    console.log('%cAlt + E → Efekt', 'color: #4CAF50;');
    console.log('%cCtrl + Shift + B → BMW Wow Effect', 'color: #2196F3;');

    fetchCarInfo();

    let timeOnPage = 0;
    setInterval(() => {
        timeOnPage++;
        if (timeOnPage % 60 === 0) {
        }
    }, 1000);

function fetchCarInfo() {

    setTimeout(() => {
        const h1 = document.querySelector('h1');
        if (h1) 
            {
        }
    }, 1000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInLeft {
        from {
            opacity: 0;
            transform: translateX(-30px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideInFromLeft {
        from {
            opacity: 0;
            transform: translateX(-40px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes scaleIn {
        from {
            opacity: 0;
            transform: scale(0.9);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }

    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.02);
        }
    }

    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    /* Активна гіперлокальна гладкість */
    * {
        transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
`;
document.head.appendChild(style);

function checkBrowser() {
    const ua = navigator.userAgent;
    if (ua.indexOf('Chrome') > -1) {
        console.log('%c✓ Chrome детектований. Чудово!', 'color: #4285F4; font-weight: bold;');
    } else if (ua.indexOf('Firefox') > -1) {
        console.log('%c✓ Firefox детектований. Чудово!', 'color: #FF7139; font-weight: bold;');
    }
}
checkBrowser();

function observeParallaxImages() {
    const parallaxImages = document.querySelectorAll('.parallax-image');
    
    if (!('IntersectionObserver' in window)) {
        return;
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '50px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    parallaxImages.forEach(img => {
        observer.observe(img);
    });
}
});
