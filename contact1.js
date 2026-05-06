// Mobile Menu Toggle
const navbar = document.getElementById('navbar');
const mobileNavToggle = document.getElementById('mobileNavToggle');
const navLinksMenu = document.getElementById('navLinks');

if (mobileNavToggle && navbar) {
  mobileNavToggle.addEventListener('click', () => {
    navbar.classList.toggle('nav-open');
    mobileNavToggle.classList.toggle('toggle-open');
  });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (navbar && navbar.classList.contains('nav-open')) {
    if (!mobileNavToggle.contains(e.target) && !navLinksMenu.contains(e.target)) {
      navbar.classList.remove('nav-open');
      mobileNavToggle.classList.remove('toggle-open');
    }
  }
});

// Close mobile menu when clicking a link
const navLinksItems = document.querySelectorAll('.nav__links li a');
navLinksItems.forEach(link => {
  link.addEventListener('click', () => {
    if (navbar && navbar.classList.contains('nav-open')) {
      navbar.classList.remove('nav-open');
      mobileNavToggle.classList.remove('toggle-open');
    }
  });
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

if (contactForm && successMessage) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!firstName || !lastName || !email || !message) {
      alert('Please fill in all required fields.');
      return;
    }
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }
    
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      contactForm.reset();
      successMessage.style.display = 'block';
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      
      setTimeout(() => {
        successMessage.style.display = 'none';
      }, 5000);
      
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1500);
  });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    faqItems.forEach(otherItem => {
      if (otherItem !== item && otherItem.classList.contains('active')) {
        otherItem.classList.remove('active');
      }
    });
    item.classList.toggle('active');
  });
});