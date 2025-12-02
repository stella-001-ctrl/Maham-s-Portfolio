document.addEventListener('DOMContentLoaded', () => {
    // Select all navigation links and sections
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('section');

    // Function to set the active link
    const setActiveLink = () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 80; // Adjusted for fixed header height
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    };

    // Set active link on load and on scroll
    window.addEventListener('scroll', setActiveLink);
    setActiveLink(); // Initial check on page load
});