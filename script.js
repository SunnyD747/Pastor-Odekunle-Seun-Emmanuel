document.addEventListener('DOMContentLoaded', () => {
    // --- Sticky Navbar ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });

    const closeMenu = () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    closeMenuBtn.addEventListener('click', closeMenu);

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // --- Current Year for Footer ---
    document.getElementById('year').textContent = new Date().getFullYear();

    // --- Scroll Animations (Intersection Observer) ---
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    // Add base animate class
    animatedElements.forEach(el => {
        el.classList.add('animate');
        // Add specific animation class from data attribute
        const animationType = el.getAttribute('data-animate');
        if (animationType) {
            el.classList.add(animationType);
        }
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));

    // --- Form Handling & WhatsApp/Email Integration ---
    const btnWhatsapp = document.getElementById('btn-whatsapp');
    const btnEmail = document.getElementById('btn-email');
    const form = document.getElementById('booking-form');

    // Replace with the actual phone number of the Pastor/Admin (include country code, no +)
    // Using the provided contact number for WhatsApp integration
    const WHATSAPP_NUMBER = '2348062267408'; 
    // Replace with the actual email
    const EMAIL_ADDRESS = 'pastor.office@jmmc-rccg.org';

    const getFormData = () => {
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const date = document.getElementById('date').value;
        const eventType = document.getElementById('eventType').value;
        const requirements = document.getElementById('requirements').value.trim();

        if (!name || !phone || !date || !eventType || !requirements) {
            alert('Please fill out all fields before submitting.');
            return null;
        }

        return { name, phone, date, eventType, requirements };
    };

    const formatMessage = (data) => {
        return `*New Event Booking Request - JMMC*%0A%0A` +
               `*Name/Organization:* ${data.name}%0A` +
               `*Phone:* ${data.phone}%0A` +
               `*Event Date:* ${data.date}%0A` +
               `*Event Type:* ${data.eventType}%0A` +
               `*Requirements:*%0A${data.requirements}`;
    };

    btnWhatsapp.addEventListener('click', () => {
        const data = getFormData();
        if (data) {
            // If jsPDF is available, generate PDF first
            if (window.jspdf) {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();

                // Document Styling & Content
                doc.setFontSize(22);
                doc.setTextColor(0, 51, 102); // JMMC Primary Blue
                doc.text('JMMC Booking Request Summary', 20, 30);
                
                doc.setFontSize(12);
                doc.setTextColor(50, 50, 50);
                
                // Form Data
                doc.text(`Name/Organization: ${data.name}`, 20, 50);
                doc.text(`Phone Number: ${data.phone}`, 20, 60);
                doc.text(`Event Date: ${data.date}`, 20, 70);
                doc.text(`Event Type: ${data.eventType}`, 20, 80);
                
                doc.setFont(undefined, 'bold');
                doc.text('Requirements & Logistics:', 20, 100);
                doc.setFont(undefined, 'normal');
                
                // Handle multi-line text wrapper for requirements
                const splitText = doc.splitTextToSize(data.requirements, 170);
                doc.text(splitText, 20, 110);
                
                // Footer
                doc.setFontSize(10);
                doc.setTextColor(150, 150, 150);
                doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 280);

                // Trigger Download
                doc.save('JMMC_Booking_Request.pdf');

                // Prepare WhatsApp Message indicating attachment
                const message = `*Hello JMMC, I would like to make a booking.*%0A%0A` +
                                `My name is ${data.name}. I have attached the PDF summary of my request to this message. Please review it.`;
                const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
                
                // Slight delay to ensure download begins before leaving/opening new tab
                setTimeout(() => {
                    window.open(whatsappUrl, '_blank');
                }, 1000);

            } else {
                // Fallback to plain text if jsPDF fails to load
                const message = formatMessage(data);
                const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
                window.open(whatsappUrl, '_blank');
            }
        }
    });

    btnEmail.addEventListener('click', () => {
        const data = getFormData();
        if (data) {
            const subject = encodeURIComponent(`New Booking Request: ${data.eventType} - ${data.name}`);
            // Use decoded message for email body (replace %0A with \n)
            const body = formatMessage(data).replace(/%0A/g, '\n').replace(/\*/g, ''); 
            const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${encodeURIComponent(body)}`;
            window.location.href = mailtoUrl;
        }
    });
});
