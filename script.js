// GYMPIRE FITNESS - Website Interactivity & Video CMS Engine

// Global State
let currentLightboxIndex = 0;
let videosList = [];
let activeTransformation = 'abhishek';

const defaultVideos = [
  {
    id: 1,
    title: "Gympire Fitness Club - Premium Facility Tour",
    category: "tour",
    url: "https://www.youtube.com/embed/5m0v-F_N_q0", // stock gym tour youtube video
    thumbnail: "assets/gym-1.jpg"
  },
  {
    id: 2,
    title: "Abhishek fat loss transformation - Coached by Raja Babu",
    category: "transformation",
    url: "https://assets.mixkit.co/videos/preview/mixkit-man-working-out-in-the-gym-42172-large.mp4",
    thumbnail: "assets/gym-7.jpg"
  },
  {
    id: 3,
    title: "CrossFit Heavy Barbell Snatch Session",
    category: "crossfit",
    url: "https://assets.mixkit.co/videos/preview/mixkit-man-lifting-barbell-in-gym-42175-large.mp4",
    thumbnail: "assets/gym-2.jpg"
  },
  {
    id: 4,
    title: "Hypertrophy Chest & Shoulder Workout Guides",
    category: "workout",
    url: "https://assets.mixkit.co/videos/preview/mixkit-man-holding-dumbbells-in-a-gym-42171-large.mp4",
    thumbnail: "assets/gym-3.jpg"
  },
  {
    id: 5,
    title: "Squats posture & deep lift safety pointers",
    category: "workout",
    url: "https://assets.mixkit.co/videos/preview/mixkit-athletic-woman-doing-squats-with-a-barbell-in-the-gym-42168-large.mp4",
    thumbnail: "assets/gym-11.jpg"
  },
  {
    id: 6,
    title: "Instagram Reel - Morning CrossFit metabolic conditioning WOD",
    category: "reels",
    url: "https://assets.mixkit.co/videos/preview/mixkit-boxer-exercising-in-a-gym-42169-large.mp4",
    thumbnail: "assets/gym-5.jpg"
  }
];

const galleryItems = [
  { src: 'assets/gym-1.jpg', caption: 'Interior Gym Floor & Hexagon Lights', category: 'interior' },
  { src: 'assets/gym-2.jpg', caption: 'Dumbbells Rack & Adjustable Benches', category: 'equipment' },
  { src: 'assets/gym-3.jpg', caption: 'Imported Cable crossover Systems', category: 'equipment' },
  { src: 'assets/gym-4.jpg', caption: 'GYMPIRE FITNESS Building Exterior Facade', category: 'interior' },
  { src: 'assets/gym-5.jpg', caption: 'Squat Rack & Strength Section', category: 'workouts' },
  { src: 'assets/gym-6.jpg', caption: 'Abhishek - Before Transformation Stage', category: 'transformations' },
  { src: 'assets/gym-7.jpg', caption: 'Abhishek - After Transformation Success', category: 'transformations' },
  { src: 'assets/gym-11.jpg', caption: 'Active Leg Press Compound Training', category: 'workouts' }
];

const transformationsData = {
  abhishek: {
    before: 'assets/gym-6.jpg',
    after: 'assets/gym-7.jpg',
    desc: 'Abhishek dropped 18kg of body fat in 4 months under head coach Raja Babu with customized keto cycling diet and functional power lifting workouts.'
  },
  vikash: {
    before: 'assets/gym-11.jpg',
    after: 'assets/gym-12.jpg',
    desc: 'Vikash gained 8kg of lean muscle mass in 6 months utilizing push-pull-legs training splits and personalized high calorie macronutrient profiling.'
  },
  rakesh: {
    before: 'assets/gym-13.jpg',
    after: 'assets/gym-14.jpg',
    desc: 'Rakesh achieved total body recomposition - shedding fat while maintaining clean muscle mass through strength coaching and carb-cycling templates.'
  }
};

// Initialization on DOM load
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initTheme();
  initMobileMenu();
  initStickyNavbarAndScrollProgress();
  initScrollAnimations();
  initCounterAnimations();
  initBeforeAfterSlider();
  initTestimonialsSlider();
  initGallery();
  initVideoCMS();
  initInquiryForm();
  initAdminCMSControls();
});

