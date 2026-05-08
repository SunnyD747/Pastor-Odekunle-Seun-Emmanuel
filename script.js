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
    const EMAIL_ADDRESS = 'Odekunleseun@yahoo.com';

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
                
                const pageWidth = doc.internal.pageSize.getWidth();
                const pageHeight = doc.internal.pageSize.getHeight();
                let yPosition = 15;

                // Header Background
                doc.setFillColor(0, 51, 102); // Dark Blue
                doc.rect(0, 0, pageWidth, 45, 'F');

                // Header Text - Ministry Name
                doc.setTextColor(255, 255, 255);
                doc.setFontSize(24);
                doc.setFont(undefined, 'bold');
                doc.text('Pastor Odekunle Seun Emmanuel', pageWidth / 2, 18, { align: 'center' });
                
                doc.setFontSize(11);
                doc.setFont(undefined, 'normal');
                doc.text('Event Booking Request Form', pageWidth / 2, 28, { align: 'center' });
                
                doc.setFontSize(8);
                doc.text('Professional Event Logistics & Technical Support', pageWidth / 2, 35, { align: 'center' });

                yPosition = 55;

                // Booking Reference & Timestamp
                const bookingRef = 'REF-' + Date.now();
                const submissionDate = new Date().toLocaleString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric', 
                    hour: '2-digit', 
                    minute: '2-digit' 
                });

                doc.setTextColor(0, 51, 102);
                doc.setFontSize(9);
                doc.setFont(undefined, 'bold');
                doc.text(`Booking Reference: ${bookingRef}`, 20, yPosition);
                doc.text(`Submitted: ${submissionDate}`, pageWidth - 80, yPosition);
                yPosition += 10;

                // Divider Line
                doc.setDrawColor(245, 166, 35); // Gold Color
                doc.setLineWidth(0.5);
                doc.line(20, yPosition, pageWidth - 20, yPosition);
                yPosition += 8;

                // Section 1: Client Information
                doc.setTextColor(0, 51, 102);
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                doc.text('CLIENT INFORMATION', 20, yPosition);
                yPosition += 8;

                doc.setTextColor(50, 50, 50);
                doc.setFontSize(10);
                doc.setFont(undefined, 'normal');
                
                // Add background color for info section
                doc.setFillColor(240, 248, 255);
                doc.rect(20, yPosition - 3, pageWidth - 40, 38, 'F');

                doc.text(`Name/Organization: ${data.name}`, 25, yPosition);
                doc.text(`Phone Number: ${data.phone}`, 25, yPosition + 10);
                yPosition += 28;

                // Section 2: Event Details
                doc.setTextColor(0, 51, 102);
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                doc.text('EVENT DETAILS', 20, yPosition);
                yPosition += 8;

                doc.setTextColor(50, 50, 50);
                doc.setFontSize(10);
                doc.setFont(undefined, 'normal');
                
                // Add background color for event details
                doc.setFillColor(240, 248, 255);
                doc.rect(20, yPosition - 3, pageWidth - 40, 28, 'F');

                const eventDate = new Date(data.date).toLocaleString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                });
                
                doc.text(`Event Type: ${data.eventType}`, 25, yPosition);
                doc.text(`Scheduled Date: ${eventDate}`, 25, yPosition + 10);
                yPosition += 26;

                // Section 3: Equipment & Requirements
                doc.setTextColor(0, 51, 102);
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                doc.text('EQUIPMENT & LOGISTICS REQUIREMENTS', 20, yPosition);
                yPosition += 8;

                doc.setTextColor(50, 50, 50);
                doc.setFontSize(9);
                doc.setFont(undefined, 'normal');
                
                // Add background color for requirements
                doc.setFillColor(240, 248, 255);
                const splitText = doc.splitTextToSize(data.requirements, pageWidth - 50);
                const textHeight = splitText.length * 5 + 6;
                doc.rect(20, yPosition - 3, pageWidth - 40, textHeight, 'F');
                
                doc.text(splitText, 25, yPosition);
                yPosition += textHeight + 5;

                // Contact Information Footer
                doc.setDrawColor(245, 166, 35);
                doc.setLineWidth(0.5);
                doc.line(20, yPosition, pageWidth - 20, yPosition);
                yPosition += 8;

                doc.setTextColor(0, 51, 102);
                doc.setFontSize(9);
                doc.setFont(undefined, 'bold');
                doc.text('CONTACT INFORMATION', 20, yPosition);
                yPosition += 7;

                doc.setTextColor(50, 50, 50);
                doc.setFontSize(8);
                doc.setFont(undefined, 'normal');
                doc.text(`Email: ${EMAIL_ADDRESS}`, 20, yPosition);
                doc.text(`WhatsApp: +${WHATSAPP_NUMBER}`, 20, yPosition + 5);
                doc.text('Available: Monday - Sunday, 24/7 Support', 20, yPosition + 10);

                // Professional Footer
                yPosition = pageHeight - 25;
                doc.setDrawColor(220, 220, 220);
                doc.setLineWidth(0.3);
                doc.line(20, yPosition - 2, pageWidth - 20, yPosition - 2);

                doc.setTextColor(150, 150, 150);
                doc.setFontSize(7);
                doc.setFont(undefined, 'normal');
                doc.text('This is an automated booking request form. Please review all details and contact us for confirmation.', pageWidth / 2, yPosition + 3, { align: 'center' });
                doc.text(`Document Generated: ${new Date().getFullYear()} | Pastor Odekunle Seun Emmanuel Ministry`, pageWidth / 2, pageHeight - 5, { align: 'center' });

                // Trigger Download
                doc.save(`POSE_Booking_${bookingRef}.pdf`);

                // Prepare WhatsApp Message indicating attachment
                const message = `*Hello Pst. Odekunle Seun Emmanuel, I would like to make a booking.*%0A%0A` +
                                `My name is ${data.name}. I have submitted a booking request with reference: ${bookingRef}. Please review my request.%0A%0AEvent Details:%0A- Event Type: ${data.eventType}%0A- Date: ${eventDate}%0A%0AThank you.`;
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
            // If jsPDF is available, generate PDF first
            if (window.jspdf) {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF();
                
                const pageWidth = doc.internal.pageSize.getWidth();
                const pageHeight = doc.internal.pageSize.getHeight();
                let yPosition = 15;

                // Header Background
                doc.setFillColor(0, 51, 102); // Dark Blue
                doc.rect(0, 0, pageWidth, 45, 'F');

                // Header Text - Ministry Name
                doc.setTextColor(255, 255, 255);
                doc.setFontSize(24);
                doc.setFont(undefined, 'bold');
                doc.text('Pastor Odekunle Seun Emmanuel', pageWidth / 2, 18, { align: 'center' });
                
                doc.setFontSize(11);
                doc.setFont(undefined, 'normal');
                doc.text('Event Booking Request Form', pageWidth / 2, 28, { align: 'center' });
                
                doc.setFontSize(8);
                doc.text('Professional Event Logistics & Technical Support', pageWidth / 2, 35, { align: 'center' });

                yPosition = 55;

                // Booking Reference & Timestamp
                const bookingRef = 'REF-' + Date.now();
                const submissionDate = new Date().toLocaleString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric', 
                    hour: '2-digit', 
                    minute: '2-digit' 
                });

                doc.setTextColor(0, 51, 102);
                doc.setFontSize(9);
                doc.setFont(undefined, 'bold');
                doc.text(`Booking Reference: ${bookingRef}`, 20, yPosition);
                doc.text(`Submitted: ${submissionDate}`, pageWidth - 80, yPosition);
                yPosition += 10;

                // Divider Line
                doc.setDrawColor(245, 166, 35); // Gold Color
                doc.setLineWidth(0.5);
                doc.line(20, yPosition, pageWidth - 20, yPosition);
                yPosition += 8;

                // Section 1: Client Information
                doc.setTextColor(0, 51, 102);
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                doc.text('CLIENT INFORMATION', 20, yPosition);
                yPosition += 8;

                doc.setTextColor(50, 50, 50);
                doc.setFontSize(10);
                doc.setFont(undefined, 'normal');
                
                // Add background color for info section
                doc.setFillColor(240, 248, 255);
                doc.rect(20, yPosition - 3, pageWidth - 40, 38, 'F');

                doc.text(`Name/Organization: ${data.name}`, 25, yPosition);
                doc.text(`Phone Number: ${data.phone}`, 25, yPosition + 10);
                yPosition += 28;

                // Section 2: Event Details
                doc.setTextColor(0, 51, 102);
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                doc.text('EVENT DETAILS', 20, yPosition);
                yPosition += 8;

                doc.setTextColor(50, 50, 50);
                doc.setFontSize(10);
                doc.setFont(undefined, 'normal');
                
                // Add background color for event details
                doc.setFillColor(240, 248, 255);
                doc.rect(20, yPosition - 3, pageWidth - 40, 28, 'F');

                const eventDate = new Date(data.date).toLocaleString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                });
                
                doc.text(`Event Type: ${data.eventType}`, 25, yPosition);
                doc.text(`Scheduled Date: ${eventDate}`, 25, yPosition + 10);
                yPosition += 26;

                // Section 3: Equipment & Requirements
                doc.setTextColor(0, 51, 102);
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                doc.text('EQUIPMENT & LOGISTICS REQUIREMENTS', 20, yPosition);
                yPosition += 8;

                doc.setTextColor(50, 50, 50);
                doc.setFontSize(9);
                doc.setFont(undefined, 'normal');
                
                // Add background color for requirements
                doc.setFillColor(240, 248, 255);
                const splitText = doc.splitTextToSize(data.requirements, pageWidth - 50);
                const textHeight = splitText.length * 5 + 6;
                doc.rect(20, yPosition - 3, pageWidth - 40, textHeight, 'F');
                
                doc.text(splitText, 25, yPosition);
                yPosition += textHeight + 5;

                // Contact Information Footer
                doc.setDrawColor(245, 166, 35);
                doc.setLineWidth(0.5);
                doc.line(20, yPosition, pageWidth - 20, yPosition);
                yPosition += 8;

                doc.setTextColor(0, 51, 102);
                doc.setFontSize(9);
                doc.setFont(undefined, 'bold');
                doc.text('CONTACT INFORMATION', 20, yPosition);
                yPosition += 7;

                doc.setTextColor(50, 50, 50);
                doc.setFontSize(8);
                doc.setFont(undefined, 'normal');
                doc.text(`Email: ${EMAIL_ADDRESS}`, 20, yPosition);
                doc.text(`WhatsApp: +${WHATSAPP_NUMBER}`, 20, yPosition + 5);
                doc.text('Available: Monday - Sunday, 24/7 Support', 20, yPosition + 10);

                // Professional Footer
                yPosition = pageHeight - 25;
                doc.setDrawColor(220, 220, 220);
                doc.setLineWidth(0.3);
                doc.line(20, yPosition - 2, pageWidth - 20, yPosition - 2);

                doc.setTextColor(150, 150, 150);
                doc.setFontSize(7);
                doc.setFont(undefined, 'normal');
                doc.text('This is an automated booking request form. Please review all details and contact us for confirmation.', pageWidth / 2, yPosition + 3, { align: 'center' });
                doc.text(`Document Generated: ${new Date().getFullYear()} | Pastor Odekunle Seun Emmanuel Ministry`, pageWidth / 2, pageHeight - 5, { align: 'center' });

                // Trigger Download
                doc.save(`POSE_Booking_${bookingRef}.pdf`);

                // Prepare Email with booking reference
                const subject = encodeURIComponent(`New Booking Request: ${data.eventType} - ${data.name} (${bookingRef})`);
                const emailBody = `
BOOKING REQUEST DETAILS
========================

Reference: ${bookingRef}
Submitted: ${submissionDate}

CLIENT INFORMATION:
Name/Organization: ${data.name}
Phone: ${data.phone}

EVENT DETAILS:
Event Type: ${data.eventType}
Scheduled Date: ${eventDate}

EQUIPMENT & LOGISTICS REQUIREMENTS:
${data.requirements}

---
A PDF version of this request has been generated for your records.
Please contact the ministry for booking confirmation.
Email: ${EMAIL_ADDRESS}
WhatsApp: +${WHATSAPP_NUMBER}
`.trim();

                const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${encodeURIComponent(emailBody)}`;
                
                // Slight delay to ensure download begins before opening email
                setTimeout(() => {
                    window.location.href = mailtoUrl;
                }, 1000);

            } else {
                // Fallback if jsPDF is not available
                const subject = encodeURIComponent(`New Booking Request: ${data.eventType} - ${data.name}`);
                const body = formatMessage(data).replace(/%0A/g, '\n').replace(/\*/g, ''); 
                const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${encodeURIComponent(body)}`;
                window.location.href = mailtoUrl;
            }
        }
    });
});
