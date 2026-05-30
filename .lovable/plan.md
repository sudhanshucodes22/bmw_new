

# BMW Premium Cinematic Showcase Website

## Overview
A 5-page cinematic BMW showcase with 3D car models, scroll-driven animations, and luxury design — built with React Three Fiber, Framer Motion, GSAP, and Tailwind CSS.

## Design System
- **Background**: #050507 (near black), **BMW Blue**: #1C6BFF, **Gold**: #C8A96E
- **Fonts**: Orbitron (display), Syne 800 (headings), Inter 300-400 (body)
- **Letter-spacing**: -2px on all headings

## Pages & Features

### Global Elements
- **Loading Screen**: BMW roundel assembles piece-by-piece, text types out, blue progress bar, cinematic reveal
- **Navbar**: Transparent → solid on scroll, BMW roundel SVG logo, navigation links, glowing "Build Your BMW" CTA
- **Custom Cursor**: Mini BMW roundel that follows mouse, enlarges on hover
- **Page Transitions**: Framer Motion AnimatePresence with slide + opacity + scale
- **Footer**: Dark with blue accent line, centered logo, links, social icons, tagline

### Page 1 — Homepage
- **Hero**: Full-screen with "DESIGNED TO THRILL" headline and detailed 3D BMW M4 built from geometric primitives (proper body shape with wheel arches, kidney grille, door creases, fastback roofline, angular headlights with bloom, LED taillight strip, 5-spoke wheels, carbon roof, side mirrors). MeshPhysicalMaterial with high metalness/clearcoat. Cinematic dolly-zoom camera on load, free 360° orbit control.
- **Holographic Stat Cards**: Glass-morphism floating cards showing HP, 0-60, engine specs
- **Color Selector**: 8 BMW color swatches that change car body color with smooth transition
- **Stats Strip**: Animated counters (100+ Years, 12M+ Cars, 140+ Countries, 30+ Models)

### Page 2 — All Models
- 8 BMW model cards with Unsplash images, Orbitron titles, prices, specs
- 3D tilt effect on hover, stagger scroll reveal animations, "View Model" glow buttons

### Page 3 — Configurator
- Split layout: 3D car viewer (left) + config panel (right)
- Model selector, exterior color (8 swatches), interior trim, wheel styles, M packages
- Live price calculator, "Save Configuration" button, "Request Test Drive" modal

### Page 4 — Gallery
- Masonry grid with 12+ Unsplash BMW images
- Hover overlays, full-screen lightbox with navigation
- Filter tabs (All / M Series / SUV / Electric / Concept), smooth rearrange animation

### Page 5 — M Performance Experience
- Scroll-driven cinematic storytelling
- Section 1: Rotating 3D engine block, S58 specs with counter animation
- Section 2: SVG race track with car icon following path on scroll, Nürburgring lap time
- Section 3: Bento grid of BMW tech features with icons and descriptions

## Technical Approach
- React Three Fiber (@react-three/fiber@^8.18, @react-three/drei@^9.122.0, three@^0.160)
- Framer Motion for page transitions and scroll animations
- GSAP + ScrollTrigger for advanced scroll-driven effects
- React Router for navigation
- All 3D car geometry built from combined primitives (Box, Cylinder, Torus, etc.) with detailed shaping