// 1. Preloader Hide
function initPreloader() {
  const loader = document.getElementById('loader-wrapper');
  if (loader) {
    const hideLoader = () => {
      setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.style.display = 'none';
        }, 500);
      }, 300);
    };

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
    }
    
    // Safety Fallback (3 seconds)
    setTimeout(() => {
      if (loader && loader.style.display !== 'none') {
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.style.display = 'none';
        }, 500);
      }
    }, 3000);
  }
}

// 2. Dark/Light Theme Manager
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeToggleMobile = document.getElementById('theme-toggle-mobile');
  const sunIcon = document.getElementById('theme-sun-icon');
  const moonIcon = document.getElementById('theme-moon-icon');
  
  const savedTheme = localStorage.getItem('gympire_theme') || 'dark';
  
  if (savedTheme === 'light') {
    document.documentElement.classList.add('light-mode');
    if (sunIcon && moonIcon) {
      sunIcon.classList.add('hidden');
      moonIcon.classList.remove('hidden');
    }
  }

  const toggleThemeFunc = () => {
    document.documentElement.classList.toggle('light-mode');
    const isLight = document.documentElement.classList.contains('light-mode');
    localStorage.setItem('gympire_theme', isLight ? 'light' : 'dark');
    
    if (sunIcon && moonIcon) {
      if (isLight) {
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
      } else {
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
      }
    }
  };

  if (themeToggle) themeToggle.addEventListener('click', toggleThemeFunc);
  if (themeToggleMobile) themeToggleMobile.addEventListener('click', toggleThemeFunc);
}

