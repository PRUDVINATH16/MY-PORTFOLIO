document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.querySelector('.float-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            header.style.background = 'rgba(224, 229, 236, 0.95)';
        } else {
            header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
            header.style.background = 'rgba(224, 229, 236, 0.85)';
        }
    });

    // Smooth Scroll for "View My Work"
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    /* =========================================
       ADVANCED LIGHTBOX LOGIC
       ========================================= */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lbFilename = document.getElementById('lb-filename');
    const lbCounter = document.getElementById('lb-counter');
    
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lb-prev');
    const nextBtn = document.querySelector('.lb-next');
    
    let currentImages = []; // Stores image objects {src, alt}
    let currentIndex = 0;

    // 1. Select all project groups
    const projectGrids = document.querySelectorAll('.gallery-group');

    projectGrids.forEach(grid => {
        const images = grid.querySelectorAll('img');
        
        images.forEach((img, index) => {
            img.addEventListener('click', () => {
                // Populate array with src AND alt text
                currentImages = Array.from(images).map(i => ({
                    src: i.src,
                    alt: i.alt || 'System Image'
                }));
                currentIndex = index;
                openLightbox();
            });
        });
    });

    function openLightbox() {
        lightbox.classList.add('active');
        updateContent();
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    function updateContent() {
        // Fade out effect
        lightboxImg.style.opacity = 0.5;
        
        setTimeout(() => {
            const currentItem = currentImages[currentIndex];
            lightboxImg.src = currentItem.src;
            lbFilename.textContent = currentItem.alt.toUpperCase(); // Show Alt text as filename
            
            // Update Counter (e.g., 01 / 06)
            let currentNum = (currentIndex + 1).toString().padStart(2, '0');
            let totalNum = currentImages.length.toString().padStart(2, '0');
            lbCounter.textContent = `${currentNum} / ${totalNum}`;
            
            lightboxImg.style.opacity = 1;
        }, 150);
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % currentImages.length; 
        updateContent();
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length; 
        updateContent();
    }

    // Event Listeners
    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', showNext);
    prevBtn.addEventListener('click', showPrev);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });

    const sendBtn = document.getElementById("sendBtn");
    const whatsappMsg = document.getElementById("whatsappMsg");
    
    // Updated with your number + Country Code (91)
    const targetNumber = "919398927019"; 

    if(sendBtn && whatsappMsg) {
        sendBtn.addEventListener("click", () => {
            const userText = whatsappMsg.value;
            const encodedText = encodeURIComponent(userText);
            const waLink = `https://wa.me/${targetNumber}?text=${encodedText}`;
            window.open(waLink, '_blank');
        });
    }
});