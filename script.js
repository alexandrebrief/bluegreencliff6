// Initialisation au chargement
document.addEventListener('DOMContentLoaded', function() {
    // 1. Gestion des cookies (persistante)
    initCookieConsent();
    
    // 2. Canvas visualizer
    initVisualizer();
    
    // 3. Navigation mobile
    initMobileNav();
    
    // 4. Formulaire de contact
    initContactForm();
    
    // 5. Formulaire de notification billeterie
    initNotificationForm();
    
    // 6. Animations au scroll
    initScrollAnimations();
    
    // 7. Effets interactifs
    initInteractiveEffects();
});

// 1. Gestion des cookies (persistante)
function initCookieConsent() {
    const cookieBanner = document.getElementById('cookieConsent');
    const acceptBtn = document.getElementById('acceptCookies');
    const rejectBtn = document.getElementById('rejectCookies');
    
    // Vérifier si l'utilisateur a déjà fait un choix
    const cookieConsent = localStorage.getItem('bluegreencliff_cookie_consent');
    
    // Ne pas afficher si déjà accepté ou refusé
    if (!cookieConsent) {
        // Afficher la bannière après 1 seconde
        setTimeout(() => {
            if (cookieBanner) {
                cookieBanner.style.display = 'block';
            }
        }, 1000);
    }
    
    // Accepter les cookies
    if (acceptBtn) {
        acceptBtn.addEventListener('click', function() {
            localStorage.setItem('bluegreencliff_cookie_consent', 'accepted');
            localStorage.setItem('bluegreencliff_cookie_date', new Date().toISOString());
            
            // Masquer la bannière
            if (cookieBanner) {
                cookieBanner.style.display = 'none';
            }
            
            // Initialiser les cookies acceptés
            initAcceptedCookies();
        });
    }
    
    // Refuser les cookies
    if (rejectBtn) {
        rejectBtn.addEventListener('click', function() {
            localStorage.setItem('bluegreencliff_cookie_consent', 'rejected');
            localStorage.setItem('bluegreencliff_cookie_date', new Date().toISOString());
            
            // Masquer la bannière
            if (cookieBanner) {
                cookieBanner.style.display = 'none';
            }
            
            // Supprimer les cookies existants
            clearCookies();
        });
    }
}

function initAcceptedCookies() {
    // Cookies d'analyse (simulé)
    localStorage.setItem('analytics_enabled', 'true');
    
    // Cookie de session
    const sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('session_id', sessionId);
    
    console.log('Cookies acceptés et initialisés');
}

function clearCookies() {
    // Supprimer les cookies d'analyse
    localStorage.removeItem('analytics_enabled');
    localStorage.removeItem('session_id');
    
    console.log('Cookies refusés - données nettoyées');
}

// 2. Canvas visualizer
function initVisualizer() {
    const canvas = document.getElementById('visualizer');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    function createParticles(count) {
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speedX: Math.random() * 0.5 - 0.25,
                speedY: Math.random() * 0.5 - 0.25,
                color: i % 3 === 0 ? '#4f4c7f' : i % 3 === 1 ? '#5db0ab' : '#8a84e2',
                opacity: Math.random() * 0.3 + 0.1
            });
        }
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
            
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.globalAlpha = particle.opacity;
            ctx.fill();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    resizeCanvas();
    createParticles(30);
    animateParticles();
    
    window.addEventListener('resize', function() {
        resizeCanvas();
        createParticles(30);
    });
}

// 3. Navigation mobile
function initMobileNav() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Fermer le menu en cliquant sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
    
    // Effet de changement d'opacité au scroll
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('.glass-nav');
        if (window.scrollY > 100) {
            nav.style.backdropFilter = 'blur(20px)';
            nav.style.backgroundColor = 'rgba(79, 76, 127, 0.3)';
        } else {
            nav.style.backdropFilter = 'blur(10px)';
            nav.style.backgroundColor = 'var(--glass-bg)';
        }
    });
}

