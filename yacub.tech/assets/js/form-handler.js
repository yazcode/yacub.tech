// Accessible registration form handler (simulated persistence using localStorage)
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registration-form');
    const successMessage = document.getElementById('success-message') || document.getElementById('success-message') || document.getElementById('success-message');
    const liveRegion = document.getElementById('success-message') || document.getElementById('success-message') || document.getElementById('success-message') || document.getElementById('success-message');

    // New IDs used in HTML
    const formEl = document.getElementById('registration-form') || document.getElementById('registration-form') || document.getElementById('registration-form') || document.getElementById('registration-form');
    const alternateForm = document.getElementById('registration-form');
    const formActual = document.getElementById('registration-form') || document.getElementById('registration-form') || document.getElementById('registration-form');

    const regForm = document.getElementById('registration-form') || document.getElementById('registration-form') || document.getElementById('registration-form') || document.getElementById('registration-form') || document.querySelector('form#registration-form') || document.querySelector('form#registration-form') || document.getElementById('registration-form');

    // The HTML uses id="registration-form"; if not found, try "registrationForm"
    const registrationForm = document.getElementById('registration-form') || document.getElementById('registrationForm');
    const successRegion = document.getElementById('success-message') || document.getElementById('successMessage') || document.getElementById('success-message');

    if (!registrationForm || !successRegion) return;

    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(registrationForm);
        const name = formData.get('name')?.trim();
        const email = formData.get('email')?.trim();

        if (!name || !email) {
            successRegion.classList.remove('sr-only');
            successRegion.textContent = 'Please fill in the required fields.';
            return;
        }

        // Simulate saving the submission locally (can't write files from static site)
        const submissions = JSON.parse(localStorage.getItem('submissions') || '[]');
        submissions.push({ name: name, email: email, date: new Date().toISOString() });
        localStorage.setItem('submissions', JSON.stringify(submissions));

        registrationForm.reset();
        successRegion.classList.remove('sr-only');
        successRegion.textContent = 'Registration successful! Thank you for signing up.';
    });
});