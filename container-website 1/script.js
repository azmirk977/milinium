// Mobile menu toggle
function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// Contact form submit
document.getElementById('contact-form').addEventListener('submit', function(e){
    e.preventDefault();
    const messageElement = document.getElementById('contact-message');
    messageElement.textContent = 'Thank you! We received your request.';
    messageElement.classList.remove('hidden');
    setTimeout(() => { this.reset(); }, 3000);
});
