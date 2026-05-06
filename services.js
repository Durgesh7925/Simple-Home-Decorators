document.addEventListener('DOMContentLoaded', function() {
  // Mobile Navigation Toggle
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const navbar = document.querySelector('.navbar');
  
  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', function() {
      navbar.classList.toggle('nav-open');
      this.classList.toggle('toggle-open');
    });
  }

  // Scroll to Services Section
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelector('#services').scrollIntoView({
        behavior: 'smooth'
      });
    });
  }

  // Service Details Toggle
  const serviceDetailsBtns = document.querySelectorAll('.service-details-btn');
  
  serviceDetailsBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const serviceCard = this.closest('.service__card');
      const serviceDetails = serviceCard.querySelector('.service-details');
      
      // Close all other open service details
      document.querySelectorAll('.service-details').forEach(details => {
        if (details !== serviceDetails && details.classList.contains('active')) {
          details.classList.remove('active');
          const correspondingBtn = details.previousElementSibling;
          if (correspondingBtn && correspondingBtn.classList.contains('service-details-btn')) {
            correspondingBtn.textContent = 'View Details';
          }
        }
      });
      
      // Toggle current service details
      serviceDetails.classList.toggle('active');
      
      // Change button text
      if (serviceDetails.classList.contains('active')) {
        this.textContent = 'Hide Details';
      } else {
        this.textContent = 'View Details';
      }
    });
  });

  // Pricing Tabs
  const tabButtons = document.querySelectorAll('.tab-button');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const tabId = this.getAttribute('data-tab');
      
      // Remove active class from all buttons and contents
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      // Add active class to clicked button and corresponding content
      this.classList.add('active');
      document.getElementById(tabId).classList.add('active');
    });
  });

  // Testimonials Slider
  const testimonials = document.querySelectorAll('.testimonial');
  const dots = document.querySelectorAll('.dot');
  const prevButton = document.querySelector('.slider-prev');
  const nextButton = document.querySelector('.slider-next');
  let currentTestimonial = 0;

  // Function to show testimonial
  function showTestimonial(index) {
    testimonials.forEach(testimonial => testimonial.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index;
  }

  // Next testimonial
  if (nextButton) {
    nextButton.addEventListener('click', function() {
      let nextIndex = currentTestimonial + 1;
      if (nextIndex >= testimonials.length) nextIndex = 0;
      showTestimonial(nextIndex);
    });
  }

  // Previous testimonial
  if (prevButton) {
    prevButton.addEventListener('click', function() {
      let prevIndex = currentTestimonial - 1;
      if (prevIndex < 0) prevIndex = testimonials.length - 1;
      showTestimonial(prevIndex);
    });
  }

  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener('click', function() {
      showTestimonial(index);
    });
  });

  // Auto-advance testimonials
  setInterval(() => {
    let nextIndex = currentTestimonial + 1;
    if (nextIndex >= testimonials.length) nextIndex = 0;
    showTestimonial(nextIndex);
  }, 5000);

  // Animate service cards on scroll
  const animateOnScroll = function() {
    const serviceCards = document.querySelectorAll('.service__card');
    
    serviceCards.forEach(card => {
      const cardPosition = card.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;
      
      if (cardPosition < screenPosition) {
        card.classList.add('animate-in');
      }
    });
  };

  // Trigger animation on load and scroll
  window.addEventListener('load', animateOnScroll);
  window.addEventListener('scroll', animateOnScroll);
});