/* =========================================
   FULL UPDATED HAMBURGER.JS
   Handles:
   - Hamburger toggle
   - Scroll animations (About page)
   - Header hide on scroll
   - Contact form
   - Service page video interactions
   - Demo modals
   - Blog modals
========================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* =========================
     1. Scroll Animations (About Page)
  ========================== */
  const animateEls = document.querySelectorAll('[data-animate]');
  function checkAnimation() {
    const triggerBottom = window.innerHeight * 0.9;
    animateEls.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if(top < triggerBottom){ 
        el.classList.add('active'); 
      } else { 
        el.classList.remove('active'); 
      }
    });
  }
  if(animateEls.length > 0){
    window.addEventListener('scroll', checkAnimation);
    window.addEventListener('load', checkAnimation);
    checkAnimation();
  }

  /* =========================
     2. Hamburger Menu Toggle
  ========================== */
/* =========================================
   Responsive Hamburger Dropdown Animation
========================================= */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const spans = hamburger ? hamburger.querySelectorAll('span') : [];

if (hamburger && navMenu && spans.length === 3) {

  // Hide menu links initially on mobile
  const links = navMenu.querySelectorAll('li');
  if(window.innerWidth <= 768){
    gsap.set(links, { opacity: 0, y: -20, pointerEvents: 'none' });
  }

  let menuOpen = false;

  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    hamburger.classList.toggle('is-active');

    if(window.innerWidth <= 768){
      if(menuOpen){
        // Show menu container
        navMenu.classList.add('active');

        // Animate menu links with pull-down effect
        gsap.to(links, { 
          opacity: 1, 
          y: 0, 
          duration: 0.4, 
          stagger: 0.1, 
          ease: "power2.out", 
          pointerEvents: 'auto' 
        });
      } else {
        // Hide links
        gsap.to(links, { 
          opacity: 0, 
          y: -20, 
          duration: 0.3, 
          stagger: 0.05, 
          ease: "power2.inOut", 
          pointerEvents: 'none',
          onComplete: () => navMenu.classList.remove('active')
        });
      }
    }
  });

  // Close menu when a link is clicked
  links.forEach(link => {
    link.addEventListener('click', () => {
      if(menuOpen && window.innerWidth <= 768){
        menuOpen = false;
        hamburger.classList.remove('is-active');
        gsap.to(links, { 
          opacity: 0, 
          y: -20, 
          duration: 0.3, 
          stagger: 0.05, 
          ease: "power2.inOut", 
          pointerEvents: 'none',
          onComplete: () => navMenu.classList.remove('active')
        });
      }
    });
  });

  // On desktop, always show links
  window.addEventListener('resize', () => {
    if(window.innerWidth > 768){
      gsap.set(links, { opacity: 1, y: 0, pointerEvents: 'auto' });
      navMenu.classList.add('active');
    } else if(!menuOpen){
      gsap.set(links, { opacity: 0, y: -20, pointerEvents: 'none' });
      navMenu.classList.remove('active');
    }
  });
}

  /* =========================
     3. Header Hide/Show on Scroll
  ========================== */
  const header = document.querySelector(".header");
  if(header){
    let lastScroll = 0;
    window.addEventListener("scroll", () => {
      const currentScroll = window.pageYOffset;
      if(currentScroll > lastScroll && currentScroll > 80){
        header.classList.add("hide");
      } else {
        header.classList.remove("hide");
      }
      lastScroll = currentScroll;
    });
  }

  /* =========================
     4. Contact Form Submission
  ========================== */
  const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    fetch("https://formspree.io/f/mnjgjreo", {
      method: "POST",
      body: new FormData(contactForm),
      headers: { 'Accept': 'application/json' }
    })
    .then(response => {
      if (response.ok) {
        alert("Message sent successfully!");
        contactForm.reset();
      } else {
        alert("Oops! Something went wrong.");
      }
    })
    .catch(error => {
      alert("Error: " + error);
    });
  });
}

  /* =========================
     5. Service Page Video Hover & Scroll
  ========================== */
  const categoryCards = document.querySelectorAll('.category-card');
  if(categoryCards.length > 0){
    categoryCards.forEach(card => {
      const video = card.querySelector('video');
      if(video){
        card.addEventListener('mouseenter', () => { if(window.innerWidth > 768) video.play(); });
        card.addEventListener('mouseleave', () => { if(window.innerWidth > 768){ video.pause(); video.currentTime = 0; } });
      }
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const video = entry.target.querySelector('video');
        if(video){
          if(entry.isIntersecting && window.innerWidth <= 768){
            video.play();
          } else {
            video.pause();
            video.currentTime = 0;
          }
        }
      });
    }, { threshold: 0.6 });

    categoryCards.forEach(card => observer.observe(card));
  }

  /* =========================
     6. Demo Modal
  ========================== */
  // const demoData = {
  //   'video-editing': { portrait: ['assets/videos/video1.mp4','assets/videos/video2.mp4'], landscape: ['assets/videos/video3.mp4'] },
  //   'web-dev': { websites: [
  //       { img: 'assets/images/web1.png', title: 'Portfolio', desc: 'Personal portfolio site', url: 'https://example1.com' },
  //       { img: 'assets/images/web2.png', title: 'Business', desc: 'Small business website', url: 'https://example2.com' }
  //     ]
  //   },
  //   'graphic-design': { portrait: ['assets/videos/graphic1.mp4'], landscape: [] },
  //   'student-services': { portrait: [], landscape: [] },
  //   'career-services': { portrait: [], landscape: [] },
  //   'digital-accounts': { portrait: [], landscape: [] }
  // };

  // const demoModal = document.getElementById('demoModal');
  // const demoModalClose = document.getElementById('modalClose');
  // const modalGrid = document.getElementById('modalGrid');

  // if(demoModal && modalGrid && demoModalClose){
  //   document.querySelectorAll('.view-demo').forEach(btn => {
  //     btn.addEventListener('click', e => {
  //       const type = e.target.closest('.category-card')?.dataset.demo;
  //       if(!type) return;
  //       modalGrid.innerHTML = '';

  //       if(type === 'web-dev'){
  //         demoData[type].websites.forEach(site => {
  //           const card = document.createElement('div');
  //           card.style.background = '#111';
  //           card.style.border = '2px solid #0ff';
  //           card.style.borderRadius = '10px';
  //           card.style.padding = '10px';
  //           card.style.cursor = 'pointer';
  //           card.innerHTML = `<img src="${site.img}" alt="${site.title}">
  //                             <h4>${site.title}</h4>
  //                             <p>${site.desc}</p>`;
  //           card.addEventListener('click', () => window.open(site.url, '_blank'));
  //           modalGrid.appendChild(card);
  //         });
  //       } else {
  //         const data = demoData[type];
  //         ['portrait', 'landscape'].forEach(cat => {
  //           (data[cat] || []).forEach(src => {
  //             const v = document.createElement('video');
  //             v.src = src;
  //             v.controls = true;
  //             v.autoplay = false;
  //             modalGrid.appendChild(v);
  //           });
  //         });
  //       }

  //       demoModal.style.display = 'flex';
  //     });
  //   });

  //   demoModalClose.addEventListener('click', () => demoModal.style.display = 'none');
  //   window.addEventListener('click', e => { if(e.target == demoModal) demoModal.style.display = 'none'; });
  // }

  /* =========================
     7. Blog Modal
  ========================== */
  const blogData = [
    { img: 'assets/images/future.jpg', title: 'Futuristic UI Trends', text: 'Discover the latest trends in user interface design for 2026 and beyond. Explore new techniques, interactive designs, and futuristic layouts that enhance user experience across platforms.' },
    { img: 'assets/images/blog-placeholder.jpg', title: 'Web Development Innovations', text: 'Modern web development techniques for speed, security, and interactivity. Learn about frameworks, optimization strategies, and best practices to create stunning websites.' },
    { img: 'assets/images/blog-placeholder.jpg', title: 'Branding in the Digital Era', text: 'How to create an unforgettable brand experience online. Tips on logo design, social media presence, and cohesive digital identity for startups and businesses.' },
    { img: 'assets/images/blog-placeholder.jpg', title: 'AI in Marketing', text: 'Leveraging artificial intelligence to grow your brand smarter. Discover automation, personalized campaigns, and AI-powered analytics for marketing success.' }
  ];

  const blogModal = document.getElementById('blogModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalText = document.getElementById('modalText');
  const blogModalClose = document.getElementById('modalCloseBlog');

  if(blogModal && modalImg && modalTitle && modalText && blogModalClose){
    document.querySelectorAll('.blog-card a').forEach((btn, index) => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        const data = blogData[index];
        modalImg.src = data.img;
        modalTitle.textContent = data.title;
        modalText.textContent = data.text;
        blogModal.style.display = 'flex';
      });
    });

    blogModalClose.addEventListener('click', () => { blogModal.style.display = 'none'; });
    window.addEventListener('click', e => { if(e.target === blogModal){ blogModal.style.display = 'none'; } });
  }

});
