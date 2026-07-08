// ============================================
// LOADING SCREEN
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loading-screen');
    if (!loadingScreen) return;
    
    const loadingPercentage = document.querySelector('.loading-percentage');
    const progressFill = document.querySelector('.progress-fill');
    let progress = 0;
    
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                initializeAnimations();
            }, 500);
        }
        if (loadingPercentage) loadingPercentage.textContent = Math.floor(progress) + '%';
        if (progressFill) progressFill.style.width = progress + '%';
    }, 200);
});

// ============================================
// INITIALIZE ANIMATIONS
// ============================================

function initializeAnimations() {
    createParticles();
    createFloatingHearts();
    createStars();
    initializeCursorGlow();
    initializePageTransitions();
    initializeMusicPlayer();

    initializeEnvelope();
    initializeLightbox();
    initializeSmoothScroll();
    initializeScrollAnimations();
    initializeSurprise();
}

// ============================================
// CUSTOM CURSOR GLOW
// ============================================

function initializeCursorGlow() {
    const cursorGlow = document.querySelector('.cursor-glow');
    
    document.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
        cursorGlow.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
        cursorGlow.style.opacity = '0';
    });
}

// ============================================
// CREATE PARTICLES
// ============================================

function createParticles() {
    const particlesContainer = document.querySelector('.hero-particles');
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// ============================================
// CREATE FLOATING HEARTS
// ============================================

function createFloatingHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝'];
    
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 8 + 's';
        heart.style.animationDuration = (Math.random() * 5 + 6) + 's';
        heartsContainer.appendChild(heart);
    }
}

// ============================================
// CREATE STARS FOR ENDING SECTION
// ============================================

function createStars() {
    const starsContainer = document.querySelector('.stars');
    
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 2 + 's';
        star.style.animationDuration = (Math.random() * 2 + 1) + 's';
        starsContainer.appendChild(star);
    }
}

// ============================================
// PAGE TRANSITIONS
// ============================================

function initializePageTransitions() {
    // Add fade-in animation to page content on load
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Add smooth transition for navigation links
    document.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && !href.startsWith('#')) {
                e.preventDefault();
                document.body.style.opacity = '0';
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            }
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initializeScrollAnimations() {
    const fadeElements = document.querySelectorAll('.about-card, .gallery-card, .timeline-item, .reason-card, .music-player');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// ============================================
// SMOOTH SCROLL
// ============================================

function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// LIGHTBOX FUNCTIONALITY (Optional for multi-page)
// ============================================

function initializeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    
    const lightboxImage = document.querySelector('.lightbox-image');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const galleryCards = document.querySelectorAll('.gallery-card');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    
    const images = [
        { src: 'assets/images/Hero section.jpeg', title: 'Beautiful You' },
        { src: 'assets/images/Childhood image.jpeg', title: 'Childhood ❤️' },
        { src: 'assets/images/Selfie.jpeg', title: 'Our Selfie' },
        { src: 'assets/images/Love and fun.jpeg', title: 'Love & Fun' }
    ];
    
    let currentIndex = 0;
    
    galleryCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            currentIndex = index;
            openLightbox(currentIndex);
        });
    });
    
    function openLightbox(index) {
        if (lightboxImage) lightboxImage.src = images[index].src;
        if (lightboxCaption) lightboxCaption.textContent = images[index].title;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function showNext() {
        currentIndex = (currentIndex + 1) % images.length;
        openLightbox(currentIndex);
    }
    
    function showPrev() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        openLightbox(currentIndex);
    }
    
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (nextBtn) nextBtn.addEventListener('click', showNext);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            showNext();
        } else if (e.key === 'ArrowLeft') {
            showPrev();
        }
    });
}

// ============================================
// ENVELOPE ANIMATION (Optional for multi-page)
// ============================================

function initializeEnvelope() {

    const envelope = document.querySelector(".envelope");

    if (!envelope) return;

    envelope.addEventListener("click", () => {

        envelope.classList.toggle("open");

    });

}

// ============================================
// MUSIC PLAYER (Optional for multi-page)
// ============================================

function initializeMusicPlayer() {
    const audioPlayer = document.getElementById('audio-player');
    if (!audioPlayer) return;
    
    const playBtn = document.getElementById('play-btn');
    const progressBar = document.querySelector('.progress-bar');
    const progressFill = document.querySelector('.progress-fill');
    const timeDisplay = document.querySelector('.time-display');
    const volumeSlider = document.getElementById('volume-slider');
    const visualizer = document.querySelector('.music-visualizer');
    
    let isPlaying = false;
    
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            if (isPlaying) {
                audioPlayer.pause();
                playBtn.classList.remove('playing');
                if (visualizer) visualizer.classList.add('paused');
            } else {
                audioPlayer.play();
                playBtn.classList.add('playing');
                if (visualizer) visualizer.classList.remove('paused');
            }
            isPlaying = !isPlaying;
        });
    }
    
    audioPlayer.addEventListener('timeupdate', () => {
        if (progressFill && progressBar) {
            const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
            progressFill.style.width = progress + '%';
        }
        
        if (timeDisplay) {
            const currentMinutes = Math.floor(audioPlayer.currentTime / 60);
            const currentSeconds = Math.floor(audioPlayer.currentTime % 60);
            const durationMinutes = Math.floor(audioPlayer.duration / 60) || 0;
            const durationSeconds = Math.floor(audioPlayer.duration % 60) || 0;
            
            timeDisplay.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')} / ${durationMinutes}:${durationSeconds.toString().padStart(2, '0')}`;
        }
    });
    
    if (progressBar) {
        progressBar.addEventListener('click', (e) => {
            const rect = progressBar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            audioPlayer.currentTime = percent * audioPlayer.duration;
        });
    }
    
    if (volumeSlider) {
        volumeSlider.addEventListener('input', (e) => {
            audioPlayer.volume = e.target.value / 100;
        });
    }
    
    audioPlayer.addEventListener('ended', () => {
        isPlaying = false;
        if (playBtn) playBtn.classList.remove('playing');
        if (visualizer) visualizer.classList.add('paused');
        if (progressFill) progressFill.style.width = '0%';
    });
}

