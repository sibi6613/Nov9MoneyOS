# Mani Landing Page Design Guidelines

## Design Approach: Apple Product Page Aesthetic

**Primary Reference**: Apple's Siri product pages (apple.com/siri)
**Design Philosophy**: Premium minimalism with focus on visual storytelling through smooth animations and high-quality imagery

## Core Design Elements

### Typography
- **Primary Font**: SF Pro Display (or Inter as fallback via Google Fonts)
- **Headline (Hero)**: 64px-80px, font-weight: 700, letter-spacing: -0.02em
- **Sub-headline**: 24px-28px, font-weight: 400, opacity: 0.8
- **CTA Button Text**: 16px, font-weight: 600
- **Footer Text**: 14px, font-weight: 400, opacity: 0.6

### Layout System
**Spacing Units**: Tailwind units of 4, 8, 12, 16, 20, 24
- Hero section: Full viewport height (100vh)
- Vertical section padding: py-20 to py-32
- Component spacing: mb-8, mb-12, mb-16 for stacking elements
- Container max-width: max-w-7xl with horizontal padding px-8

### Color Approach
Dark theme foundation with premium execution:
- Background: Deep charcoal/black gradient
- Text: High contrast white with strategic opacity (primary: 100%, secondary: 80%, tertiary: 60%)
- Accents: Subtle glows and gradients for depth
- CTA Button: Bright accent with blur background effect when over video

## Section Specifications

### Hero Section (Full Viewport)
**Layout**: Centered content with floating 3D smartphone mockup
**Background**: Dark abstract video loop (soundwave morphing into data visualizations - bar charts, pie charts - then back to wave)

**Content Stack** (centered):
1. Main headline: "Meet Mani." - Bold, dramatic typography
2. Sub-headline: "Like Jarvis, but for your money." - Elegant, understated
3. CTA Button: "Join Early Access" - Prominent with backdrop blur effect
4. 3D Smartphone Mockup: Photorealistic render, slightly angled, floating above background with subtle hover/scroll parallax

### Footer Section
**Two-part footer**:

1. **Story Tagline**: 
   - "Built with ❤️ by three friends who were tired of not knowing where their money went."
   - Centered, warm tone, py-12

2. **Legal/Links Footer**:
   - Social icons: Twitter/X, LinkedIn (icon-only, 24px)
   - "Contact Us" email link
   - "© 2024 Mani" copyright notice
   - Layout: Flex row, space-between, py-8

## Animations & Interactions

**Scroll-Based Animations** (use GSAP or Framer Motion):
- Hero headline: Fade in + slight upward motion on load
- Smartphone mockup: Subtle float/parallax on scroll
- Section transitions: Smooth fade + scale effects
- Background video: Seamless loop, 30-second duration

**Button States**:
- Default: Backdrop blur, border glow
- Hover: Increased glow intensity, slight scale (1.05)
- Active: Scale down (0.98)

## Component Library

### CTA Button (Primary)
- Padding: px-8 py-4
- Border radius: rounded-full or rounded-lg
- Backdrop blur effect (backdrop-blur-lg)
- Subtle border glow
- Transition duration: 200ms

### 3D Smartphone Mockup
- Use high-quality PNG with transparency
- Apply CSS transform for 3D rotation (~15° Y-axis)
- Add subtle shadow for depth
- Dimensions: ~400px height on desktop, scales down responsively

### Video Background
- Format: MP4, WebM fallback
- Optimization: 1080p maximum, compressed
- Autoplay, loop, muted, playsinline attributes
- Fallback: Dark gradient background

## Images

**Hero 3D Smartphone Mockup**:
- Description: Photorealistic iPhone or sleek smartphone render at slight angle, displaying Mani app's minimalist home screen with clean financial dashboard
- Placement: Center-right of hero section, floating over video background
- Style: Premium, Apple-like product photography aesthetic with soft shadows and subtle reflections

**Background Video Element**:
- Description: Abstract dark composition with glowing soundwave that morphs into clean data visualizations (rising bar charts, pie charts), then dissolves back. Futuristic, serene, fluid motion
- Placement: Full-screen hero background
- Style: Dark theme with subtle teal/blue glows, smooth transitions

## Responsive Behavior

**Desktop (1024px+)**: Full experience with all animations
**Tablet (768px-1023px)**: Reduced smartphone mockup size, maintained video background
**Mobile (<768px)**: 
- Stack content vertically
- Replace video with static gradient or first frame
- Smartphone mockup scales to 60% size
- Typography scales down proportionally (48px headline)

## Technical Notes

- Lazy load video after critical content
- Preload hero fonts for instant rendering
- Use CSS Grid for footer layout flexibility
- Implement intersection observers for scroll animations
- Ensure CTA button has sufficient contrast over video (backdrop-blur is critical)