# Hero Banner UI with Interactive Orbit Menu

A modern, responsive hero banner with an interactive circular orbit menu built with HTML, CSS, and vanilla JavaScript.

## Features

### 🎯 Core Functionality
- **Responsive Header** with logo, navigation menu, and CTA button
- **Interactive Orbit Menu** with 6 equally-spaced links around a central circle
- **Dynamic Image Display** - hover over orbit links to see corresponding images
- **Animated Corner Elements** - continuous floating and bouncing animations
- **Smooth Hover Effects** with CSS transitions and transforms
- **Mobile-Responsive Design** with breakpoints for all device sizes

### 🎨 Visual Effects
- **Gradient Backgrounds** with modern color schemes
- **Orbit Animation** - continuous rotation with counter-rotating links
- **Parallax Effects** on mouse movement
- **Smooth Transitions** for all interactive elements
- **Backdrop Blur Effects** for modern glassmorphism design
- **Ripple Click Effects** on interactive elements

### 📱 Responsive Features
- **Mobile Menu Toggle** for smaller screens
- **Adaptive Orbit Sizes** based on screen width
- **Scalable Typography** and spacing
- **Touch-Friendly** interface elements
- **Performance Optimized** with throttled event listeners

## File Structure

```
project/
├── index.html          # Main HTML structure
├── css/
│   └── style.css       # Complete CSS styling and animations
├── js/
│   └── script.js       # JavaScript functionality and interactions
├── asset/
│   └── logo.svg        # Logo placeholder
└── README.md           # This file
```

## Technologies Used

- **HTML5** - Semantic markup structure
- **CSS3** - Advanced styling with Flexbox, Grid, animations, and transforms
- **Vanilla JavaScript** - DOM manipulation and event handling
- **SVG** - Scalable vector graphics for logo
- **Unsplash API** - High-quality placeholder images

## Key Components

### 1. Header Section
- Fixed positioned header with gradient background
- Logo with SVG icon and company name
- Navigation menu with 6 items (Home, About, Services, Portfolio, Blog, Team)
- CTA button with hover effects
- Mobile hamburger menu for responsive design

### 2. Hero Banner
- Full viewport height with gradient background
- Centered hero heading with fade-in animation
- Large circular orbit container (400px diameter)
- Responsive sizing for different screen sizes

### 3. Interactive Orbit Menu
- 6 orbit links positioned around the circle perimeter
- Each link contains an icon and text label
- Continuous rotation animation (20 seconds per rotation)
- Counter-rotation on individual links to keep text readable
- Hover effects with scaling and shadow

### 4. Central Image Display
- 200px circular display area in the center
- Dynamic image switching on orbit link hover
- Smooth opacity transitions
- Caption overlay with service descriptions
- Default state with placeholder image

### 5. Animated Corner Elements
- **Left Corner**: Floating emoji icons with staggered animation
- **Right Corner**: Bouncing geometric shapes and rotating loader
- Continuous animations with CSS keyframes
- Hidden on mobile for performance

### 6. JavaScript Functionality
- **Orbit Menu Handler**: Image switching and hover effects
- **Mobile Menu**: Toggle functionality for navigation
- **Parallax Effects**: Mouse-based movement animations
- **Scroll Animations**: Header opacity and parallax scrolling
- **Responsive Handlers**: Dynamic layout adjustments
- **Performance Optimization**: Throttled event listeners

## CSS Features

### Animations
- `@keyframes fadeInUp` - Hero heading entrance
- `@keyframes rotate` - Orbit path rotation
- `@keyframes counterRotate` - Link counter-rotation
- `@keyframes float` - Floating icon movement
- `@keyframes bounce` - Bouncing shape animation
- `@keyframes spin` - Rotating element

### Modern CSS Techniques
- **CSS Grid & Flexbox** for layout
- **CSS Custom Properties** for consistent theming
- **Backdrop Filter** for glassmorphism effects
- **CSS Transitions** for smooth interactions
- **Transform Animations** for 3D effects
- **Responsive Units** (rem, vh, vw) for scalability

### Mobile Optimization
- **Media Queries** for 1024px, 768px, and 480px breakpoints
- **Touch-friendly** sizing (minimum 44px touch targets)
- **Optimized animations** (disabled complex effects on mobile)
- **Flexible typography** scaling

## JavaScript Architecture

### Event Handling
- **DOMContentLoaded** initialization
- **Mouse Events** (hover, click, mousemove)
- **Window Events** (scroll, resize, orientationchange)
- **Throttled Performance** for smooth 60fps animations

### Functions Overview
- `initOrbitMenu()` - Sets up orbit link interactions
- `handleOrbitHover()` - Manages image switching and effects
- `initMobileMenu()` - Mobile navigation functionality
- `addParallaxEffect()` - Mouse-based parallax movement
- `enhanceCornerAnimations()` - Dynamic corner effects
- `handleResize()` - Responsive layout adjustments

## Browser Compatibility

- ✅ **Chrome** 60+
- ✅ **Firefox** 60+
- ✅ **Safari** 12+
- ✅ **Edge** 79+
- ✅ **Mobile Browsers** (iOS Safari, Chrome Mobile)

## Performance Features

- **Throttled Scroll/Resize** listeners (16ms for 60fps)
- **CSS Hardware Acceleration** with transform3d
- **Optimized Animations** using CSS transforms over position changes
- **Lazy Loading** approach for images
- **Minimal DOM Manipulation** for better performance

## Customization

### Colors
Edit the CSS custom properties or gradient values in `style.css`:
```css
/* Header gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Hero gradient */
background: linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #4facfe 100%);
```

### Orbit Links
Modify the orbit links in `index.html` and update corresponding images:
```html
<a href="#service" class="orbit-link" data-image="asset/service.jpg" data-caption="Service Description">
    <span class="link-text">Service</span>
    <div class="link-icon">🎯</div>
</a>
```

### Animation Speeds
Adjust animation durations in `style.css`:
```css
/* Orbit rotation speed */
animation: rotate 20s linear infinite;

/* Floating animation speed */
animation: float 3s ease-in-out infinite;
```

## Launch Instructions

1. **Open the Project**: Open `index.html` in any modern web browser
2. **Local Server** (recommended): Use a local server for best performance
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```
3. **Live Demo**: All functionality works immediately without server setup

## Future Enhancements

- [ ] Add more orbit link services
- [ ] Implement actual navigation routing
- [ ] Add loading animations
- [ ] Include more interactive elements
- [ ] Add accessibility features (ARIA labels, keyboard navigation)
- [ ] Implement service worker for offline functionality
- [ ] Add more sophisticated parallax effects
- [ ] Include form validation for contact features

## Credits

- **Images**: Unsplash (unsplash.com)
- **Icons**: Unicode Emoji
- **Fonts**: System fonts (Arial fallback)
- **Design**: Modern glassmorphism and gradient trends

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**