// 4. Formulaire de contact
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        const formStatus = document.getElementById('formStatus');
        
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Récupérer les données
            const formData = new FormData(contactForm);
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            // État de chargement
            submitBtn.innerHTML = '<span>Envoi en cours...</span><i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            
            if (formStatus) {
                formStatus.textContent = '';
                formStatus.className = 'form-status';
                formStatus.style.display = 'none';
            }
            
            try {
                // Envoyer à Formspree
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    // Succès
                    if (formStatus) {
                        formStatus.textContent = 'Message envoyé avec succès !';
                        formStatus.className = 'form-status success';
                        formStatus.style.display = 'block';
                    }
                    contactForm.reset();
                } else {
                    // Erreur
                    if (formStatus) {
                        formStatus.textContent = 'Erreur lors de l\'envoi. Veuillez réessayer.';
                        formStatus.className = 'form-status error';
                        formStatus.style.display = 'block';
                    }
                }
            } catch (error) {
                // Erreur réseau
                if (formStatus) {
                    formStatus.textContent = 'Erreur réseau. Veuillez vérifier votre connexion.';
                    formStatus.className = 'form-status error';
                    formStatus.style.display = 'block';
                }
            } finally {
                // Restaurer le bouton
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Cacher le message après 5 secondes
                setTimeout(() => {
                    if (formStatus) {
                        formStatus.style.display = 'none';
                    }
                }, 5000);
            }
        });
    }
}

// 5. Formulaire de notification billeterie
function initNotificationForm() {
    const notificationForm = document.getElementById('notificationForm');
    
    if (notificationForm) {
        const notificationStatus = document.getElementById('notificationStatus');
        
        notificationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = document.getElementById('notificationEmail');
            const email = emailInput.value.trim();
            
            // Validation
            if (!email || !email.includes('@')) {
                if (notificationStatus) {
                    notificationStatus.textContent = 'Veuillez entrer une adresse email valide.';
                    notificationStatus.className = 'notification-status error';
                    notificationStatus.style.display = 'block';
                }
                return;
            }
            
            // Simuler l'enregistrement
            let notifications = JSON.parse(localStorage.getItem('billeterie_notifications') || '[]');
            if (!notifications.includes(email)) {
                notifications.push(email);
                localStorage.setItem('billeterie_notifications', JSON.stringify(notifications));
            }
            
            // Message de succès
            if (notificationStatus) {
                notificationStatus.textContent = 'Merci ! Vous serez informé des dates de concerts.';
                notificationStatus.className = 'notification-status success';
                notificationStatus.style.display = 'block';
            }
            
            // Réinitialiser le formulaire
            emailInput.value = '';
            
            // Cacher le message après 5 secondes
            setTimeout(() => {
                if (notificationStatus) {
                    notificationStatus.style.display = 'none';
                }
            }, 5000);
        });
    }
}

// 6. Animations au scroll
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Animation pour les cartes
                if (entry.target.classList.contains('city-card')) {
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.opacity = '1';
                }
                
                if (entry.target.classList.contains('biographie-section')) {
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.opacity = '1';
                }
                
                if (entry.target.classList.contains('video-section')) {
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.opacity = '1';
                }
                
                if (entry.target.classList.contains('form-section')) {
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.opacity = '1';
                }
            }
        });
    }, observerOptions);
    
    // Observer les éléments
    document.querySelectorAll('.city-card, .biographie-section, .video-section, .form-section').forEach(element => {
        element.style.transform = 'translateY(30px)';
        element.style.opacity = '0';
        element.style.transition = 'transform 0.6s ease, opacity 0.6s ease';
        observer.observe(element);
    });
    
    // Animation du titre de section
    document.querySelectorAll('.section-title').forEach(title => {
        title.style.transform = 'translateY(30px)';
        title.style.opacity = '0';
        title.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
        
        const titleObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.opacity = '1';
                }
            });
        }, { threshold: 0.5 });
        
        titleObserver.observe(title);
    });
}

// 7. Effets interactifs
function initInteractiveEffects() {
    // Effet de survol sur les cartes
    document.querySelectorAll('.city-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.city-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2)';
                icon.style.color = '#8a84e2';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.city-icon');
            if (icon) {
                icon.style.transform = 'scale(1)';
                icon.style.color = '#5db0ab';
            }
        });
    });
    
    // Effet de survol sur les boutons
    document.querySelectorAll('.submit-btn, .notification-btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Effet de parallaxe sur les éléments flottants
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const circles = document.querySelectorAll('.floating-circle');
        const notes = document.querySelectorAll('.floating-note');
        
        circles.forEach((circle, index) => {
            const speed = 0.1 + (index * 0.05);
            const yPos = -(scrolled * speed);
            circle.style.transform = `translateY(${yPos}px)`;
        });
        
        notes.forEach((note, index) => {
            const speed = 0.15 + (index * 0.05);
            const yPos = -(scrolled * speed);
            note.style.transform = `translateY(${yPos}px)`;
        });
    });
    
    // Effet de glitch aléatoire
    const glitchText = document.querySelector('.glitch');
    if (glitchText) {
        setInterval(() => {
            glitchText.style.animation = 'none';
            void glitchText.offsetWidth;
            glitchText.style.animation = null;
        }, 8000);
    }
}