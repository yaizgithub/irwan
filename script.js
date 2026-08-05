document.addEventListener('DOMContentLoaded', () => {

    // --- Scroll Animation Observer ---
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once faded in
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // --- WhatsApp Direct Link Configuration ---
    // User configuration
    const phoneNumber = "6281356982769"; // Nomor WhatsApp Bapak Irwan (+62 813-5698-2769)
    const baseMessage = "Halo Bapak Irwan (Mitra Resmi OlyLife), saya mengunjungi website Anda dan tertarik untuk mendapatkan informasi lebih lanjut mengenai OlyLife Tera-P90.";

    // Encode message for URL
    const encodedMessage = encodeURIComponent(baseMessage);
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Apply WhatsApp link to all relevant buttons
    const waLinks = document.querySelectorAll('.wa-link, .main-wa-btn');

    waLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // Open WhatsApp in a new tab
            window.open(waUrl, '_blank');
        });
    });

    // --- Add subtle parallax effect to Hero ---
    const heroSection = document.querySelector('.hero-section');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (heroSection && scrolled < heroSection.offsetHeight) {
            heroSection.style.backgroundPosition = `center ${scrolled * 0.4}px`;
        }
    });
});
