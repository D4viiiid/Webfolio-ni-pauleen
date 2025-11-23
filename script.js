// Smooth scrolling for navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Contact button scroll to contact section
document.querySelector('.contact-btn').addEventListener('click', function() {
    const contactSection = document.querySelector('#contact');
    const headerHeight = document.querySelector('header').offsetHeight;
    const targetPosition = contactSection.offsetTop - headerHeight;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
});

// Active navigation highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Form submission handler
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    
    // Show custom notification
    showNotification('Thank you for your message! I will get back to you soon.');
    
    this.reset();
});

// Custom notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <h3>This page says</h3>
            <p>${message}</p>
            <button class="notification-ok" onclick="closeNotification(this)">OK</button>
        </div>
    `;
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
}

function closeNotification(button) {
    const notification = button.closest('.custom-notification');
    notification.classList.remove('show');
    setTimeout(() => {
        notification.remove();
    }, 300);
}

// Intersection Observer for fade-in animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Add fade-in class for animations
const style = document.createElement('style');
style.textContent = `
    section {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    section.fade-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    nav a.active {
        color: #C9A882;
        font-weight: 600;
    }
    
    .custom-notification {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(87, 64, 50, 0.9);
        backdrop-filter: blur(5px);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .custom-notification.show {
        opacity: 1;
    }
    
    .notification-content {
        background: #F5E6D8;
        border-radius: 15px;
        padding: 40px 50px;
        max-width: 450px;
        text-align: left;
        box-shadow: 0 20px 60px rgba(87, 64, 50, 0.4);
        animation: notificationSlide 0.3s ease;
    }
    
    @keyframes notificationSlide {
        from {
            transform: translateY(-30px);
        }
        to {
            transform: translateY(0);
        }
    }
    
    .notification-content h3 {
        font-family: 'Crimson Text', serif;
        font-size: 20px;
        font-weight: 700;
        color: #574032;
        margin: 0 0 20px 0;
    }
    
    .notification-content p {
        font-family: 'Crimson Text', serif;
        font-size: 16px;
        line-height: 1.6;
        color: #574032;
        margin: 0 0 30px 0;
    }
    
    .notification-ok {
        background: #574032;
        color: #F5DDCB;
        border: none;
        padding: 12px 40px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        border-radius: 5px;
        transition: all 0.3s ease;
        float: right;
    }
    
    .notification-ok:hover {
        background: #4A3328;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(87, 64, 50, 0.3);
    }
`;
document.head.appendChild(style);

// Initialize first section
document.querySelector('#home').classList.add('fade-in');

// Testimonials Modal Functions
function openTestimonialsModal() {
    const modal = document.getElementById('testimonials-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeTestimonialsModal() {
    const modal = document.getElementById('testimonials-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.getElementById('testimonials-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeTestimonialsModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeTestimonialsModal();
    }
});