// 3. Mobile Navigation Menu
function initMobileMenu() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = menuBtn ? menuBtn.querySelector('svg') : null;

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex');
      
      if (menuIcon) {
        if (mobileMenu.classList.contains('hidden')) {
          menuIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />`;
        } else {
          menuIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />`;
        }
      }
    });

    // Close menu when clicking items
    const links = mobileMenu.querySelectorAll('a');
    links.forEach(l => {
      l.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        if (menuIcon) {
          menuIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />`;
        }
      });
    });
  }
}

// 4. Sticky Header Navigation, Scroll progress & Back to top button
function initStickyNavbarAndScrollProgress() {
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');

  const handleScroll = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Navbar background update
    if (navbar) {
      if (scrollY > 50) {
        navbar.classList.add('glass-nav', 'shadow-2xl');
        navbar.classList.remove('bg-transparent');
      } else {
        navbar.classList.remove('glass-nav', 'shadow-2xl');
        navbar.classList.add('bg-transparent');
      }
    }

    // Scroll Progress bar width
    if (scrollProgress && docHeight > 0) {
      const percentage = (scrollY / docHeight) * 100;
      scrollProgress.style.width = `${percentage}%`;
    }

    // Back to top button display
    if (backToTop) {
      if (scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
  };

  window.addEventListener('scroll', handleScroll);
  
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// Scroll Reveal Animations (Intersection Observer)
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -20px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add('active'));
  }
}

// 5. Animated statistics counter
function initCounterAnimations() {
  const counters = document.querySelectorAll('.stat-counter');
  
  const animateCounter = (counter) => {
    const targetVal = parseFloat(counter.getAttribute('data-target'));
    const suffix = counter.getAttribute('data-suffix') || '';
    const duration = 2000; // 2 seconds
    const intervalTime = 30;
    const totalSteps = duration / intervalTime;
    let step = 0;
    
    const timer = setInterval(() => {
      step++;
      const current = (targetVal / totalSteps) * step;
      
      if (step >= totalSteps) {
        clearInterval(timer);
        counter.textContent = targetVal.toLocaleString('en-IN') + suffix;
      } else {
        // Handle decimals like 5.0
        if (targetVal % 1 !== 0) {
          counter.textContent = current.toFixed(1) + suffix;
        } else {
          counter.textContent = Math.round(current).toLocaleString('en-IN') + suffix;
        }
      }
    }, intervalTime);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(c => observer.observe(c));
  } else {
    // Fallback
    counters.forEach(c => {
      c.textContent = c.getAttribute('data-target') + (c.getAttribute('data-suffix') || '');
    });
  }
}

// 6. Interactive Before/After Image Slider & Switcher
function initBeforeAfterSlider() {
  const container = document.getElementById('active-slider');
  const beforeImgContainer = document.getElementById('slider-before-container');
  const handle = document.getElementById('slider-handle-bar');

  if (container && beforeImgContainer && handle) {
    let isDragging = false;

    const setPosition = (clientX) => {
      const rect = container.getBoundingClientRect();
      let pos = ((clientX - rect.left) / rect.width) * 100;
      
      // Clamp values
      if (pos < 0) pos = 0;
      if (pos > 100) pos = 100;

      beforeImgContainer.style.clipPath = `polygon(0 0, ${pos}% 0, ${pos}% 100%, 0 100%)`;
      handle.style.left = `${pos}%`;
    };

    // Mouse Controls
    container.addEventListener('mousedown', (e) => {
      isDragging = true;
      setPosition(e.clientX);
    });

    window.addEventListener('mouseup', () => isDragging = false);

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      setPosition(e.clientX);
    });

    // Touch Controls
    container.addEventListener('touchstart', (e) => {
      isDragging = true;
      setPosition(e.touches[0].clientX);
    });

    window.addEventListener('touchend', () => isDragging = false);

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      setPosition(e.touches[0].clientX);
    });

    // Initial 50% setting
    beforeImgContainer.style.clipPath = `polygon(0 0, 50% 0, 50% 100%, 0 100%)`;
    handle.style.left = '50%';
  }
}

// Switching before/after card contents
function switchTransformation(memberId) {
  const data = transformationsData[memberId];
  if (!data) return;

  const beforeImg = document.getElementById('slider-before-img');
  const afterImg = document.getElementById('slider-after-img');
  const descEl = document.getElementById('transformation-desc');
  const beforeContainer = document.getElementById('slider-before-container');
  const handle = document.getElementById('slider-handle-bar');

  if (beforeImg && afterImg && descEl && beforeContainer && handle) {
    // Fade out effect
    beforeImg.style.opacity = '0.3';
    afterImg.style.opacity = '0.3';

    setTimeout(() => {
      beforeImg.src = data.before;
      afterImg.src = data.after;
      descEl.textContent = `"${data.desc}"`;
      
      // Reset position to 50%
      beforeContainer.style.clipPath = `polygon(0 0, 50% 0, 50% 100%, 0 100%)`;
      handle.style.left = '50%';
      
      beforeImg.style.opacity = '1';
      afterImg.style.opacity = '1';
    }, 250);

    // Update Tab UI active states
    document.querySelectorAll('.trans-tab-btn').forEach(btn => {
      btn.className = "trans-tab-btn px-4 py-2 bg-neutral-900 text-neutral-400 font-heading font-black text-[10px] uppercase tracking-widest rounded-md border border-white/5 hover:border-secondary hover:text-secondary transition-all";
    });
    
    const activeTab = document.getElementById(`trans-tab-${memberId}`);
    if (activeTab) {
      activeTab.className = "trans-tab-btn active px-4 py-2 bg-primary text-black font-heading font-black text-[10px] uppercase tracking-widest rounded-md border border-primary transition-all shadow-md";
    }

    activeTransformation = memberId;
  }
}

// 7. Advanced Gallery Lightbox
function initGallery() {
  // Filters already set up in HTML onclick
}

function filterGallery(category) {
  const items = document.querySelectorAll('.gallery-item');
  
  items.forEach(item => {
    if (category === 'all' || item.classList.contains(category)) {
      item.style.display = 'block';
      setTimeout(() => item.style.opacity = '1', 50);
    } else {
      item.style.opacity = '0';
      setTimeout(() => item.style.display = 'none', 300);
    }
  });

  // Update Filters tabs
  document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
    btn.className = "gallery-filter-btn px-5 py-2.5 bg-neutral-900 text-neutral-400 rounded-full border border-white/5 hover:border-secondary hover:text-secondary transition-all";
  });

  // Highlight active
  event.target.className = "gallery-filter-btn active px-5 py-2.5 bg-primary text-black rounded-full border border-primary transition-all";
}

function openLightbox(index) {
  const lightbox = document.getElementById('gallery-lightbox');
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const indexText = document.getElementById('lightbox-index');
  
  if (lightbox && img && caption && indexText) {
    currentLightboxIndex = index;
    const item = galleryItems[index];
    
    img.src = item.src;
    caption.textContent = item.caption;
    indexText.textContent = `Image ${index + 1} of ${galleryItems.length}`;
    
    lightbox.classList.remove('opacity-0', 'pointer-events-none');
    lightbox.classList.add('opacity-100');
    
    document.body.style.overflow = 'hidden'; // Lock background scroll
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  if (lightbox) {
    lightbox.classList.add('opacity-0', 'pointer-events-none');
    lightbox.classList.remove('opacity-100');
    document.body.style.overflow = ''; // Release scroll
  }
}

function changeLightboxImage(direction) {
  currentLightboxIndex += direction;
  
  if (currentLightboxIndex < 0) {
    currentLightboxIndex = galleryItems.length - 1;
  } else if (currentLightboxIndex >= galleryItems.length) {
    currentLightboxIndex = 0;
  }
  
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const indexText = document.getElementById('lightbox-index');
  
  if (img && caption && indexText) {
    img.style.transform = 'scale(0.9)';
    img.style.opacity = '0.5';
    
    setTimeout(() => {
      const item = galleryItems[currentLightboxIndex];
      img.src = item.src;
      caption.textContent = item.caption;
      indexText.textContent = `Image ${currentLightboxIndex + 1} of ${galleryItems.length}`;
      img.style.transform = 'scale(1)';
      img.style.opacity = '1';
    }, 150);
  }
}

// 8. Video CMS Manager System (localStorage engine)
function initVideoCMS() {
  // Load existing or seed default
  const stored = localStorage.getItem('gympire_videos');
  if (stored) {
    videosList = JSON.parse(stored);
  } else {
    videosList = defaultVideos;
    localStorage.setItem('gympire_videos', JSON.stringify(defaultVideos));
  }
  
  renderVideos('all');
  renderAdminUploadList();
}

function renderVideos(filter) {
  const grid = document.getElementById('video-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  const filtered = videosList.filter(v => filter === 'all' || v.category === filter);
  
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full py-12 text-center text-neutral-500 font-bold text-xs uppercase tracking-widest">
        No videos uploaded in this category yet.
      </div>
    `;
    return;
  }
  
  filtered.forEach(v => {
    // Generate card element
    const card = document.createElement('div');
    card.className = "glass-card overflow-hidden group relative flex flex-col justify-between h-[300px]";
    card.innerHTML = `
      <div class="h-44 overflow-hidden relative">
        <img src="${v.thumbnail || 'assets/gym-1.jpg'}" alt="${v.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
        <div class="absolute inset-0 bg-black/60 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity">
          <!-- Play icon -->
          <button onclick="playVideo('${v.url}')" class="p-4 bg-primary text-black rounded-full hover:scale-115 transition-transform shadow-lg shadow-primary/20" aria-label="Play video">
            <svg class="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </button>
        </div>
        <div class="absolute bottom-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[8px] font-heading font-black uppercase tracking-widest text-neutral-300">
          ${v.category}
        </div>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between">
        <h3 class="font-heading font-black text-xs uppercase tracking-wide text-neutral-100 group-hover:text-primary transition-colors line-clamp-2">${v.title}</h3>
        <button onclick="playVideo('${v.url}')" class="text-[10px] font-heading font-black uppercase tracking-widest text-secondary hover:text-white mt-3 text-left">Watch Video &rarr;</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function filterVideos(category) {
  renderVideos(category);
  
  // Update Tabs style
  document.querySelectorAll('.video-tab-btn').forEach(btn => {
    btn.className = "video-tab-btn px-4 py-2 bg-neutral-900 text-neutral-400 rounded border border-white/5 hover:border-primary hover:text-primary transition-all";
  });
  
  event.target.className = "video-tab-btn active px-4 py-2 bg-secondary text-white rounded border border-secondary transition-all";
}

// Fullscreen Video modal playing
function playVideo(url) {
  const modal = document.getElementById('video-player-modal');
  const container = document.getElementById('video-iframe-container');
  
  if (modal && container) {
    container.innerHTML = '';
    
    // Check url type
    if (url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com')) {
      // YouTube embed logic
      let embedUrl = url;
      if (url.includes('watch?v=')) {
        embedUrl = url.replace('watch?v=', 'embed/');
      }
      container.innerHTML = `
        <iframe src="${embedUrl}?autoplay=1" class="w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      `;
    } else {
      // Direct MP4 raw source
      container.innerHTML = `
        <video controls autoplay class="w-full h-full object-contain bg-black">
          <source src="${url}" type="video/mp4">
          Your browser does not support the video tag.
        </video>
      `;
    }
    
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.classList.add('opacity-100');
    document.body.style.overflow = 'hidden';
  }
}

function closeVideoPlayer() {
  const modal = document.getElementById('video-player-modal');
  const container = document.getElementById('video-iframe-container');
  if (modal && container) {
    container.innerHTML = ''; // Unload video
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.classList.remove('opacity-100');
    document.body.style.overflow = '';
  }
}

// 9. CMS Admin Controls Form Handling
function initAdminCMSControls() {
  const adminToggleBtn = document.getElementById('admin-toggle-btn');
  const adminPanel = document.getElementById('admin-panel');
  const form = document.getElementById('admin-upload-form');
  
  if (adminToggleBtn && adminPanel) {
    adminToggleBtn.addEventListener('click', () => {
      adminPanel.classList.toggle('hidden');
      if (!adminPanel.classList.contains('hidden')) {
        adminPanel.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const title = document.getElementById('admin-title').value.trim();
      const category = document.getElementById('admin-category').value;
      const url = document.getElementById('admin-url').value.trim();
      let thumb = document.getElementById('admin-thumb').value.trim();
      
      if (!thumb) {
        // assign default photo representation based on category
        const mockThumbs = ['assets/gym-1.jpg', 'assets/gym-2.jpg', 'assets/gym-3.jpg', 'assets/gym-5.jpg'];
        thumb = mockThumbs[Math.floor(Math.random() * mockThumbs.length)];
      }
      
      const newVideo = {
        id: Date.now(),
        title,
        category,
        url,
        thumbnail: thumb
      };
      
      videosList.unshift(newVideo); // add to top of list
      localStorage.setItem('gympire_videos', JSON.stringify(videosList));
      
      // Re-render
      renderVideos('all');
      renderAdminUploadList();
      
      // Reset form
      form.reset();
      
      // Show Success Toast
      const toast = document.getElementById('success-toast');
      showToast(toast, `Dynamic Media Upload Successful! "${title}" is now active in the gym database.`);
    });
  }
}

function renderAdminUploadList() {
  const list = document.getElementById('admin-uploads-list');
  if (!list) return;
  
  list.innerHTML = '';
  
  videosList.forEach(v => {
    const item = document.createElement('div');
    item.className = "flex justify-between items-center bg-neutral-950 p-3 rounded-lg border border-neutral-900";
    item.innerHTML = `
      <div class="flex items-center gap-3 truncate">
        <span class="w-2.5 h-2.5 bg-primary rounded-full shrink-0"></span>
        <div class="truncate">
          <p class="text-[11px] font-heading font-black uppercase text-neutral-200 truncate">${v.title}</p>
          <p class="text-[8px] text-neutral-500 uppercase tracking-widest mt-0.5">${v.category}</p>
        </div>
      </div>
      <button onclick="deleteCMSVideo(${v.id})" class="text-[10px] text-red-500 hover:text-red-400 font-bold uppercase shrink-0 px-2 py-1 bg-red-500/10 rounded border border-red-500/20 hover:bg-red-500 hover:text-white transition-all">
        Delete
      </button>
    `;
    list.appendChild(item);
  });
}

function deleteCMSVideo(id) {
  videosList = videosList.filter(v => v.id !== id);
  localStorage.setItem('gympire_videos', JSON.stringify(videosList));
  
  // Re-render
  renderVideos('all');
  renderAdminUploadList();
  
  const toast = document.getElementById('success-toast');
  showToast(toast, "Media item successfully removed from database.");
}

// 10. Testimonials Carousel Slider
function initTestimonialsSlider() {
  const track = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const dotsContainer = document.getElementById('testimonials-dots');

  if (track && prevBtn && nextBtn) {
    const slides = Array.from(track.children);
    const slideCount = slides.length;
    let currentIndex = 0;
    let autoplayInterval;

    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = `w-3 h-3 rounded-full transition-all duration-300 ${
          idx === 0 ? 'bg-primary w-6' : 'bg-neutral-600 hover:bg-neutral-400'
        }`;
        dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
        dot.addEventListener('click', () => {
          goToSlide(idx);
          resetAutoplay();
        });
        dotsContainer.appendChild(dot);
      });
    }

    const updateDots = () => {
      if (dotsContainer) {
        const dots = dotsContainer.children;
        for (let i = 0; i < dots.length; i++) {
          if (i === currentIndex) {
            dots[i].className = 'w-3 h-3 rounded-full bg-primary w-6 transition-all duration-300';
          } else {
            dots[i].className = 'w-3 h-3 rounded-full bg-neutral-600 hover:bg-neutral-400 transition-all duration-300';
          }
        }
      }
    };

    const goToSlide = (index) => {
      currentIndex = index;
      if (currentIndex < 0) currentIndex = slideCount - 1;
      if (currentIndex >= slideCount) currentIndex = 0;
      
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      updateDots();
    };

    const nextSlide = () => goToSlide(currentIndex + 1);
    const prevSlide = () => goToSlide(currentIndex - 1);

    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });

    // Touch support
    let startX = 0;
    track.addEventListener('touchstart', (e) => startX = e.touches[0].clientX);
    track.addEventListener('touchend', (e) => {
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
        resetAutoplay();
      }
    });

    const startAutoplay = () => autoplayInterval = setInterval(nextSlide, 6000);
    const resetAutoplay = () => {
      clearInterval(autoplayInterval);
      startAutoplay();
    };

    startAutoplay();
    track.parentElement.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    track.parentElement.addEventListener('mouseleave', startAutoplay);
  }
}

