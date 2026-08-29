/* ==========================================
   IRENE'S LOVE WEBSITE - JAVASCRIPT
   ========================================== */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    initializeFloatingHearts();
    initializeScrollAnimations();
    initializeMusicPlayer();
    initializeEnvelope();
    initializeReplayButton();
    initializeOpenHeartButton();
});

// ==========================================
// PARTICLE BACKGROUND
// ==========================================
function initializeParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    particle.style.width = (Math.random() * 4 + 2) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
}

// ==========================================
// FLOATING HEARTS
// ==========================================
function initializeFloatingHearts() {
    const heartsContainer = document.getElementById('floatingHearts');
    const heartCount = 15;

    for (let i = 0; i < heartCount; i++) {
        createFloatingHeart(heartsContainer);
    }
}

function createFloatingHeart(container) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
    heart.style.animationDelay = Math.random() * 10 + 's';
    heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
    container.appendChild(heart);
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe special cards
    const specialCards = document.querySelectorAll('.special-card');
    specialCards.forEach(card => observer.observe(card));

    // Observe timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => observer.observe(item));

    // Observe other fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));
}

// ==========================================
// MUSIC PLAYER
// ==========================================
function initializeMusicPlayer() {
    const musicBtn = document.getElementById('musicBtn');
    const audio = document.getElementById('backgroundMusic');
    let isPlaying = false;

    musicBtn.addEventListener('click', function() {
        if (isPlaying) {
            audio.pause();
            musicBtn.classList.remove('playing');
            musicBtn.innerHTML = '<i class="fas fa-music"></i> Our Song 🎵';
        } else {
            audio.play().catch(e => {
                console.log('Audio play failed:', e);
                alert('Please interact with the page first to enable audio');
            });
            musicBtn.classList.add('playing');
            musicBtn.innerHTML = '<i class="fas fa-pause"></i> Pause 🎵';
        }
        isPlaying = !isPlaying;
    });

    // Handle audio ending
    audio.addEventListener('ended', function() {
        isPlaying = false;
        musicBtn.classList.remove('playing');
        musicBtn.innerHTML = '<i class="fas fa-music"></i> Our Song 🎵';
    });
}

// ==========================================
// ENVELOPE ANIMATION
// ==========================================
function initializeEnvelope() {
    const envelope = document.getElementById('envelope');
    const openLetterBtn = document.getElementById('openLetterBtn');

    openLetterBtn.addEventListener('click', function() {
        envelope.classList.add('open');
        openLetterBtn.classList.add('hidden');
        
        // Create confetti effect
        createConfetti();
    });
}

// ==========================================
// REPLAY BUTTON
// ==========================================
function initializeReplayButton() {
    const replayBtn = document.getElementById('replayBtn');

    replayBtn.addEventListener('click', function() {
        // Scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Reset animations after scroll
        setTimeout(() => {
            resetAnimations();
        }, 1000);
    });
}

function resetAnimations() {
    // Reset special cards
    const specialCards = document.querySelectorAll('.special-card');
    specialCards.forEach(card => card.classList.remove('visible'));

    // Reset timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => item.classList.remove('visible'));

    // Reset envelope
    const envelope = document.getElementById('envelope');
    const openLetterBtn = document.getElementById('openLetterBtn');
    envelope.classList.remove('open');
    openLetterBtn.classList.remove('hidden');

    // Reinitialize scroll animations
    setTimeout(() => {
        initializeScrollAnimations();
    }, 500);
}

// ==========================================
// OPEN HEART BUTTON
// ==========================================
function initializeOpenHeartButton() {
    const openHeartBtn = document.getElementById('openHeartBtn');
    const appreciationSection = document.getElementById('appreciation');

    openHeartBtn.addEventListener('click', function() {
        appreciationSection.scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// ==========================================
// CONFETTI EFFECT
// ==========================================
function createConfetti() {
    const colors = ['#D4AF37', '#FFE4E1', '#722F37', '#9B2D30', '#FFFDD0'];
    const confettiCount = 100;

    for (let i = 0; i < confettiCount; i++) {
        createConfettiPiece(colors);
    }
}

function createConfettiPiece(colors) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    confetti.style.zIndex = '9999';
    confetti.style.pointerEvents = 'none';
    document.body.appendChild(confetti);

    // Animate confetti
    const animation = confetti.animate([
        {
            transform: 'translateY(0) rotate(0deg)',
            opacity: 1
        },
        {
            transform: `translateY(100vh) rotate(${Math.random() * 720}deg)`,
            opacity: 0
        }
    ], {
        duration: Math.random() * 2000 + 2000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });

    animation.onfinish = () => confetti.remove();
}

// ==========================================
// HEARTBEAT EFFECT ON FINAL SECTION
// ==========================================
const finalSection = document.getElementById('final');
if (finalSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Create extra floating hearts when final section is visible
                for (let i = 0; i < 20; i++) {
                    setTimeout(() => {
                        createFloatingHeart(document.getElementById('floatingHearts'));
                    }, i * 100);
                }
            }
        });
    }, { threshold: 0.5 });

    observer.observe(finalSection);
}

// ==========================================
// SMOOTH SCROLL FOR ALL SECTIONS
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// PREVENT RUMBLE ON MOBILE
// ==========================================
if ('ontouchstart' in window) {
    document.body.style.touchAction = 'pan-y';
}

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================
// Reduce particle count on mobile
if (window.innerWidth < 768) {
    const particlesContainer = document.getElementById('particles');
    particlesContainer.innerHTML = '';
    for (let i = 0; i < 20; i++) {
        createParticle(particlesContainer);
    }
}

// ==========================================
// CONSOLE MESSAGE FOR IRENE
// ==========================================
console.log('%c❤️ For Irene ❤️', 'font-size: 24px; color: #D4AF37; font-weight: bold;');
console.log('%cThis website was made with love, especially for you.', 'font-size: 14px; color: #FFE4E1;');
console.log('%cThank you for saying yes. ❤️', 'font-size: 14px; color: #FFE4E1;');
