// Hero Banner Interactive Orbit Menu - JavaScript
// Ensures the page is fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize the orbit menu functionality
    initOrbitMenu();
    
    // Initialize mobile menu functionality
    initMobileMenu();
    
    // Initialize navigation functionality
    initNavigation();
    
    // Initialize smooth animations
    initAnimations();
    
    // Initialize responsive handlers
    initResponsiveHandlers();
});

/**
 * Initialize the orbit menu hover effects and image display
 */
function initOrbitMenu() {
    const orbitLinks = document.querySelectorAll('.orbit-link');
    const displayImage = document.getElementById('displayImage');
    const imageCaption = document.getElementById('imageCaption');
    
    // Images are now defined directly in HTML data-image attributes
    
    // Set default image
    displayImage.src = 'asset/default.svg';
    
    orbitLinks.forEach((link, index) => {
        // Get the service name from href attribute
        const serviceName = link.getAttribute('href').replace('#', '');
        
        // Set up hover event listeners
        link.addEventListener('mouseenter', function() {
            handleOrbitHover(this, displayImage, imageCaption);
        });
        
        link.addEventListener('mouseleave', function() {
            handleOrbitLeave(displayImage, imageCaption);
        });
        
        // Add click handlers for smooth transitions
        link.addEventListener('click', function(e) {
            e.preventDefault();
            handleOrbitClick(this);
        });
        
        // Image data is already set in HTML data-image attributes
    });
}

/**
 * Handle orbit link hover effect
 */
function handleOrbitHover(link, displayImage, imageCaption) {
    // Add hover class for additional styling
    link.classList.add('hovered');
    
    // Get image and caption from data attributes
    const imageUrl = link.dataset.image;
    const caption = link.dataset.caption;
    
    // Smooth image transition
    displayImage.style.opacity = '0';
    
    setTimeout(() => {
        displayImage.src = imageUrl;
        displayImage.style.opacity = '1';
        
        if (caption) {
            imageCaption.textContent = caption;
            imageCaption.style.opacity = '1';
        }
    }, 200);
    
    // Add scale effect to central circle
    const centralCircle = document.querySelector('.central-circle');
    centralCircle.style.transform = 'translate(-50%, -50%) scale(1.05)';
}

/**
 * Handle orbit link mouse leave
 */
function handleOrbitLeave(displayImage, imageCaption) {
    // Remove hover class
    document.querySelectorAll('.orbit-link').forEach(link => {
        link.classList.remove('hovered');
    });
    
    // Reset central circle scale
    const centralCircle = document.querySelector('.central-circle');
    centralCircle.style.transform = 'translate(-50%, -50%) scale(1)';
    
    // Reset to default state after a delay
    setTimeout(() => {
        displayImage.style.opacity = '0';
        setTimeout(() => {
            displayImage.src = 'asset/default.svg';
            displayImage.style.opacity = '1';
            imageCaption.textContent = 'Hover over orbit links';
            imageCaption.style.opacity = '0';
        }, 200);
    }, 500);
}

/**
 * Handle orbit link click for navigation
 */
function handleOrbitClick(link) {
    // Add click animation
    link.style.transform = 'scale(0.9) rotate(0deg)';
    
    setTimeout(() => {
        link.style.transform = 'scale(1.1) rotate(0deg)';
        
        setTimeout(() => {
            link.style.transform = 'scale(1) rotate(0deg)';
        }, 200);
    }, 100);
    
    // You can add navigation logic here
    console.log(`Navigating to: ${link.getAttribute('href')}`);
}

/**
 * Initialize navigation functionality
 */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Set active state based on current page or default to Home
    setActiveNavLink();
    
    // Add click handlers for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            const mobileToggle = document.querySelector('.mobile-toggle');
            if (navMenu && navMenu.classList.contains('mobile-active')) {
                navMenu.classList.remove('mobile-active');
                mobileToggle.classList.remove('active');
                resetMobileToggle();
            }
            
            // Add smooth scroll or navigation logic here
            console.log(`Navigating to: ${this.getAttribute('href')}`);
        });
    });
}

/**
 * Set active navigation link based on current page
 */
function setActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.hash || '#home';
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Default to home if no active link
    if (!document.querySelector('.nav-link.active')) {
        const homeLink = document.querySelector('.nav-link[href="#home"]');
        if (homeLink) homeLink.classList.add('active');
    }
}

/**
 * Initialize mobile menu functionality
 */
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            // Toggle mobile menu
            navMenu.classList.toggle('mobile-active');
            mobileToggle.classList.toggle('active');
            
            // Animate hamburger lines
            if (mobileToggle.classList.contains('active')) {
                animateMobileToggle(true);
            } else {
                animateMobileToggle(false);
            }
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                if (navMenu.classList.contains('mobile-active')) {
                    navMenu.classList.remove('mobile-active');
                    mobileToggle.classList.remove('active');
                    animateMobileToggle(false);
                }
            }
        });
    }
}

/**
 * Animate mobile toggle hamburger
 */
