// Mobile navigation toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// EmailJS Contact Form Integration with Custom Pop-up Notification
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerText;
    submitBtn.innerText = 'Sending...';
    submitBtn.disabled = true;
    
    const templateParams = {
        from_name: document.getElementById('from_name').value,
        from_email: document.getElementById('from_email').value,
        message: document.getElementById('message').value
    };

    // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual EmailJS credentials
    emailjs.send('pC8qX8szrm3Jkz6lu', 'pC8qX8szrm3Jkz6lu', templateParams)
        .then(function(response) {
            showPopup('Done! Message sent successfully.', 'success');
            contactForm.reset();
            submitBtn.innerText = originalBtnText;
            submitBtn.disabled = false;
        }, function(error) {
            showPopup('Failed to send message, please try again.', 'error');
            console.log('FAILED...', error);
            submitBtn.innerText = originalBtnText;
            submitBtn.disabled = false;
        });
});

// Helper function to create a stylish popup notification dynamically
function showPopup(message, type) {
    const existingPopup = document.querySelector('.custom-popup');
    if (existingPopup) existingPopup.remove();

    const popup = document.createElement('div');
    popup.className = `custom-popup ${type}`;
    popup.innerText = message;
    
    Object.assign(popup.style, {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        backgroundColor: type === 'success' ? '#10b981' : '#ef4444',
        color: '#ffffff',
        padding: '15px 25px',
        borderRadius: '8px',
        boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
        fontFamily: 'Inter, sans-serif',
        fontWeight: '600',
        zIndex: '10000',
        transition: 'all 0.3s ease'
    });

    document.body.appendChild(popup);

    setTimeout(() => {
        popup.style.opacity = '0';
        setTimeout(() => popup.remove(), 300);
    }, 3500);
}