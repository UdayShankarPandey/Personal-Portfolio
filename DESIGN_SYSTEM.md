/* ═════════════════════════════════════════════════════════════════════════════ */
/* CINEMATIC ANIMATED PORTFOLIO - DESIGN SYSTEM DOCUMENTATION */
/* ═════════════════════════════════════════════════════════════════════════════ */

/**
 * COLOR PALETTE
 * ─────────────────────────────────────────────────────────────────────────────
 */
 
// Primary Neon Colors
$color-neon-blue: #00d9ff    // Bright cyan accent
$color-neon-purple: #a78bfa  // Soft purple accent
$color-neon-pink: #ec4899    // Pink accent
$color-neon-cyan: #06b6d4    // Cyan accent

// Dark Theme
$color-dark-900: #1a1a24     // Deep black
$color-dark-800: #2a2a35     // Dark gray
$color-dark-700: #3a3a4f     // Medium dark
$color-gradient-start: #1a1a24
$color-gradient-end: #2d1b69

// Text Colors
$text-primary: #f0f0f0       // White
$text-secondary: #d0d0d0     // Light gray
$text-tertiary: #a0a0a0      // Medium gray
$text-muted: #666666         // Dark gray


/**
 * TAILWIND CUSTOM COLORS
 * ─────────────────────────────────────────────────────────────────────────────
 */

// Extended Tailwind Theme Configuration
theme: {
  colors: {
    neon: {
      blue: '#00d9ff',
      purple: '#a78bfa',
      pink: '#ec4899',
      cyan: '#06b6d4',
    },
    gradient: {
      start: '#1a1a24',
      end: '#2d1b69',
      accent: '#00d9ff',
    }
  },
  
  // Gradient Backgrounds
  backgroundImage: {
    'gradient-cinematic': 'linear-gradient(135deg, #1a1a24 0%, #2d1b69 50%, #0f4c75 100%)',
    'gradient-animated': 'linear-gradient(-45deg, ...)',
    'glow-blue': 'radial-gradient(ellipse at center, rgba(0, 217, 255, 0.1)...)',
    'glow-purple': 'radial-gradient(ellipse at center, rgba(167, 139, 250, 0.1)...)',
  },
  
  // Shadow Effects
  boxShadow: {
    'glow-blue': '0 0 20px rgba(0, 217, 255, 0.5), 0 0 40px rgba(0, 217, 255, 0.25)',
    'glow-purple': '0 0 20px rgba(167, 139, 250, 0.5), 0 0 40px rgba(167, 139, 250, 0.25)',
    'glow-pink': '0 0 20px rgba(236, 72, 153, 0.5), 0 0 40px rgba(236, 72, 153, 0.25)',
    'glow-sm': '0 0 10px rgba(0, 217, 255, 0.3)',
    'inner-glow': 'inset 0 0 20px rgba(0, 217, 255, 0.2)',
  }
}


/**
 * REUSABLE UTILITY CLASSES
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ✨ GLOWING BUTTONS
// ─────────────────

.btn-glow-primary
  // Usage: Primary action buttons with blue gradient
  // Features: Scale on hover, shadow animation, gradient background

.btn-glow-secondary
  // Usage: Secondary action buttons with border style
  // Features: Transparent background, neon blue border, glow effect

.btn-glow-accent
  // Usage: Accent buttons with purple gradient
  // Features: Premium feel, enhanced shadow effects


// 🎨 ANIMATED CARDS
// ─────────────────

.card-glow
  // Base card component with glass effect
  // Features: Backdrop blur, border animation, hover scale

.card-glow-elevated
  // Card that lifts on hover
  // Features: Y-axis translation, enhanced shadow

.card-glow-bordered
  // Card with gradient border
  // Features: Gradient borders, smooth transitions


// 📏 SECTION STYLING
// ──────────────────

.section-padding
  // Standard section spacing (py-24)
  // Usage: Wrap sections for consistent vertical spacing

.section-padding-sm
  // Smaller section spacing (py-12)
  // Usage: For condensed sections

.section-max-width
  // Maximum width container with auto margin
  // Usage: Center content sections


// ✨ TEXT GRADIENTS
// ─────────────────

.text-gradient-cyan
  // White to cyan gradient text
  // Usage: Primary headings

.text-gradient-purple
  // White to purple gradient text
  // Usage: Accent headings

.text-gradient-full
  // Neon blue to purple to neon blue
  // Usage: Featured headlines


// 🌟 GLOW EFFECTS
// ───────────────

.glow-md
  // Medium glow shadow effect

.glow-lg
  // Large glow shadow effect

.glow-purple-md
  // Purple-tinted medium glow

.glow-inner
  // Inner glow effect for depth


// 🎬 BACKGROUND EFFECTS
// ──────────────────────

.bg-glow-blue
  // Blue radial glow background

.bg-glow-purple
  // Purple radial glow background

.bg-cinematic
  // Full cinematic gradient background

.bg-dark-glass
  // Dark glass morphism effect (semi-transparent + blur)


// ⚡ BORDER ACCENTS
// ─────────────────

.border-accent
  // Top border in neon blue

.border-accent-purple
  // Bottom border in neon purple


// 🎪 GLASS EFFECTS
// ────────────────

.glass-effect
  // Premium glass morphism (light)
  // Features: Semi-transparent, blur, border

.glass-effect-dark
  // Dark glass morphism
  // Features: Very transparent, subtle border


/**
 * ANIMATIONS & KEYFRAMES
 * ─────────────────────────────────────────────────────────────────────────────
 */

