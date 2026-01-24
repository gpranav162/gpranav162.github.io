// 1. Theme Toggle Logic
const toggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check for saved user preference
const currentTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', currentTheme);

toggleBtn.addEventListener('click', () => {
    let theme = htmlElement.getAttribute('data-theme');
    let newTheme = theme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// 2. Accordion Logic (The Senthur Style)
const accordions = document.querySelectorAll('.accordion-header');

accordions.forEach(acc => {
    acc.addEventListener('click', function() {
        // Close all other panels? (Optional - remove this block if you want multiple open at once)
        const currentActive = document.querySelector('.accordion-header.active');
        if (currentActive && currentActive !== this) {
            currentActive.classList.remove('active');
            currentActive.nextElementSibling.style.maxHeight = null;
        }

        // Toggle current
        this.classList.toggle('active');
        const panel = this.nextElementSibling;
        
        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        }
    });
});

// 3. Name Badge Reset
function resetView() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Close all sections
    accordions.forEach(acc => {
        acc.classList.remove('active');
        acc.nextElementSibling.style.maxHeight = null;
    });
}
