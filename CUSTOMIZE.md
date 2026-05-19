<!-- CINEMATIC PORTFOLIO - QUICK CUSTOMIZATION GUIDE -->

## 🎨 How to Customize Your Portfolio

### 1. **Update Your Information**

#### Navbar Branding
File: `src/components/Navbar.tsx`
```tsx
<a href="#" className="text-gradient-cyan">
  &lt; Your Name /&gt;  ← Change this
</a>
```

#### Hero Section
File: `src/sections/Hero.tsx`
```tsx
<h1 className="text-gradient-full">
  Your Name              ← Update your name
</h1>

<p className="text-gray-400">
  Your Title & Description   ← Update your title
</p>

<a href="https://github.com/yourprofile">  ← Update links
<a href="https://linkedin.com/in/yourprofile">
```

#### Contact Email
File: `src/sections/Contact.tsx`
```tsx
<a href="mailto:your@email.com">  ← Update email
```

#### Footer Branding
File: `src/components/Footer.tsx`
```tsx
<h3 className="text-gradient-cyan">
  &lt; Your Name /&gt;  ← Update branding
</h3>
```

---

### 2. **Customize Color Scheme**

File: `tailwind.config.js`

Current Colors:
```js
neon: {
  blue: '#00d9ff',      // Primary glow
  purple: '#a78bfa',    // Secondary accent
  pink: '#ec4899',      // Tertiary accent
  cyan: '#06b6d4',      // Alternative cyan
}
```

**To change colors:**
1. Replace hex codes with your preferred colors
2. All components using `btn-glow-primary`, `text-gradient-full`, etc. will update automatically

Popular alternatives:
- **For blue**: #0084ff (Facebook), #1da1f2 (Twitter), #00d9ff (Neon)
- **For purple**: #7b68ee (Medium purple), #a78bfa (Soft purple)
- **For cyan**: #00ddff (Bright), #06b6d4 (Medium)

---

### 3. **Modify Fonts**

File: `index.html`
```html
<!-- Currently using Inter -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

<!-- Alternatives to try: -->
<!-- Poppins (rounded) -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet" />

<!-- Sora (modern) -->
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap" rel="stylesheet" />

<!-- JetBrains Mono (tech) -->
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />
```

Then update in `tailwind.config.js`:
```js
theme: {
  extend: {
    fontFamily: {
      sans: ['Poppins', 'ui-sans-serif'],  // Change 'Poppins' to your font
    }
  }
}
```

---

### 4. **Add Your Projects**

File: `src/sections/Projects.tsx`

```tsx
const projects = [
  {
    title: 'Project Title',           // Your project name
    description: 'What does it do?',  // Brief description
    tech: ['React', 'Node.js'],       // Tech stack
    github: 'https://github.com/...',
    live: 'https://demo-url.com',
  },
  // Add more projects by copying this object
]
```

---

### 5. **Update Your Skills**

File: `src/sections/About.tsx`

```tsx
const skills = [
  'React',
  'TypeScript',
  'Node.js',
  'Tailwind CSS',
  'Figma',
  'Git',
  // Add your skills here
]
```

---

### 6. **Customize Sections**

#### Change Section Spacing
File: `src/styles/index.css` or `tailwind.config.js`

```js
spacing: {
  section: '6rem',      // Large spacing (large screens)
  'section-sm': '3rem', // Small spacing (mobile)
}
```

Then use:
```tsx
<section className="section-padding">
  {/* Content */}
</section>
```

#### Change Typography Sizes
File: `tailwind.config.js`

```js
fontSize: {
  'display': ['3.5rem', { lineHeight: '1.1' }],    // Hero title
  'heading-1': ['2.5rem', { lineHeight: '1.2' }],  // Section headers
  'heading-2': ['2rem', { lineHeight: '1.3' }],    // Subheaders
  'body-lg': ['1.125rem', { lineHeight: '1.75' }], // Large text
  'body': ['1rem', { lineHeight: '1.6' }],         // Default text
}
```

---

### 7. **Customize Button Styles**

Current button variants available:
```tsx
// Primary action (blue gradient)
<button className="btn-glow-primary">
  View Projects
</button>

// Secondary action (border + glow)
<button className="btn-glow-secondary">
  Get In Touch
</button>

// Accent action (purple gradient)
<button className="btn-glow-accent">
  Learn More
</button>
```

To create a new button variant, add to `src/styles/index.css`:
```css
.btn-glow-custom {
  @apply px-8 py-3 rounded-full font-semibold transition-all duration-300;
  @apply bg-gradient-to-r from-neon-pink to-neon-blue text-white;
  @apply shadow-glow-pink hover:scale-105;
}
```

---

### 8. **Add More Sections**

Template for a new section:

```tsx
// File: src/sections/NewSection.tsx
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function NewSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="newsection" ref={ref} className="section-padding section-max-width">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-heading-1 text-gradient-full mb-12 text-center"
      >
        Section Title
      </motion.h2>

      {/* Your content here */}
    </section>
  )
}
```

Then add to `src/App.tsx`:
```tsx
import NewSection from './sections/NewSection'

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <NewSection />  {/* Add here */}
      {/* ... */}
    </main>
  )
}
```

---

### 9. **Available Utility Classes**

#### Text Classes
```tsx
className="text-gradient-cyan"     // White to cyan
className="text-gradient-purple"   // White to purple
className="text-gradient-full"     // Full gradient effect
```

#### Card Classes
```tsx
className="card-glow"              // Base card
className="card-glow-elevated"     // Lifts on hover
className="card-glow-bordered"     // Gradient border
```

#### Glow Effects
```tsx
className="glow-md"                // Medium glow
className="glow-lg"                // Large glow
className="glow-purple-md"         // Purple glow
className="hover:glow-blue"        // Glow on hover
```

#### Background Effects
```tsx
className="bg-dark-glass"          // Dark transparent + blur
className="glass-effect"           // Light glass morphism
className="glass-effect-dark"      // Dark glass morphism
```

#### Animations
```tsx
className="animate-float"          // Floating motion
className="animate-glow"           // Pulsing glow
```

---

### 10. **Performance Optimization**

The portfolio already includes:
- ✅ Scroll-triggered animations (Framer Motion useInView)
- ✅ Optimized images (max-width: 100%)
- ✅ CSS animation hardware acceleration (-webkit-backface-visibility)
- ✅ Smooth scrolling
- ✅ Optimized gradient rendering

No further optimization needed for typical portfolios!

---

### 11. **Deploy Your Portfolio**

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview

# Deployment options:
# - Vercel (https://vercel.com) - Recommended for Vite
# - Netlify (https://netlify.com)
# - GitHub Pages
# - Firebase Hosting
```

---

### Tips & Tricks

1. **Color Testing**: Use browser DevTools to test hex colors before committing
2. **Performance**: All animations use GPU acceleration (transform, opacity)
3. **Accessibility**: All interactive elements have proper hover states
4. **Mobile First**: Test on mobile devices - the design is fully responsive
5. **Dark Mode**: The portfolio is already dark-themed for low light comfort

---

Good luck with your portfolio! 🚀
