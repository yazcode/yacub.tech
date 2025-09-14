// Handle scroll-triggered animations
document.addEventListener('DOMContentLoaded', function() {
    // Get all elements with animation classes
    const slideElements = document.querySelectorAll('.slide-in, .fade-up, .fade-in-delay, .scale-in');
    
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add stagger effect for child elements
                const children = entry.target.querySelectorAll('.stagger-item');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('visible');
                    }, index * 100); // 100ms delay between each item
                });
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe each animated element
    slideElements.forEach(element => {
        observer.observe(element);
    });

    // Add hover state listeners for tilt effect
    document.querySelectorAll('.tilt-on-hover').forEach(elem => {
        elem.addEventListener('mousemove', handleTilt);
        elem.addEventListener('mouseleave', resetTilt);
    });
});

// 3D tilt effect
function handleTilt(e) {
    const box = this.getBoundingClientRect();
    const xPos = (e.clientX - box.left) / box.width;
    const yPos = (e.clientY - box.top) / box.height;
    
    const xOffset = (xPos - 0.5) * 20; // Max 10 degree rotation
    const yOffset = (yPos - 0.5) * 20;
    
    this.style.transform = `perspective(1000px) rotateX(${-yOffset}deg) rotateY(${xOffset}deg) scale3d(1.05, 1.05, 1.05)`;
}

function resetTilt() {
    this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
}