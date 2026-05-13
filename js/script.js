
function setupModal(triggerId, modalId, closeId) {
    const trigger = document.getElementById(triggerId);
    const modal = document.getElementById(modalId);
    const closeBtn = document.getElementById(closeId);

    if (trigger && modal) {
        trigger.onclick = function() {
            modal.style.display = "flex";
        };
        if (closeBtn) {
            closeBtn.onclick = function() {
                modal.style.display = "none";
            };
        }
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = "none";
            }
        });
    }
}

const modalSettings = [
    { trigger: 'sedan-trigger', modal: 'carModal', close: 'carModalClose' },
    { trigger: 'usa-trigger',   modal: 'usaModal', close: 'closeUsa' },
    { trigger: 'italy-trigger', modal: 'italyModal', close: 'closeItaly' },
    { trigger: 'japan-trigger', modal: 'japanModal', close: 'closeJapan' }
];

modalSettings.forEach(config => {
    setupModal(config.trigger, config.modal, config.close);
});

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const modalToOpen = urlParams.get('modal');
    
    if (modalToOpen) {
        const modal = document.getElementById(modalToOpen);
        if (modal) {
            modal.style.display = 'flex';
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }

    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTop.style.display = 'block';
            } else {
                backToTop.style.display = 'none';
            }
        });
    }
});

const nav = document.querySelector('.nav-menu');
const sections = document.querySelectorAll('.section');

const navOptions = {
    threshold: 0.3
};

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const isDarkSection = entry.target.id === 'section1' || entry.target.id === 'section5';
            
            if (isDarkSection) {
                nav.style.background = 'rgba(0, 0, 0, 0.8)';
                nav.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            } else {
                nav.style.background = 'rgba(255, 255, 255, 0.1)';
                nav.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            }
            nav.querySelectorAll('a').forEach(a => a.style.color = 'white');
        }
    });
}, navOptions);

sections.forEach(section => {
    navObserver.observe(section);
});

