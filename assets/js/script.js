/* =========================================
   CodedockStudio JavaScript (Final)
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     Hamburger Menu Toggle
     ========================================= */
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector("nav.nav ul");

  if(hamburger && navMenu){
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      hamburger.classList.toggle("is-active");
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        hamburger.classList.remove("is-active");
      });
    });
  }

  /* =========================================
     Header Hide/Show on Scroll
     ========================================= */
  let lastScroll = 0;
  const header = document.querySelector(".header");

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;
    if(currentScroll > lastScroll && currentScroll > 80){
      header.classList.add("hide");
    } else {
      header.classList.remove("hide");
    }
    lastScroll = currentScroll;
  });

  /* =========================================
     GSAP Animations
     ========================================= */
  if(typeof gsap !== 'undefined'){
    gsap.from(".hero-text h1", {opacity:0, y:-50, duration:1, ease:"power3.out"});
    gsap.from(".hero-text p", {opacity:0, y:30, duration:1, delay:0.5});
    gsap.from(".hero-text .btn", {opacity:0, scale:0.8, duration:0.8, delay:1});

    gsap.utils.toArray("section").forEach(section => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
        opacity: 0,
        y: 50,
        duration: 1
      });
    });
  }

  /* =========================================
     Contact Form with Toast Notifications
     ========================================= */
  const contactForm = document.getElementById("contactForm");
  let toastContainer = document.getElementById("toastContainer");

  if(!toastContainer){
    toastContainer = document.createElement("div");
    toastContainer.id = "toastContainer";
    document.body.appendChild(toastContainer);
  }

  function showToast(message, type="success"){
    const toast = document.createElement("div");
    toast.classList.add("toast", type);
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => { toast.remove(); }, 3000);
  }

  if(contactForm){
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const button = contactForm.querySelector(".btn");
      const originalText = button.textContent;

      button.textContent = "Sending...";
      button.disabled = true;

      try {
        const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
          method: "POST",
          body: new FormData(contactForm),
          headers: {'Accept':'application/json'}
        });

        if(response.ok){
          showToast("✅ Message sent successfully!", "success");
          contactForm.reset();
        } else {
          showToast("❌ Something went wrong. Try again.", "error");
        }
      } catch(error){
        showToast("⚠️ Network error. Try again.", "warning");
      }

      button.textContent = originalText;
      button.disabled = false;
    });
  }

  /* =========================================
     Card Hover Effects
     ========================================= */
  const cards = document.querySelectorAll(".service-card, .blog-card");
  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      gsap.to(card, {scale:1.05, boxShadow:"0 0 25px #0ff", duration:0.3});
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, {scale:1, boxShadow:"none", duration:0.3});
    });
  });

  /* =========================================
     Background Canvas Animation
     ========================================= */
  const canvas = document.createElement("canvas");
  canvas.id = "bgCanvas";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const particles = [];
  const particleCount = 120;

  function random(min,max){ return Math.random()*(max-min)+min; }

  class Particle {
    constructor(){
      this.x = random(0,width);
      this.y = random(0,height);
      this.vx = random(-0.5,0.5);
      this.vy = random(-0.5,0.5);
      this.radius = random(1,3);
    }
    draw(){
      ctx.beginPath();
      ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);
      ctx.fillStyle="#0ff";
      ctx.fill();
    }
    update(){
      this.x += this.vx;
      this.y += this.vy;
      if(this.x<0||this.x>width) this.vx*=-1;
      if(this.y<0||this.y>height) this.vy*=-1;
      this.draw();
    }
  }

  for(let i=0;i<particleCount;i++){ particles.push(new Particle()); }

  function animate(){
    ctx.clearRect(0,0,width,height);
    particles.forEach(p=>p.update());
    for(let i=0;i<particleCount;i++){
      for(let j=i+1;j<particleCount;j++){
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if(dist<100){
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0,255,255,${1-dist/100})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x,particles[i].y);
          ctx.lineTo(particles[j].x,particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener("resize", ()=>{
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

});