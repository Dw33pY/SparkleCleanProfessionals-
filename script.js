document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        const isVisible = navLinks.style.display === 'flex';
        navLinks.style.display = isVisible ? 'none' : 'flex';
        hamburger.innerHTML = isVisible ? 
            '<i class="fas fa-bars"></i>' : 
            '<i class="fas fa-times"></i>';
        
        if (!isVisible) {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'white';
            navLinks.style.padding = '30px';
            navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            navLinks.style.gap = '20px';
            navLinks.style.zIndex = '1000';
            navLinks.style.alignItems = 'center';
        }
    });
    
    // Set minimum date for booking form
    const cleaningDate = document.getElementById('cleaningDate');
    if (cleaningDate) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        // Format to YYYY-MM-DD
        const minDate = tomorrow.toISOString().split('T')[0];
        cleaningDate.min = minDate;
        
        // Set default to 3 days from now
        const defaultDate = new Date(today);
        defaultDate.setDate(defaultDate.getDate() + 3);
        cleaningDate.value = defaultDate.toISOString().split('T')[0];
    }
    
    // Booking form submission
    const bookingForm = document.getElementById('cleaningBooking');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const date = this.querySelector('input[type="date"]').value;
            const service = this.querySelector('select:nth-child(1)').value;
            const size = this.querySelector('select:nth-child(2)').value;
            const instructions = this.querySelector('textarea').value;
            
            if (!name || !email || !phone || !date || !service || service === 'Service Type' || !size || size === 'Property Size') {
                alert('Please fill in all required fields');
                return;
            }
            
            // Format date for display
            const dateObj = new Date(date);
            const formattedDate = dateObj.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            alert(`Booking Confirmed!\n\nThank you, ${name}!\n\nService: ${service}\nProperty Size: ${size}\nDate: ${formattedDate}\n\nOur team will contact you within 24 hours to confirm details.`);
            
            this.reset();
            
            // Reset date to 3 days from now
            if (cleaningDate) {
                const today = new Date();
                const defaultDate = new Date(today);
                defaultDate.setDate(defaultDate.getDate() + 3);
                cleaningDate.value = defaultDate.toISOString().split('T')[0];
            }
        });
    }
    
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (window.innerWidth <= 992) {
                    navLinks.style.display = 'none';
                    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Service card booking buttons
    const serviceButtons = document.querySelectorAll('.btn-service');
    serviceButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const serviceName = this.closest('.service-card').querySelector('h3').textContent;
            
            alert(`Booking ${serviceName}\n\nRedirecting to booking form...`);
            
            // Scroll to booking section
            document.querySelector('#booking').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Pricing card buttons
    const pricingButtons = document.querySelectorAll('.pricing-card .btn');
    pricingButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (this.textContent.includes('Get Quote')) {
                alert('Commercial quote request\n\nOur commercial team will contact you within 24 hours.');
            } else {
                const planName = this.closest('.pricing-card').querySelector('h3').textContent;
                const price = this.closest('.pricing-card').querySelector('.amount').textContent;
                
                alert(`Booking ${planName} - ${price}\n\nRedirecting to booking form...`);
                
                // Scroll to booking section
                document.querySelector('#booking').scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Call button functionality
    const callButton = document.querySelector('.btn-secondary[href^="tel:"]');
    if (callButton) {
        callButton.addEventListener('click', function(e) {
            // In a real app, this would initiate a call
            // For demo, show a message
            e.preventDefault();
            alert('Calling SparkleClean at (555) 123-4567');
        });
    }
    
    // Testimonial card hover effects
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
    
    // Update navbar on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Animate process steps when in viewport
    function animateSteps() {
        const steps = document.querySelectorAll('.step');
        
        steps.forEach((step, index) => {
            setTimeout(() => {
                step.style.opacity = '0';
                step.style.transform = 'translateY(20px)';
                step.style.transition = 'all 0.6s ease';
                
                setTimeout(() => {
                    step.style.opacity = '1';
                    step.style.transform = 'translateY(0)';
                }, 50);
            }, index * 200);
        });
    }
    
    // Trigger animation when steps are in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.75 &&
            rect.bottom >= 0
        );
    }
    
    let stepsAnimated = false;
    window.addEventListener('scroll', function() {
        const processSection = document.querySelector('.process-steps');
        
        if (processSection && isInViewport(processSection) && !stepsAnimated) {
            animateSteps();
            stepsAnimated = true;
        }
    });
    
    // Initialize animation if already in viewport
    const processSection = document.querySelector('.process-steps');
    if (processSection && isInViewport(processSection)) {
        animateSteps();
        stepsAnimated = true;
    }
});
