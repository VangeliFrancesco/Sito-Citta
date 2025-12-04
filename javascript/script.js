// JavaScript personalizzato per il sito di Roma

// Funzione per inizializzare il sito
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sito di Roma caricato con successo!');
    
    // Aggiunge animazione di fade-in agli elementi
    addFadeInAnimation();
    
    // Gestisce il comportamento dei link attivi nella navbar
    highlightActiveNavLink();
    
    // Aggiunge effetti hover personalizzati alle card
    enhanceCardInteractions();
});

// Funzione per aggiungere animazione di fade-in
function addFadeInAnimation() {
    const elementsToAnimate = document.querySelectorAll('.card, .row.mb-5');
    
    elementsToAnimate.forEach((element, index) => {
        // Aggiunge un ritardo progressivo per un effetto a cascata
        element.style.animationDelay = `${index * 0.1}s`;
        element.classList.add('fade-in');
    });
}

// Funzione per evidenziare il link attivo nella navbar
function highlightActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        
        // Rimuove la classe 'active' da tutti i link
        link.classList.remove('active');
        
        // Aggiunge la classe 'active' al link corrente
        if (linkHref === currentPage || 
           (currentPage === '' && linkHref === 'index.html') ||
           (currentPage === undefined && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Funzione per migliorare le interazioni con le card
function enhanceCardInteractions() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        // Aggiunge un effetto di ombra più pronunciato al passaggio del mouse
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        });
        
        // Aggiunge un effetto di click
        card.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        card.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Funzione per gestire il caricamento lazy delle immagini
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Funzione per gestire il cambio tema (chiaro/scuro)
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        body.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

// Verifica e applica il tema salvato al caricamento della pagina
function applySavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.body.setAttribute('data-theme', savedTheme);
    }
}

// Inizializza il tema al caricamento della pagina
applySavedTheme();