// 11. Lead Generation Form Submission
function initInquiryForm() {
  const form = document.getElementById('inquiry-form');
  const toast = document.getElementById('success-toast');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('inquiry-name').value.trim();
      const phone = document.getElementById('inquiry-phone').value.trim();
      const goal = document.getElementById('inquiry-goal').value;
      const plan = document.getElementById('inquiry-plan').value;

      if (!name || !phone || !goal || !plan) {
        alert('Please fill out all required fields.');
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-4 w-4 text-white inline-block" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg> Booking Trial...
      `;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        form.reset();

        showToast(toast, `Thank you, ${name}! Your inquiry for the ${plan} package has been recorded. Head coach Raja Babu will call you shortly.`);
      }, 1500);
    });
  }
}

// Floating Toast Notification
function showToast(toastEl, message) {
  if (toastEl) {
    const messageEl = toastEl.querySelector('.toast-message');
    if (messageEl) messageEl.textContent = message;

    toastEl.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
    toastEl.classList.add('translate-y-0', 'opacity-100');

    const timeout = setTimeout(() => {
      toastEl.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
      toastEl.classList.remove('translate-y-0', 'opacity-100');
    }, 5000);

    const closeBtn = toastEl.querySelector('.toast-close');
    if (closeBtn) {
      closeBtn.onclick = () => {
        clearTimeout(timeout);
        toastEl.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
        toastEl.classList.remove('translate-y-0', 'opacity-100');
      };
    }
  }
}

// 12. Helper controls for selection mappings
function selectInquiryGoal(goalValue) {
  const goalSelect = document.getElementById('inquiry-goal');
  if (goalSelect) {
    goalSelect.value = goalValue;
    goalSelect.scrollIntoView({ behavior: 'smooth' });
    
    // Flash focus highlight
    goalSelect.classList.add('border-primary');
    setTimeout(() => goalSelect.classList.remove('border-primary'), 1000);
  }
}

function selectInquiryPlan(planValue) {
  const planSelect = document.getElementById('inquiry-plan');
  if (planSelect) {
    planSelect.value = planValue;
    planSelect.scrollIntoView({ behavior: 'smooth' });
    
    planSelect.classList.add('border-primary');
    setTimeout(() => planSelect.classList.remove('border-primary'), 1000);
  }
}

// Compiled Direct WhatsApp messaging link builder
function sendWhatsAppDirect() {
  const name = document.getElementById('inquiry-name').value.trim();
  const phone = document.getElementById('inquiry-phone').value.trim();
  const goal = document.getElementById('inquiry-goal').value;
  const plan = document.getElementById('inquiry-plan').value;
  const msg = document.getElementById('inquiry-message').value.trim();
  
  if (!name || !phone) {
    alert("Please fill in your Name and Phone Number to send a direct WhatsApp message.");
    return;
  }
  
  let text = `Hello Gympire Fitness! I am submitting my membership inquiry detail:\n\n` +
             `- *Name:* ${name}\n` +
             `- *Phone:* ${phone}\n` +
             `- *Goal:* ${goal || 'Not Selected'}\n` +
             `- *Plan:* ${plan || 'Not Selected'}\n`;
             
  if (msg) {
    text += `- *Message:* ${msg}`;
  }
  
  const encodedText = encodeURIComponent(text);
  const waUrl = `https://wa.me/919123456789?text=${encodedText}`;
  
  window.open(waUrl, '_blank');
}