function animateMobileToggle(isActive) {
    const spans = document.querySelectorAll('.mobile-toggle span');
    if (isActive) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

/**
 * Reset mobile toggle to default state
 */
function resetMobileToggle() {
    const spans = document.querySelectorAll('.mobile-toggle span');
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
}

/**
 * Initialize smooth animations and effects
 */
function initAnimations() {
    // Add scroll-based animations
    addScrollAnimations();
    
    // Add parallax effect to hero section
    addParallaxEffect();
    
    // Add dynamic corner animations
    enhanceCornerAnimations();
}

/**
 * Add scroll-based animations
 */
function addScrollAnimations() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-banner');
        
        if (heroSection) {
            // Parallax effect on hero background
            heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Header background opacity on scroll
        const header = document.querySelector('.header');
        if (header) {
            const opacity = Math.min(scrolled / 100, 1);
            header.style.background = `linear-gradient(135deg, rgba(102, 126, 234, ${0.9 + opacity * 0.1}) 0%, rgba(118, 75, 162, ${0.9 + opacity * 0.1}) 100%)`;
        }
    });
}

/**
 * Add parallax effect to elements
 */
function addParallaxEffect() {
    const orbitContainer = document.querySelector('.orbit-container');
    const cornerElements = document.querySelectorAll('.corner-animation');
    
    window.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        // Subtle movement for orbit container
        if (orbitContainer) {
            const moveX = (mouseX - 0.5) * 20;
            const moveY = (mouseY - 0.5) * 20;
            orbitContainer.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
        
        // Corner elements movement
        cornerElements.forEach((element, index) => {
            const multiplier = index % 2 === 0 ? 1 : -1;
            const moveX = (mouseX - 0.5) * 30 * multiplier;
            const moveY = (mouseY - 0.5) * 30 * multiplier;
            element.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
}

/**
 * Enhance corner animations with dynamic effects
 */
function enhanceCornerAnimations() {
    // Add random twinkling effect to floating icons
    const floatingIcons = document.querySelectorAll('.floating-icon');
    
    floatingIcons.forEach((icon, index) => {
        setInterval(() => {
            if (Math.random() > 0.7) {
                icon.style.textShadow = '0 0 20px rgba(255, 255, 255, 0.8)';
                setTimeout(() => {
                    icon.style.textShadow = 'none';
                }, 500);
            }
        }, 2000 + index * 500);
    });
    
    // Add random color changes to bouncing shapes
    const bouncingShapes = document.querySelectorAll('.bouncing-shape');
    const colors = ['rgba(255, 255, 255, 0.7)', 'rgba(255, 192, 203, 0.7)', 'rgba(173, 216, 230, 0.7)', 'rgba(144, 238, 144, 0.7)'];
    
    bouncingShapes.forEach((shape, index) => {
        setInterval(() => {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            shape.style.background = randomColor;
        }, 3000 + index * 1000);
    });
}

/**
 * Initialize responsive handlers
 */
function initResponsiveHandlers() {
    // Handle window resize
    window.addEventListener('resize', function() {
        handleResize();
    });
    
    // Handle orientation change on mobile
    window.addEventListener('orientationchange', function() {
        setTimeout(handleResize, 100);
    });
}

/**
 * Handle responsive layout adjustments
 */
function handleResize() {
    const width = window.innerWidth;
    const orbitContainer = document.querySelector('.orbit-container');
    const orbitLinks = document.querySelectorAll('.orbit-link');
    
    // Adjust orbit container size based on screen width
    if (orbitContainer) {
        if (width <= 480) {
            orbitContainer.style.width = '250px';
            orbitContainer.style.height = '250px';
        } else if (width <= 768) {
            orbitContainer.style.width = '300px';
            orbitContainer.style.height = '300px';
        } else if (width <= 1024) {
            orbitContainer.style.width = '350px';
            orbitContainer.style.height = '350px';
        } else {
            orbitContainer.style.width = '400px';
            orbitContainer.style.height = '400px';
        }
    }
    
    // Reset any mouse-based transforms on mobile
    if (width <= 768) {
        orbitContainer.style.transform = 'none';
        document.querySelectorAll('.corner-animation').forEach(element => {
            element.style.transform = 'none';
        });
    }
}

/**
 * Utility function to create ripple effect on click
 */
function createRippleEffect(element, event) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple 0.6s linear;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
    `;
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple effect styles
const rippleStyles = document.createElement('style');
rippleStyles.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyles);

// Add ripple effects to interactive elements
document.addEventListener('click', function(e) {
    if (e.target.matches('.orbit-link, .cta-button, .nav-link')) {
        createRippleEffect(e.target, e);
    }
});

// Performance optimization: Throttle scroll and resize events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to performance-heavy event listeners
window.addEventListener('scroll', throttle(addScrollAnimations, 16));
window.addEventListener('resize', throttle(handleResize, 100));
window.addEventListener('mousemove', throttle(addParallaxEffect, 16));