// Built-in animations
@keyframes gradient-shift
  // Animated gradient background (15s loop)
  // Usage: Moving gradient effect on body

@keyframes glow-pulse
  // Pulsing glow effect (2s loop)
  // Usage: Button glows, emphasis elements

@keyframes float
  // Floating motion (6s loop)
  // Usage: Background elements, floating objects

@keyframes shimmer
  // Shimmer/shine effect (8s loop)
  // Usage: Loading states, premium feel

@keyframes slide-in-up
  // Slide up entrance animation
  // Usage: Section reveals

@keyframes slide-in-left
  // Slide from left entrance
  // Usage: Content animations

@keyframes slide-in-right
  // Slide from right entrance
  // Usage: Content animations


/**
 * RESPONSIVE DESIGN
 * ─────────────────────────────────────────────────────────────────────────────
 */

Typography Scaling:
  Mobile:   h1 (2.5rem) | h2 (1.875rem) | h3 (1.5rem)
  Tablet:   h1 (3.5rem) | h2 (2.5rem) | h3 (2rem)
  Desktop:  h1 (4rem+)  | h2 (3rem)    | h3 (2.5rem)

Spacing:
  Small devices:  py-section-sm (1.5rem)
  Large devices:  py-section (6rem)

Grid Layout:
  Mobile:   1 column
  Tablet:   2 columns (md:grid-cols-2)
  Desktop:  3 columns (lg:grid-cols-3)


/**
 * COMPONENT EXAMPLES
 * ─────────────────────────────────────────────────────────────────────────────
 */

// Primary Button
<button className="btn-glow-primary">
  View Projects
</button>

// Secondary Button
<button className="btn-glow-secondary">
  Get In Touch
</button>

// Glowing Card
<div className="card-glow-elevated">
  <h3 className="text-gradient-cyan">Project Title</h3>
  <p className="text-gray-400">Description</p>
</div>

// Section with spacing
<section className="section-padding section-max-width">
  <h2 className="text-heading-1 text-gradient-full">Section Title</h2>
</section>

// Social icon with glow effects
<a href="#" className="hover:text-neon-blue hover:scale-125 hover:glow-md">
  <FaGithub />
</a>


/**
 * SCROLLBAR STYLING
 * ─────────────────────────────────────────────────────────────────────────────
 */

// Custom scrollbar with neon colors
// Thumb: Gradient from neon-blue to neon-purple
// Track: Dark with opacity
// Smooth scroll behavior enabled


/**
 * HOVER & TRANSITION EFFECTS
 * ─────────────────────────────────────────────────────────────────────────────
 */

Default Duration:   250ms
Extended Duration:  300ms - 350ms
Easing:             ease-out, ease-in-out

Common Effects:
  - Scale transformations (hover:scale-105, hover:scale-125)
  - Glow shadow animations
  - Color transitions
  - Border animations
  - Y-axis translations (hover:translate-y-[-8px])


/**
 * BEST PRACTICES
 * ─────────────────────────────────────────────────────────────────────────────
 */

1. Use design system classes instead of inline Tailwind
   ✅ className="btn-glow-primary"
   ❌ className="px-8 py-3 rounded-full bg-gradient-to-r..."

2. Combine component classes with state classes
   className="card-glow-elevated hover:shadow-glow-blue"

3. Use gradient text for emphasis
   className="text-gradient-cyan" or "text-gradient-full"

4. Layer animations for depth
   - Use multiple concurrent animations
   - Stagger animations with motion delays

5. Maintain consistent spacing with section classes
   - All major sections should use section-padding
   - Use section-max-width for width constraints

6. Apply glow effects judiciously
   - Use on interactive elements (buttons, cards)
   - Avoid excessive glowing on text content

7. Respect color hierarchy
   - Neon blue: Primary actions
   - Neon purple: Secondary emphasis
   - Neon pink: Subtle accents
   - White/gray: Body text


/**
 * BROWSER SUPPORT
 * ─────────────────────────────────────────────────────────────────────────────
 */

Modern browsers:
  ✓ Backdrop blur effects
  ✓ CSS gradients
  ✓ CSS animations
  ✓ Box shadows
  ✓ Smooth scrolling

Fallbacks included for:
  - Older webkit versions
  - Mozilla Firefox
  - Edge and legacy versions
