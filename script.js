/**
 * Joshi & Partners CA - Landing Page Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Sticky Header Scroll Effect ---
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    const closeMenu = () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    };

    hamburger.addEventListener('click', toggleMenu);
    navLinks.forEach(link => link.addEventListener('click', closeMenu));

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            closeMenu();
        }
    });

    // --- Consultation Modal Handling ---
    const consultationBtn = document.getElementById('consultationBtn');
    const heroConsultationBtn = document.getElementById('heroConsultationBtn');
    const closeBtn = document.getElementById('closeModal');
    const modal = document.getElementById('consultationModal');
    const consultationForm = document.getElementById('consultationForm');
    const modalSuccessMsg = document.getElementById('modalSuccess');

    const openModal = (e) => {
        e.preventDefault();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scroll
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scroll
        consultationForm.reset();
        modalSuccessMsg.style.display = 'none';
        consultationForm.style.display = 'block';
    };

    if (consultationBtn) consultationBtn.addEventListener('click', openModal);
    if (heroConsultationBtn) heroConsultationBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    // Close modal by clicking overlay
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // --- Consultation Form Submission ---
    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simple validation
            const name = document.getElementById('modalName').value.trim();
            const email = document.getElementById('modalEmail').value.trim();
            const phone = document.getElementById('modalPhone').value.trim();
            const service = document.getElementById('modalService').value;

            if (!name || !email || !phone || !service) {
                alert('Please fill out all required fields.');
                return;
            }

            // Simulate form submission success
            consultationForm.style.display = 'none';
            modalSuccessMsg.style.display = 'block';
            modalSuccessMsg.textContent = `Thank you, ${name}! Your consultation request for ${service} has been received. We will contact you within 24 business hours.`;

            // Auto close after 3 seconds
            setTimeout(closeModal, 4000);
        });
    }

    // --- Contact Form Submission ---
    const contactForm = document.getElementById('contactForm');
    const contactSuccessMsg = document.getElementById('contactSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation
            const name = document.getElementById('contactName').value.trim();
            const email = document.getElementById('contactEmail').value.trim();
            const phone = document.getElementById('contactPhone').value.trim();
            const subject = document.getElementById('contactSubject').value.trim();
            const message = document.getElementById('contactMessage').value.trim();

            if (!name || !email || !phone || !subject || !message) {
                alert('Please fill out all required fields.');
                return;
            }

            // Simulate success
            contactForm.style.display = 'none';
            contactSuccessMsg.style.display = 'block';
            contactSuccessMsg.textContent = `Thank you, ${name}! Your message has been sent successfully. We will get back to you shortly.`;
            
            // Reset and restore form after 5 seconds
            setTimeout(() => {
                contactForm.reset();
                contactSuccessMsg.style.display = 'none';
                contactForm.style.display = 'block';
            }, 6000);
        });
    }
});
