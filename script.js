// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all fade-in-up elements
    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navButtons = document.querySelector('.nav-buttons');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            navButtons.classList.toggle('active');
        });
    }

    // Modal functionality
    const modal = document.getElementById('roleModal');
    const signInBtn = document.getElementById('signInBtn');
    const signUpBtn = document.getElementById('signUpBtn');
    const bannerSignUpBtn = document.getElementById('bannerSignUpBtn');
    const closeModal = document.querySelector('.close-modal');
    const roleCards = document.querySelectorAll('.role-card');

    // Track which action triggered the modal
    let currentAction = 'signin'; // 'signin' or 'signup'

    function openModal(action) {
        currentAction = action || 'signin';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModalFunc() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (signInBtn) signInBtn.addEventListener('click', function() { openModal('signin'); });
    if (signUpBtn) signUpBtn.addEventListener('click', function() { openModal('signup'); });
    if (bannerSignUpBtn) bannerSignUpBtn.addEventListener('click', function() { openModal('signup'); });
    if (closeModal) closeModal.addEventListener('click', closeModalFunc);

    // Close modal on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModalFunc();
        }
    });

    // Role card selection
    roleCards.forEach(card => {
        card.addEventListener('click', function() {
            const role = this.dataset.role;
            console.log('Selected role:', role, 'Action:', currentAction);
            
            // Redirect based on role and action selection
            if (currentAction === 'signup') {
                if (role === 'student') {
                    window.location.href = 'register.html';
                } else if (role === 'professor') {
                    window.location.href = 'professor-register.html';
                }
            } else {
                // signin
                if (role === 'student') {
                    window.location.href = 'login.html';
                } else if (role === 'professor') {
                    window.location.href = 'professor-login.html';
                }
            }
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(26, 26, 46, 0.98)';
        } else {
            navbar.style.backgroundColor = 'rgba(26, 26, 46, 0.95)';
        }
    });
});