// ============================================
// SURPRISE SECTION (Optional for multi-page)
// ============================================

function initializeSurprise() {
    const surpriseBtn = document.getElementById('surprise-btn');
    const surprisePopup = document.getElementById('surprise-popup');
    const popupCloseBtn = document.querySelector('.popup-close-btn');
    
    if (!surpriseBtn) return;
    
    surpriseBtn.addEventListener('click', () => {
        createConfetti();
        createFireworks();
        createSparkles();
        createFlowerPetals();
        createFloatingHeartsSurprise();
        
        if (surprisePopup) {
            setTimeout(() => {
                surprisePopup.classList.add('active');
            }, 1500);
        }
    });
    
    if (popupCloseBtn) {
        popupCloseBtn.addEventListener('click', () => {
            if (surprisePopup) surprisePopup.classList.remove('active');
        });
    }
    
    if (surprisePopup) {
        surprisePopup.addEventListener('click', (e) => {
            if (e.target === surprisePopup) {
                surprisePopup.classList.remove('active');
            }
        });
    }
}

// ============================================
// CREATE CONFETTI
// ============================================

function createConfetti() {
    const colors = ['#FF6B9D', '#FFB6C1', '#E6E6FA', '#FFD700', '#FF69B4', '#00CED1'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 30);
    }
}

// ============================================
// CREATE FIREWORKS
// ============================================

function createFireworks() {
    const colors = ['#FF6B9D', '#FFB6C1', '#FFD700', '#FF69B4', '#00CED1', '#FF4500'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.left = Math.random() * 100 + '%';
            firework.style.top = Math.random() * 50 + '%';
            firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.appendChild(firework);
            
            setTimeout(() => {
                firework.remove();
            }, 1500);
        }, i * 200);
    }
}

// ============================================
// CREATE SPARKLES
// ============================================

function createSparkles() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }, i * 50);
    }
}

// ============================================
// CREATE FLOWER PETALS
// ============================================

function createFlowerPetals() {
    const colors = ['#FFB6C1', '#FFC0CB', '#FF69B4', '#FFDAB9', '#FFE4E1'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const petal = document.createElement('div');
            petal.className = 'flower-petal';
            petal.style.left = Math.random() * 100 + '%';
            petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            petal.style.animationDuration = (Math.random() * 3 + 3) + 's';
            document.body.appendChild(petal);
            
            setTimeout(() => {
                petal.remove();
            }, 5000);
        }, i * 100);
    }
}

// ============================================
// CREATE FLOATING HEARTS FOR SURPRISE
// ============================================

function createFloatingHeartsSurprise() {
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘'];
    
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100%';
            heart.style.animation = 'heartFloat 4s forwards';
            heart.style.zIndex = '9999';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 80);
    }
}

// ============================================
// PARALLAX EFFECT
// ============================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// ============================================
// CARD TILT EFFECT
// ============================================

document.querySelectorAll('.gallery-card, .reason-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

// ============================================
// BUTTON RIPPLE EFFECT
// ============================================

document.querySelectorAll('.explore-btn, .surprise-btn, .control-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = (e.clientX - rect.left - 10) + 'px';
        ripple.style.top = (e.clientY - rect.top - 10) + 'px';
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(20);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// MAGNETIC BUTTONS
// ============================================

document.querySelectorAll('.explore-btn, .surprise-btn').forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translate(0, 0) scale(1)';
    });
});

// ============================================
// TEXT REVEAL ANIMATION
// ============================================

function revealText(element) {
    const text = element.textContent;
    element.textContent = '';
    
    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.opacity = '0';
        span.style.animation = `fadeIn 0.05s ease forwards ${index * 0.03}s`;
        element.appendChild(span);
    });
}

// Apply to section titles
document.querySelectorAll('.section-title').forEach(title => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                revealText(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(title);
});

// ============================================
// GLASS REFLECTION EFFECT
// ============================================

document.querySelectorAll('.glassmorphism').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.1))`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.background = 'var(--glass-bg)';
    });
});

// ============================================
// PRELOAD IMAGES
// ============================================

const imagesToPreload = [
    'assets/images/Hero section.jpeg',
    'assets/images/Childhood image.jpeg',
    'assets/images/Selfie.jpeg',
    'assets/images/Love and fun.jpeg'
];

imagesToPreload.forEach(src => {
    const img = new Image();
    img.src = src;
});

// ============================================
// ERROR HANDLING
// ============================================

window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.message);
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Scroll-related calculations here
            ticking = false;
        });
        ticking = true;
    }
});

// ============================================
// ACCESSIBILITY
// ============================================

// Add keyboard navigation for gallery cards
document.querySelectorAll('.gallery-card').forEach((card, index) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `View image ${index + 1}`);
    
    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            card.click();
        }
    });
});

// ============================================
// CONSOLE MESSAGE
// ============================================

console.log('%c❤️ Made with love by Vishnu ❤️', 'font-size: 20px; color: #FF6B9D; font-weight: bold;');
console.log('%cThis website is dedicated to my lovely sister', 'font-size: 14px; color: #666;');
