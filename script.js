const canvas = document.getElementById("scroll-canvas");
const context = canvas.getContext("2d");

// Set internal resolution
canvas.width = 1920;
canvas.height = 1080;

const frameCount = 240;
const currentFrame = index => (
  `./assets/frames/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
);

const images = [];
const airpods = {
  frame: 0
};

let imagesLoaded = 0;

// Preload images
for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  img.onload = () => {
    imagesLoaded++;
    const progress = Math.round((imagesLoaded / frameCount) * 100);
    const progressEl = document.getElementById('progress');
    const loaderText = document.getElementById('loader-text');
    
    if (progressEl) progressEl.style.width = `${progress}%`;
    if (loaderText) loaderText.innerText = `Calibrating Visuals: ${progress}%`;
    
    if (imagesLoaded === frameCount) {
      init();
    }
  };
  images.push(img);
}

function init() {
  // Hide loader with a smooth transition
  const tl = gsap.timeline();
  
  tl.to("#loader", {
    opacity: 0,
    duration: 1,
    ease: "power2.inOut",
    onComplete: () => {
      document.getElementById("loader").style.display = "none";
    }
  });

  // Animate Header
  tl.from("header", {
    y: -100,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  }, "-=0.5");

  // Animate Hero Content
  tl.to(".hero-content .reveal-text", {
    opacity: 1,
    y: 0,
    duration: 1.2,
    stagger: 0.2,
    ease: "expo.out"
  }, "-=0.5");

  // Initial render
  render();

  // Scroll animation for frames
  gsap.to(airpods, {
    frame: frameCount - 1,
    snap: "frame",
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top", // Finish right at the bottom
      scrub: 0.5,
    },
    onUpdate: render
  });

  // Hero content scroll away (starts almost immediately)
  gsap.to(".hero-content", {
    opacity: 0,
    y: -200,
    scrollTrigger: {
      trigger: ".hero",
      start: "10% top",
      end: "60% top",
      scrub: true
    }
  });

  // Canvas fade out (finishes by 80% scroll)
  gsap.to(".canvas-container", {
    opacity: 0,
    scrollTrigger: {
      trigger: ".hero",
      start: "40% top",
      end: "80% top",
      scrub: true
    }
  });

  // About Section entry animations
  const aboutTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-section",
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  });

  aboutTl.fromTo(".liquid-glass", {
    y: 100,
    opacity: 0,
    scale: 0.9,
  }, {
    y: 0,
    opacity: 1,
    scale: 1,
    duration: 1.2,
    ease: "power4.out"
  });

  aboutTl.fromTo(".reveal-about", {
    y: 40,
    opacity: 0
  }, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out"
  }, "-=0.8");

  // Animate stats counting up when they scroll into view
  gsap.utils.toArray(".stat-num").forEach(stat => {
    const targetVal = parseInt(stat.getAttribute("data-val"));
    gsap.fromTo(stat, {
      textContent: "0"
    }, {
      textContent: targetVal,
      duration: 2,
      ease: "power2.out",
      snap: { textContent: 1 },
      scrollTrigger: {
        trigger: stat,
        start: "top 90%",
        toggleActions: "play none none none"
      }
    });
  });

  // Services Section Animations
  const servicesTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".services-section",
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  });

  servicesTl.fromTo(".reveal-service", {
    y: 50,
    opacity: 0
  }, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out"
  });

  // Why Choose Us Animations
  const whyTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".why-section",
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  });

  whyTl.fromTo(".reveal-why", {
    y: 50,
    opacity: 0
  }, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out"
  });

  // Contact Section Animations
  const contactTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".contact-section",
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  });

  contactTl.fromTo(".reveal-contact", {
    y: 50,
    opacity: 0
  }, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out"
  });

  // Footer Animations
  gsap.fromTo(".reveal-footer", {
    y: 30,
    opacity: 0
  }, {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".footer",
      start: "top 95%",
      toggleActions: "play none none reverse"
    }
  });

  // Services Mouse Slide Animation
  const servicesSlider = document.querySelector(".services-slider-container");
  const servicesTrack = document.getElementById("servicesTrack");

  if (servicesSlider && servicesTrack) {
    servicesSlider.addEventListener("mousemove", (e) => {
      const sliderWidth = servicesSlider.offsetWidth;
      const trackWidth = servicesTrack.scrollWidth;
      
      if (trackWidth > sliderWidth) {
        const mouseX = e.clientX;
        const ratio = mouseX / window.innerWidth;
        const maxTranslate = trackWidth - sliderWidth + 100;
        const translateX = -(ratio * maxTranslate);
        
        gsap.to(servicesTrack, {
          x: translateX,
          duration: 1.2,
          ease: "power3.out"
        });
      }
    });
  }

  // Refresh ScrollTrigger after all animations are set up
  ScrollTrigger.refresh();
}

function render() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  const img = images[airpods.frame];
  if (img) {
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;
    
    context.drawImage(img, 0, 0, img.width, img.height,
      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
  }
}

// Handle resize for responsive canvas display
window.addEventListener("resize", () => {
  render();
});
