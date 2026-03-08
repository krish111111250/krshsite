// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', function () {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active Navigation Link on Scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Form Submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Here you would typically send the form data to a server
        // For now, we'll just log it to the console
        console.log('Form submitted:', { name, email, message });

        // Reset form
        contactForm.reset();

        // Show success message (you can customize this)
        alert('Thank you for your message! I will get back to you soon.');
    });
}

// ── Lightbox / Image Viewer ──────────────────────────────
let lightboxImages = []; // all image srcs for current project
let lightboxIndex = 0;  // currently shown image index

function buildLightbox() {
    // Create overlay
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.id = 'imageModal';

    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'modal-close';
    closeBtn.innerHTML = '&times;';
    closeBtn.title = 'Close (Esc)';
    closeBtn.onclick = closeLightbox;

    // Prev button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'modal-prev';
    prevBtn.innerHTML = '&#8249;'; // ‹
    prevBtn.title = 'Previous';
    prevBtn.onclick = (e) => { e.stopPropagation(); showLightboxImage(lightboxIndex - 1); };

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'modal-next';
    nextBtn.innerHTML = '&#8250;'; // ›
    nextBtn.title = 'Next';
    nextBtn.onclick = (e) => { e.stopPropagation(); showLightboxImage(lightboxIndex + 1); };

    // Counter
    const counter = document.createElement('div');
    counter.className = 'modal-counter';
    counter.id = 'modalCounter';

    // Image wrapper (content)
    const content = document.createElement('div');
    content.className = 'modal-content';

    const img = document.createElement('img');
    img.id = 'modalImage';
    img.draggable = false;

    const caption = document.createElement('div');
    caption.className = 'modal-caption';
    caption.id = 'modalCaption';

    content.appendChild(img);
    content.appendChild(caption);

    modal.appendChild(closeBtn);
    modal.appendChild(prevBtn);
    modal.appendChild(nextBtn);
    modal.appendChild(counter);
    modal.appendChild(content);
    document.body.appendChild(modal);

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeLightbox();
    });
}

function openLightbox(clickedImg) {
    // Collect all images from the same slider
    const slider = clickedImg.closest('.project-image-slider');
    if (!slider) return;
    const imgs = Array.from(slider.querySelectorAll('.slider-slide img'));
    lightboxImages = imgs.map(i => ({ src: i.src, alt: i.alt }));
    lightboxIndex = imgs.indexOf(clickedImg);
    if (lightboxIndex < 0) lightboxIndex = 0;

    showLightboxImage(lightboxIndex);

    const modal = document.getElementById('imageModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function showLightboxImage(index) {
    // Wrap around
    if (index < 0) index = lightboxImages.length - 1;
    if (index >= lightboxImages.length) index = 0;
    lightboxIndex = index;

    const modalImg = document.getElementById('modalImage');
    const caption = document.getElementById('modalCaption');
    const counter = document.getElementById('modalCounter');
    const prevBtn = document.querySelector('.modal-prev');
    const nextBtn = document.querySelector('.modal-next');

    // Fade animation
    modalImg.style.opacity = '0';
    modalImg.style.transform = 'scale(0.96)';
    modalImg.style.transition = 'opacity 0.22s ease, transform 0.22s ease';

    setTimeout(() => {
        modalImg.src = lightboxImages[index].src;
        caption.textContent = lightboxImages[index].alt;
        counter.textContent = (index + 1) + ' / ' + lightboxImages.length;
        modalImg.style.opacity = '1';
        modalImg.style.transform = 'scale(1)';
    }, 100);

    // Hide arrows when only 1 image
    const show = lightboxImages.length > 1;
    prevBtn.style.display = show ? 'flex' : 'none';
    nextBtn.style.display = show ? 'flex' : 'none';
    counter.style.display = show ? 'block' : 'none';
}

function closeLightbox() {
    const modal = document.getElementById('imageModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    lightboxImages = [];
    lightboxIndex = 0;
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('imageModal');
    if (!modal || !modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxImage(lightboxIndex - 1);
    if (e.key === 'ArrowRight') showLightboxImage(lightboxIndex + 1);
});

// Attach click listeners to ALL slider images
function attachLightboxToSliders() {
    document.querySelectorAll('.slider-slide img').forEach(img => {
        img.addEventListener('click', () => openLightbox(img));
    });
    // Also keep certificate images clickable
    document.querySelectorAll('.certificate-image img').forEach(img => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', () => {
            lightboxImages = [{ src: img.src, alt: img.alt }];
            lightboxIndex = 0;
            showLightboxImage(0);
            document.getElementById('imageModal').classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
}

// Image Slider Functionality
function initializeSliders() {
    const sliders = document.querySelectorAll('.project-image-slider');

    sliders.forEach(slider => {
        const slides = slider.querySelectorAll('.slider-slide');
        const dots = slider.querySelectorAll('.slider-dot');
        const prevBtn = slider.querySelector('.slider-prev');
        const nextBtn = slider.querySelector('.slider-next');

        let currentIndex = 0;

        // Function to show a specific slide
        function showSlide(index) {
            // Hide all slides
            slides.forEach(slide => {
                slide.classList.remove('active');
            });

            // Deactivate all dots
            dots.forEach(dot => {
                dot.classList.remove('active');
            });

            // Show the current slide and activate its dot
            slides[index].classList.add('active');
            dots[index].classList.add('active');

            currentIndex = index;
        }

        // Event listeners for previous and next buttons
        prevBtn.addEventListener('click', () => {
            let newIndex = currentIndex - 1;
            if (newIndex < 0) {
                newIndex = slides.length - 1;
            }
            showSlide(newIndex);
        });

        nextBtn.addEventListener('click', () => {
            let newIndex = currentIndex + 1;
            if (newIndex >= slides.length) {
                newIndex = 0;
            }
            showSlide(newIndex);
        });

        // Event listeners for dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
            });
        });

        // Auto-advance slides every 5 seconds
        setInterval(() => {
            let newIndex = currentIndex + 1;
            if (newIndex >= slides.length) {
                newIndex = 0;
            }
            showSlide(newIndex);
        }, 5000);
    });
}

// Add animation on scroll
window.addEventListener('DOMContentLoaded', () => {
    // Build lightbox DOM and attach listeners
    buildLightbox();
    attachLightboxToSliders();

    // Initialize image sliders
    initializeSliders();

    // Add animation classes when elements come into view
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.skill-item, .project-item, .certificate-item, .experience-item, .contact-item');

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial check
    animateOnScroll();

    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
});

// Add initial styles for animation
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.skill-item, .project-item, .certificate-item, .experience-item, .contact-item');

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
});