document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggling logic for Dark and Light mode
    const themeBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Default to dark mode as it suits a gaming site best
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Tab Navigation Logic
    const navButtons = document.querySelectorAll('.nav-btn, .switch-link');
    const tabPanes = document.querySelectorAll('.tab-pane');

    // Mobile menu logic
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinksContainer = document.getElementById('nav-links');

    mobileMenuBtn?.addEventListener('click', () => {
        navLinksContainer.classList.toggle('show');
        mobileMenuBtn.classList.toggle('active');
    });

    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = btn.getAttribute('data-target');
            if (!targetId) return;

            // Highlight active navigation button
            if (btn.classList.contains('nav-btn')) {
                document.querySelectorAll('.navbar .nav-btn').forEach(nav => {
                    nav.classList.remove('active');
                });
                
                // Keep the products tab active if the "Shop Now" homepage CTA is clicked
                if (!btn.closest('.navbar')) {
                    document.querySelector('.navbar .nav-btn[data-target="products"]').classList.add('active');
                } else {
                    btn.classList.add('active');
                }
            } else if (btn.classList.contains('switch-link')) {
                 document.querySelectorAll('.navbar .nav-btn').forEach(nav => {
                    nav.classList.remove('active');
                });
                // Find matching nav element for the auth pages
                const matchingNav = document.querySelector(`.navbar .nav-btn[data-target="${targetId}"]`);
                if(matchingNav) matchingNav.classList.add('active');
            }

            // Hide all tab panes, and display target tab
            tabPanes.forEach(pane => {
                pane.classList.remove('active');
            });
            document.getElementById(targetId).classList.add('active');
            
            // Close mobile menu if open
            if(navLinksContainer && navLinksContainer.classList.contains('show')) {
                navLinksContainer.classList.remove('show');
                mobileMenuBtn.classList.remove('active');
            }
            
            // Scroll safely to the top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Form Mock Submissions Validation
    document.getElementById('login-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Logging in...');
    });

    document.getElementById('register-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Account Created successfully!');
    });
});
