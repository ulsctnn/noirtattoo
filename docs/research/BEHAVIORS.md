# Magnetto – Behaviors Bible

## Smooth Scroll
- **Library**: Lenis (detected via `hasLenis: true` on `<html>`)
- **Implementation**: Install `@studio-freight/lenis`, initialize in root layout
- **Effect**: Buttery smooth scroll, slight deceleration

## Navbar
- **Model**: Fixed floating pill at **bottom** of viewport
- **Initial state**: Always visible, `rgba(0,0,0,0.24)` pill background
- **Scroll behavior**: N/A — always visible at bottom
- **Hover on nav links**: Unknown, likely subtle opacity change

## Hero Section
- **Model**: Static
- **Scroll behavior**: None observed (Framer may animate elements in on load)
- **Entry animations**: Elements likely fade/slide in on page load (Framer Motion)

## Projects Grid
- **Model**: Static layout, click to navigate
- **Hover**: Cards likely have a scale/opacity hover effect
- **No scroll-driven behavior observed**

## Services (IMPORTANT — click-driven)
- **Interaction model**: CLICK-DRIVEN pill tabs
- Pills: 01 Strategy, 02 Web Design, 03 Branding, 04 UI/UX
- Clicking a pill → changes which service image is in foreground + updates description text
- **Default active**: 01 Strategy (pill has white bg, others transparent)
- **Transition**: likely opacity/transform fade between states
- **NOT scroll-driven** — verified by observation

## Client Logo Boxes
- **Model**: Static, horizontal row (may have horizontal scroll on mobile)
- **Hover**: Possible opacity or scale effect on logo boxes

## Journal Cards
- **Model**: Static 3-column grid
- **Hover**: Possible scale effect on cards

## Footer Nav Links
- **Hover**: Animated underline (two lines that split apart on hover — "Line 1" and "Line 2" detected in DOM)

## Responsive Breakpoints
- Desktop: 1440px — full layout as described
- Mobile: 390px — single column stacking, reduced font sizes
- Approximate breakpoint: ~768px

## Entry Animations (Framer Motion)
- Sections animate in as they enter viewport (Framer's built-in)
- In our clone: use `framer-motion` `useInView` to replicate
- Pattern: fade up (opacity 0→1, y 20→0)
