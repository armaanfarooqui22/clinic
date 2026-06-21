/* ==========================================================================
   Health Care Clinic - JavaScript Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Sticky Navigation & Shrinking on Scroll
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once on load

  // 3. Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking navigation link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // 4. Scroll Active Navigation Link Indicator
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  const scrollSpy = () => {
    let current = '';
    const scrollPos = window.scrollY + 150; // offset to trigger active state early
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', scrollSpy);
  scrollSpy(); // Run once on load

  // 5. Scroll Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealAll = () => {
    revealElements.forEach(el => el.classList.add('revealed'));
  };

  // Fallback timer: in case IntersectionObserver fails to trigger or is blocked
  const fallbackTimer = setTimeout(revealAll, 1000);

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Trigger once
        }
      });
    }, {
      threshold: 0.01, // lower threshold to trigger as soon as it enters viewport
      rootMargin: '0px 0px -10px 0px'
    });

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    revealAll();
    clearTimeout(fallbackTimer);
  }

  // 6. Number Counter Animations (Intersection Observer)
  const counterElements = document.querySelectorAll('[data-count]');
  
  const countUp = (el) => {
    const target = parseFloat(el.getAttribute('data-count'));
    // Determine decimal formatting from existing text in html or target value
    const isDecimal = el.innerText.includes('.') || target % 1 !== 0 || target === 5;
    const hasStar = el.innerText.includes('★') || el.classList.contains('trust-number') && target === 5;
    const hasPlus = target > 5;
    
    const duration = 1800; // ms
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // easeOutCubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = easeProgress * target;
      
      let formattedVal = isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal);
      
      if (hasPlus) {
        formattedVal += '+';
      }
      if (hasStar) {
        formattedVal += '★';
      }
      
      el.innerText = formattedVal;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Final value cleanup
        let finalVal = isDecimal ? target.toFixed(1) : target;
        if (hasPlus) {
          finalVal += '+';
        }
        if (hasStar) {
          finalVal += '★';
        }
        el.innerText = finalVal;
      }
    };
    
    requestAnimationFrame(animate);
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target); // Count once
      }
    });
  }, {
    threshold: 0.5
  });

  counterElements.forEach(el => {
    counterObserver.observe(el);
  });

  // 7. Infinite Testimonials Marquee Cloner
  const marqueeTrack = document.getElementById('marqueeTrack');
  if (marqueeTrack) {
    const cards = Array.from(marqueeTrack.children);
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      marqueeTrack.appendChild(clone);
    });
  }

  // 8. Appointment Form Validation & Submission Animation
  const appointmentForm = document.getElementById('appointmentForm');
  const formSuccess = document.getElementById('formSuccess');
  const successReset = document.getElementById('successReset');

  if (appointmentForm && formSuccess) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Submit Button Loading state
      const submitBtn = appointmentForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerText;
      submitBtn.disabled = true;
      submitBtn.innerText = 'Processing...';

      // Simulate API/submission delay
      setTimeout(() => {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerText = originalText;

        // Animate form closing and success message appearing
        appointmentForm.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        appointmentForm.style.opacity = '0';
        appointmentForm.style.transform = 'scale(0.95)';

        setTimeout(() => {
          appointmentForm.style.display = 'none';
          formSuccess.style.display = 'block';
          formSuccess.style.opacity = '0';
          formSuccess.style.transform = 'scale(0.95)';
          
          // Trigger reflow
          formSuccess.offsetHeight;
          
          formSuccess.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          formSuccess.style.opacity = '1';
          formSuccess.style.transform = 'scale(1)';
        }, 400);

      }, 1500);
    });

    if (successReset) {
      successReset.addEventListener('click', () => {
        // Reset form inputs
        appointmentForm.reset();

        // Animate back to form view
        formSuccess.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        formSuccess.style.opacity = '0';
        formSuccess.style.transform = 'scale(0.95)';

        setTimeout(() => {
          formSuccess.style.display = 'none';
          appointmentForm.style.display = 'block';
          appointmentForm.style.opacity = '0';
          appointmentForm.style.transform = 'scale(0.95)';
          
          // Trigger reflow
          appointmentForm.offsetHeight;

          appointmentForm.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          appointmentForm.style.opacity = '1';
          appointmentForm.style.transform = 'scale(1)';
        }, 400);
      });
    }
  }

  // 9. Services Category Filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95) translateY(10px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1) translateY(0)';
          }, 30);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 10. FAQ Accordion Toggles
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other FAQ items for a clean accordion experience
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        otherItem.querySelector('.faq-content').style.maxHeight = '0';
      });

      if (!isActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

});
