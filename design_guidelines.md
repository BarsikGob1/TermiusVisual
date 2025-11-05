# Design Guidelines: ARMT VPN Landing Page

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Termius.com's modern, professional aesthetic while maintaining ARMT VPN's neon/cyberpunk identity. Blend Termius's clean glass morphism with current neon accents for a premium, tech-forward feel.

---

## Core Design Elements

### A. Typography
- **Primary Font**: Inter or SF Pro Display (via Google Fonts)
- **Headings**: Bold (700), 48-72px for H1, 36-48px for H2, 24-32px for H3
- **Body**: Regular (400), 16-18px with 1.6 line-height
- **Accent Treatment**: Apply subtle cyan-to-blue gradient on main headings
- **Language**: Russian (maintain existing content)

### B. Layout System
- **Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- **Container**: max-w-7xl with px-6 on mobile, px-12 on desktop
- **Section Padding**: py-16 mobile, py-24 desktop
- **Grid System**: 3-column on desktop, 1-column on mobile for features

### C. Visual Effects & Treatments

**Glass Morphism Cards**:
- Semi-transparent backgrounds (rgba(20, 20, 20, 0.4))
- backdrop-filter: blur(12px)
- Subtle border: 1px solid rgba(255, 255, 255, 0.08)
- Soft shadows with cyan glow on hover

**Gradient Accents**:
- Primary: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)
- Secondary: linear-gradient(135deg, #f857a6 0%, #ff5858 100%)
- Use on buttons, section dividers, and accent lines

**Animations** (minimal, purposeful):
- Gentle float on hero image (2-3s ease-in-out)
- Fade-up on scroll for sections (0.6s)
- Subtle scale (1.02) on card hover with glow effect

---

## Hero Section

**Layout**: Two-column split (40% text / 60% image on desktop)

**Left Column**:
- Main headline with gradient text treatment
- Subheadline in lighter gray
- Two CTA buttons (primary gradient, secondary with border)
- Compact spacing to maintain focus

**Right Column - Hero Image**:
- **Primary Visual**: Use the provided hacker image prominently
- Position: Centered or slightly offset for dynamic feel
- Treatment: Add subtle cyan glow around edges, slight parallax on scroll
- Overlay: Optional scanline or matrix-style overlay for cyberpunk effect

**Background**: Deep black (#0a0a0a) with radial gradient spotlight effect from hero image area

---

## Features Section

**Layout**: 3-column grid on desktop

**Feature Cards**:
- Glass morphism treatment with blur
- Icon: Font Awesome icons, 40px, cyan color
- Title: 20px bold
- Description: 16px, gray-300
- Hover: Lift effect (translateY(-8px)) with enhanced cyan glow

**Icons to Use**:
- Speed: fa-bolt
- Security: fa-lock
- Global Access: fa-globe

---

## Pricing Section

**Layout**: 2-column grid with max-w-5xl container

**Pricing Cards**:
- Glass morphism with stronger blur
- Highlight card (10 devices): Add cyan border glow
- Price display: Large bold numbers (32px) with currency
- Feature list: Checkmarks or bullet points
- CTA button at bottom with full width

**Visual Hierarchy**:
- Differentiate plans with subtle background intensity
- Add "Popular" badge on recommended plan

---

## Additional Sections

**Social Proof** (new section after hero):
- Horizontal strip with trust indicators
- "Trusted by X users" stat with icon
- Telegram subscriber count
- Server locations count
- Use blur backdrop with gradient border

**Protocols Section**:
- Visual representation of supported VPN protocols
- Icon grid layout (4 columns on desktop)
- Each protocol with badge-style card

**Footer**:
- Multi-column layout: Links, Contact, Social
- Newsletter signup with gradient button
- Copyright and legal links
- Subtle top border with gradient

---

## Navigation

**Header**:
- Fixed position with backdrop blur
- Logo + icon on left
- Navigation links centered or right-aligned
- Semi-transparent background (rgba(0, 0, 0, 0.8))
- Border-bottom: 1px gradient line

---

## Color Strategy (Non-Specific)

While not defining exact colors, establish these contrast relationships:
- Deep backgrounds for depth
- High contrast text for readability  
- Glow effects for interactive elements
- Gradient treatments for primary actions
- Semi-transparent overlays for layering

---

## Component Specifications

**Buttons**:
- Primary: Gradient background with glow, white text, rounded-lg
- Secondary: Border with gradient, transparent background
- Hover: Scale 1.05, enhanced glow
- Padding: px-8 py-3 for large, px-6 py-2 for medium

**Input Fields** (contact/newsletter):
- Glass morphism background
- Subtle border
- Focus state: Cyan glow
- Padding: px-4 py-3

**Dividers**:
- Horizontal gradient lines between major sections
- 1-2px height, 50% width, centered

---

## Responsive Behavior

**Mobile** (< 768px):
- Single column layouts
- Reduced padding (py-12 for sections)
- Stacked hero (image on top, text below)
- Simplified animations

**Tablet** (768px - 1024px):
- 2-column grids where applicable
- Moderate spacing adjustments

**Desktop** (> 1024px):
- Full multi-column layouts
- Enhanced parallax and hover effects
- Wider containers

---

## Images

**Hero Section**:
- Large hero image: The provided hacker in hoodie image
- Placement: Right side of hero, taking 50-60% width
- Treatment: Subtle cyan edge glow, optional scanline overlay
- Mobile: Full-width, positioned above text content

**Supporting Visuals**:
- VPN/security themed abstract graphics as background accents
- Server/network node illustrations for protocols section
- Use subtle, non-distracting placements