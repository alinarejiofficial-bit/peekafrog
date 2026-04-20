document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    
    // Header scroll background effect
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        
        // Header styling
        if (scrolled > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.9)';
            header.style.backdropFilter = 'blur(10px)';
            header.style.height = '70px';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)';
        } else {
            header.style.background = 'transparent';
            header.style.backdropFilter = 'none';
            header.style.height = '90px';
            header.style.boxShadow = 'none';
        }

        // Parallax effect for hero images (all instances)
        const heroParallaxes = document.querySelectorAll('.hero-parallax-container');
        heroParallaxes.forEach(container => {
            // Get the bounding box to calculate relative scroll
            const rect = container.parentElement.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const relativeScroll = window.innerHeight - rect.top;
                container.style.transform = `translateY(${relativeScroll * 0.1}px)`;
            }
        });
    });

    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card, .section-title, .hero-text').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(el);
    });

    // Add visible class styling via JS injection (keeping CSS clean)
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Simple click handlers for buttons
    document.querySelectorAll('.btn-primary, .icon-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (e.target.tagName !== 'A') {
                e.preventDefault();
                console.log('Button clicked:', btn.id || 'primary btn');
            }
        });
    });
});
