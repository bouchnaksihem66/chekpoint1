// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Explore Menu button functionality
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('button').forEach(button => {
        if (button.textContent.includes('Explore Menu')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const menuSection = document.querySelector('#menu');
                if (menuSection) {
                    menuSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    showNotification('Welcome to our menu! Discover our delicious dishes.', 'info');
                }
            });
        }
    });
});

// Update active nav link based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add to Cart button functionality
document.querySelectorAll('.btn-outline-danger').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const itemName = this.closest('.card').querySelector('.card-title').textContent;

        // Show toast notification
        showNotification(`${itemName} added to cart!`);
    });
});

// Contact form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.querySelector('#name').value;
        const email = document.querySelector('#email').value;
        const subject = document.querySelector('#subject').value;
        const message = document.querySelector('#message').value;

        // Validate form
        if (name && email && subject && message) {
            // Clear form
            contactForm.reset();
            showNotification('Message sent successfully! We\'ll be in touch soon.', 'success');
        } else {
            showNotification('Please fill in all fields.', 'error');
        }
    });
}

// Toast notification function
function showNotification(message, type = 'info') {
    const toast = document.createElement('div');
    let alertType;
    if (type === 'error') {
        alertType = 'danger';
    } else if (type === 'success') {
        alertType = 'success';
    } else {
        alertType = 'info';
    }
    toast.className = `alert alert-${alertType} alert-dismissible fade show position-fixed`;
    toast.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    toast.setAttribute('role', 'alert');

    toast.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    document.body.appendChild(toast);

    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// Reservation button functionality
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('button').forEach(button => {
        if (button.textContent.includes('Make a Reservation')) {
            button.addEventListener('click', function() {
                showNotification('Reservation request submitted! We\'ll confirm your booking shortly.', 'success');
            });
        }
    });
});

// Add smooth animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe menu cards
document.querySelectorAll('.menu-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Mobile menu close on link click
const navbarToggler = document.querySelector('.navbar-toggler');
const navbarCollapse = document.querySelector('.navbar-collapse');

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
            navbarToggler.click();
        }
    });
});

console.log('Restaurant website initialized successfully!');