// Get lightbox elements
const overlay = document.getElementById('lightboxOverlay');
const overlayImg = overlay.querySelector('img');
const projectImages = document.querySelectorAll('.card img');

// Function to open lightbox
function openLightbox(src) {
    overlayImg.src = src;
    overlay.style.display = 'flex';
    overlayImg.style.opacity = 0;
    setTimeout(() => {
        overlayImg.style.transition = 'opacity 0.3s ease';
        overlayImg.style.opacity = 1;
    }, 50);
}

// Function to close lightbox
function closeLightbox() {
    overlayImg.style.opacity = 0;
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 300);
}

// Add click event to each project image
projectImages.forEach(img => {
    img.addEventListener('click', () => openLightbox(img.src));
});

// Close when clicking outside the image
overlay.addEventListener('click', (e) => {
    if (e.target !== overlayImg) closeLightbox();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});
