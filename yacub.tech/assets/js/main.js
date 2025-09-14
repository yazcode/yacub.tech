// This file contains JavaScript code for general functionality, such as handling navigation and interactivity.

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for same-page internal links
    const links = document.querySelectorAll('a[href^="#"]');
    for (const link of links) {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId && document.querySelector(targetId)) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Responsive navigation menu toggle
    const menuToggle = document.querySelectorAll('.menu-toggle');
    menuToggle.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const controls = this.getAttribute('aria-controls');
            const navMenu = document.getElementById(controls);
            if (!navMenu) return;
            const isActive = navMenu.classList.toggle('active');
            this.setAttribute('aria-expanded', isActive ? 'true' : 'false');
        });
    });
});