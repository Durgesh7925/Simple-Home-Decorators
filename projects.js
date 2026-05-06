// projects.js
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

  // Scroll to Projects Section
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
      document.querySelector('.projects').scrollIntoView({
        behavior: 'smooth'
      });
    });
  }

  // Project Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project__card');
  const sortSelect = document.getElementById('sort-select');
  
  // Filter projects by category
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      this.classList.add('active');
      
      const filterValue = this.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
          card.style.display = 'block';
          // Add animation class
          card.classList.add('animate-in');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Sort projects
  if (sortSelect) {
    sortSelect.addEventListener('change', function() {
      const sortValue = this.value;
      const projectsContainer = document.querySelector('.projects__grid');
      const projectsArray = Array.from(projectCards);
      
      switch(sortValue) {
        case 'newest':
          projectsArray.sort((a, b) => {
            return new Date(b.getAttribute('data-date')) - new Date(a.getAttribute('data-date'));
          });
          break;
        case 'oldest':
          projectsArray.sort((a, b) => {
            return new Date(a.getAttribute('data-date')) - new Date(b.getAttribute('data-date'));
          });
          break;
        case 'name':
          projectsArray.sort((a, b) => {
            const nameA = a.querySelector('h3').textContent.toLowerCase();
            const nameB = b.querySelector('h3').textContent.toLowerCase();
            return nameA.localeCompare(nameB);
          });
          break;
      }
      
      // Clear the container
      projectsContainer.innerHTML = '';
      
      // Append sorted projects
      projectsArray.forEach(project => {
        projectsContainer.appendChild(project);
      });
    });
  }

  // Project Modal
  const projectModal = document.querySelector('.project-modal');
  const closeModal = document.querySelector('.close-modal');
  const viewProjectBtns = document.querySelectorAll('.view-project-btn');
  
  // Sample project data (in a real site, this would come from a database)
  const projectsData = {
    'project1': {
      title: 'Modern Living Room',
      category: 'Living Room',
      description: 'This minimalist living room design combines warm tones and natural textures to create a cozy yet sophisticated atmosphere. The open concept space maximizes natural light while providing functional areas for relaxation and entertainment.',
      location: 'North Vancouver',
      date: 'March 2024',
      scope: 'Full interior redesign',
      style: 'Modern Minimalist',
      features: [
        'Custom built-in shelving',
        'Eco-friendly materials',
        'Smart lighting system',
        'Ergonomic furniture selection',
        'Acoustic optimization'
      ],
      images: [
        'assets/project1.jpeg',
        'assets/project1-2.jpg',
        'assets/project1-3.jpg'
      ]
    },
    'project2': {
      title: 'Luxury Bedroom',
      category: 'Bedroom',
      description: 'An elegant bedroom retreat designed with calming neutral shades and cozy lighting for the ultimate relaxation space. The design focuses on creating a sanctuary that promotes rest and rejuvenation.',
      location: 'West Vancouver',
      date: 'February 2024',
      scope: 'Bedroom renovation',
      style: 'Luxury Contemporary',
      features: [
        'Custom headboard design',
        'Blackout window treatments',
        'Premium mattress and bedding',
        'Integrated charging stations',
        'Climate control optimization'
      ],
      images: [
        'assets/project2.jpg',
        'assets/project2-2.jpg',
        'assets/project2-3.jpg'
      ]
    },
    // Add data for other projects similarly
  };

  // Open modal when view project button is clicked
  viewProjectBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const projectCard = this.closest('.project__card');
      const projectTitle = projectCard.querySelector('h3').textContent;
      const projectKey = Object.keys(projectsData).find(key => 
        projectsData[key].title === projectTitle
      );
      
      if (projectKey) {
        openProjectModal(projectsData[projectKey]);
      }
    });
  });

  // Close modal
  closeModal.addEventListener('click', function() {
    projectModal.style.display = 'none';
  });

  // Close modal when clicking outside
  window.addEventListener('click', function(event) {
    if (event.target === projectModal) {
      projectModal.style.display = 'none';
    }
  });

  // Function to open project modal with data
  function openProjectModal(projectData) {
    // Set modal content
    document.getElementById('modal-title').textContent = projectData.title;
    document.getElementById('modal-category').textContent = projectData.category;
    document.getElementById('modal-description').textContent = projectData.description;
    document.getElementById('modal-location').textContent = projectData.location;
    document.getElementById('modal-date').textContent = projectData.date;
    document.getElementById('modal-scope').textContent = projectData.scope;
    document.getElementById('modal-style').textContent = projectData.style;
    
    // Set main image
    document.getElementById('modal-main-img').src = projectData.images[0];
    document.getElementById('modal-main-img').alt = projectData.title;
    
    // Set features list
    const featuresList = document.getElementById('modal-features');
    featuresList.innerHTML = '';
    projectData.features.forEach(feature => {
      const li = document.createElement('li');
      li.textContent = feature;
      featuresList.appendChild(li);
    });
    
    // Set thumbnails
    const thumbnailsContainer = document.querySelector('.image-thumbnails');
    thumbnailsContainer.innerHTML = '';
    
    projectData.images.forEach((image, index) => {
      const thumbnail = document.createElement('div');
      thumbnail.className = 'thumbnail' + (index === 0 ? ' active' : '');
      thumbnail.innerHTML = `<img src="${image}" alt="${projectData.title} - View ${index + 1}">`;
      
      thumbnail.addEventListener('click', function() {
        // Update main image
        document.getElementById('modal-main-img').src = image;
        
        // Update active thumbnail
        document.querySelectorAll('.thumbnail').forEach(thumb => {
          thumb.classList.remove('active');
        });
        this.classList.add('active');
      });
      
      thumbnailsContainer.appendChild(thumbnail);
    });
    
    // Show modal
    projectModal.style.display = 'block';
  }

  // Load More Projects (simulated)
  const loadMoreBtn = document.querySelector('.load-more-btn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
      // In a real application, this would fetch more projects from a server
      // For this example, we'll just show an alert
      alert('More projects would be loaded in a real application!');
      
      // Simulate loading
      this.textContent = 'Loading...';
      this.disabled = true;
      
      setTimeout(() => {
        this.textContent = 'No More Projects';
        this.style.opacity = '0.5';
      }, 1000);
    });
  }

  // Animate projects on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);

  // Observe project cards for animation
  document.querySelectorAll('.project__card').forEach(card => {
    observer.observe(card);
  });
});