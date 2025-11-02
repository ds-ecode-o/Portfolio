# Design Guidelines for Divyansh Sharma's Portfolio

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern portfolio sites like Linear (for typography and spacing), Vercel (for dark theme execution), and Bruno Simon's portfolio (for creative personality). This project is experience-focused with visual-rich content requiring custom UI elements.

## Core Design Elements

### Typography
- **Headings**: Poppins (600-700 weight)
  - H1: text-5xl md:text-6xl lg:text-7xl
  - H2: text-3xl md:text-4xl lg:text-5xl
  - H3: text-2xl md:text-3xl
- **Body**: Inter (400 regular, 500 medium)
  - Body: text-base md:text-lg
  - Small: text-sm

### Color Palette
- **Background**: Dark gradient (#0a0a0f to #1a1a2e)
- **Accent Primary**: Cyan (#00bcd4)
- **Accent Secondary**: Purple (#7b1fa2)
- **Text Primary**: #e0e0e0
- **Text Secondary**: #a0a0a0
- **Card Background**: rgba(255,255,255,0.05) with backdrop blur

### Layout System
**Spacing Units**: Consistently use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for padding and margins
- Container: max-w-7xl mx-auto px-6 md:px-8
- Section vertical spacing: py-16 md:py-24 lg:py-32
- Card padding: p-6 md:p-8
- Component gaps: gap-6 md:gap-8 lg:gap-12

## Page-Specific Designs

### Home Page
**Hero Section** (h-screen with vertical centering):
- Circular profile photo (w-48 h-48 md:w-64 md:h-64) with cyan/purple gradient border glow
- Name in large Poppins heading with gradient text effect (cyan to purple)
- Tagline beneath in lighter weight
- Social buttons (LinkedIn, GitHub, LeetCode) in horizontal row with icon + label, hover glow effect
- "Download Resume" button with prominent gradient background (cyan to purple), white text, glow shadow on hover
- Animated particle background (subtle floating stars using CSS or particles.js)

### Navigation Bar
- Sticky top navigation with backdrop blur (backdrop-blur-lg bg-black/30)
- Logo/name on left, nav links centered or right-aligned
- Hover effects: cyan underline animation from center
- Mobile: Hamburger menu with smooth slide-in drawer

### About Page
**Two-column layout** (stack on mobile):
- Left column: Bio paragraph with engaging typography
- Right column: Education cards and Achievement badges
- Education cards: Timeline-style with year on left, details on right, connecting line in cyan
- Achievement badges: Pill-shaped with purple gradient background, white text

### Projects Page
**Grid Layout**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
- Project cards with image placeholder at top (aspect-ratio-16/9)
- Hover effect: lift card (translate-y-2), increase glow shadow
- Card content: Title, short description, tech stack tags (small pills with purple/cyan backgrounds), GitHub link icon
- Tech stack tags in flex-wrap row with gap-2

### Certifications Page
**Grid Layout**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Smaller cards than projects
- Logo/icon placeholder at top center
- Certification title in Poppins medium
- Issuing organization in smaller Inter text
- Subtle border with gradient on hover

### Resume Page
**Centered single-column layout** (max-w-4xl):
- Skills section with category headings and skill pills
- Interests section with icons
- Large, centered "Download Resume (PDF)" button with gradient background and download icon

### Contact Page
**Two-column layout** (stack on mobile):
- Left: Contact form with floating labels
  - Input fields with border-b focus effect (cyan underline expands)
  - Textarea for message
  - Submit button with gradient background
  - Success animation: checkmark with fade-in + thank you message
- Right: Social links repeated as large clickable cards with icons and labels

## Component Library

### Buttons
- **Primary**: Gradient background (cyan to purple), white text, rounded-lg, px-8 py-3, glow shadow, hover scale-105
- **Secondary**: Transparent with cyan border, cyan text, hover fill with cyan background
- **Icon buttons**: Circular or square with icon, transparent bg, border, hover glow

### Cards
- Background: backdrop-blur with subtle white overlay (bg-white/5)
- Border: 1px solid rgba(255,255,255,0.1)
- Border radius: rounded-xl
- Hover: transform scale-105 or translate-y-2, enhanced shadow/glow

### Form Inputs
- Dark background with subtle border
- Focus state: cyan bottom border expands, glow effect
- Floating labels that animate up on focus/filled

### Icons
Use Heroicons via CDN for all interface icons (menu, social links, arrows, download)

## Animations

### Page Transitions
- Fade in with slight upward movement (opacity 0 to 1, translate-y-4 to 0)
- Duration: 500ms with ease-out timing
- Stagger child elements by 100ms delay increments

### Scroll Animations
- Fade-up effect on scroll into view for sections
- Parallax effect on background stars (subtle movement opposite scroll direction)

### Background Animation
- Animated gradient background with slow pulse
- CSS-animated floating stars (small white dots with opacity animation)
- Random positioning across viewport

### Interactive Elements
- Hover scale effects on cards and buttons (scale-105)
- Smooth color transitions (transition-all duration-300)
- Glow effects on hover using box-shadow with cyan/purple colors

## Footer
- Full-width with dark background
- Copyright text centered
- Social icons row
- Spacing: py-12

## Scroll-to-Top Button
- Fixed bottom-right position (bottom-8 right-8)
- Circular button with gradient background
- Appears after scrolling 300px down with fade-in
- Smooth scroll behavior on click

## Responsive Breakpoints
- Mobile: Base styles (< 768px)
- Tablet: md: prefix (768px+)
- Desktop: lg: prefix (1024px+)
- Large Desktop: xl: prefix (1280px+)

## Images
**Profile Photo**: Hero section - circular with gradient border glow effect
**Project Screenshots**: Placeholder images for each project card (16:9 aspect ratio)
**Certification Logos**: Small square logos centered in certification cards
No large hero background image - use animated particle/gradient background instead