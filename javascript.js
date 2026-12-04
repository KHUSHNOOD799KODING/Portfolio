document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('portfolio-theme');

    // Apply saved theme or default to light
    if (savedTheme === 'dark') {
        htmlElement.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
    }

    // Toggle function
    toggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');

        if (currentTheme === 'dark') {
            htmlElement.removeAttribute('data-theme');
            themeIcon.textContent = '🌙';
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            htmlElement.setAttribute('data-theme', 'dark');
            themeIcon.textContent = '☀️';
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });
});