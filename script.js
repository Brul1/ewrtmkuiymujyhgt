// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Theme Toggle Functionality
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('.theme-text');
    const body = document.body;
    
    // Check for saved theme preference or default to day mode
    const savedTheme = localStorage.getItem('theme') || 'day';
    if (savedTheme === 'night') {
        body.classList.remove('day-mode');
        body.classList.add('night-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        themeText.textContent = 'Light';
    } else {
        body.classList.remove('night-mode');
        body.classList.add('day-mode');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        themeText.textContent = 'Dark';
    }
    
    // Theme toggle event
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            if (body.classList.contains('night-mode')) {
                // Switch to day mode
                body.classList.remove('night-mode');
                body.classList.add('day-mode');
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
                themeText.textContent = 'Dark';
                localStorage.setItem('theme', 'day');
            } else {
                // Switch to night mode
                body.classList.remove('day-mode');
                body.classList.add('night-mode');
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
                themeText.textContent = 'Light';
                localStorage.setItem('theme', 'night');
            }
        });
    }
    
    // Form submission handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();
            
            // Simple validation
            if (!name || !phone || !email || !message) {
                showFormMessage('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission (in real app, you would send to server)
            setTimeout(() => {
                // Show success message
                showFormMessage(`Thank you ${name}! Your message has been received. We'll contact you at ${phone} or ${email} shortly.`, 'success');
                
                // Reset the form
                contactForm.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Log form data (in real app, send to server)
                console.log('Form submitted:', { name, phone, email, service, message });
            }, 2000);
        });
    }
    
    // Email validation helper
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Function to show form messages
    function showFormMessage(message, type) {
        // Remove any existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message ${type}`;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            padding: 18px 24px;
            margin: 20px 0;
            border-radius: 12px;
            font-weight: 500;
            font-size: 1rem;
            transition: all 0.4s ease;
            animation: fadeIn 0.5s ease;
        `;
        
        if (type === 'success') {
            messageDiv.style.backgroundColor = 'var(--accent)';
            messageDiv.style.color = 'white';
            messageDiv.style.border = '1px solid var(--accent-light)';
        } else {
            messageDiv.style.backgroundColor = 'var(--secondary)';
            messageDiv.style.color = 'white';
            messageDiv.style.border = '1px solid var(--secondary-light)';
        }
        
        // Insert after the form title or before the form
        const formTitle = document.querySelector('.contact-form h2');
        if (formTitle) {
            formTitle.insertAdjacentElement('afterend', messageDiv);
        } else {
            contactForm.insertBefore(messageDiv, contactForm.firstChild);
        }
        
        // Auto-remove message after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.opacity = '0';
                messageDiv.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    if (messageDiv.parentNode) {
                        messageDiv.remove();
                    }
                }, 300);
            }
        }, 5000);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calculate header height for offset
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Set current year in footer
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        const scrollTop = window.scrollY;
        
        if (scrollTop > 100) {
            header.style.padding = '0';
            header.style.boxShadow = '0 5px 25px rgba(0, 0, 0, 0.08)';
            header.style.backgroundColor = 'var(--header-bg)';
        } else {
            header.style.padding = '';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
            header.style.backgroundColor = 'var(--header-bg)';
        }
        
        // Scroll to top button visibility
        const scrollTopBtn = document.querySelector('.scroll-top');
        if (scrollTopBtn) {
            if (scrollTop > 500) {
                scrollTopBtn.classList.add('active');
            } else {
                scrollTopBtn.classList.remove('active');
            }
        }
    });
    
    // Create scroll to top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-top';
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollTopBtn);
    
    // Scroll to top functionality
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Fade-in animation on scroll
    const fadeElements = document.querySelectorAll('.service-card, .project-card, .stat-item, .about-image');
    
    const fadeObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(element => {
        element.classList.add('fade-in');
        fadeObserver.observe(element);
    });
    
    // Add CSS for fade-in animation
    const fadeStyle = document.createElement('style');
    fadeStyle.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(fadeStyle);
    
    // Contact form phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            // Format as +994 XX XXX XX XX
            if (value.length > 0) {
                value = '+994 ' + value;
            }
            
            e.target.value = value;
        });
    }
    
    // Add hover effect to all buttons
    const buttons = document.querySelectorAll('button, .cta-button, .submit-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
});