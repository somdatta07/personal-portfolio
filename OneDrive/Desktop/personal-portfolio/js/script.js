const themeToggle = document.getElementById('theme-toggle');
const contactForm = document.getElementById('contact-form');

// Dark Mode Logic
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let targetTheme = 'light';

    if (currentTheme !== 'dark') {
        targetTheme = 'dark';
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }

    document.documentElement.setAttribute('data-theme', targetTheme);
});

// Form Validation Logic
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;

    if (!email.includes('@')) {
        alert('Please enter a valid email address.');
    } else {
        alert('Thank you! Your message was sent successfully.');
        contactForm.reset();
    }
});
