# Kataria LLC - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Greenlight Expediting's professional, trust-building aesthetic combined with modern B2B service site patterns. The design should convey expertise, reliability, and deep NYC knowledge through clean layouts and strategic visual hierarchy.

## Typography System
- **Primary Font**: 'Inter' or 'DM Sans' from Google Fonts for clean professionalism
- **Headings**: Font weights 700-800, sizes from text-4xl to text-6xl for hero, text-2xl to text-3xl for section headers
- **Body Text**: Font weight 400-500, text-base to text-lg for readability
- **Accent Text**: Font weight 600, text-sm to text-base for labels and captions

## Layout & Spacing System
**Tailwind Units**: Consistently use 4, 8, 12, 16, 20, and 24 for spacing (p-4, m-8, gap-12, etc.)
- Section padding: py-16 to py-24 on desktop, py-12 on mobile
- Container max-width: max-w-7xl with px-4 to px-8 for content
- Component spacing: space-y-8 to space-y-16 between major elements
- Grid gaps: gap-6 to gap-8 for card layouts

## Images
**Hero Section**: Large, professional NYC skyline/cityscape image as background (Manhattan buildings, construction site with permits visible, or DOB building exterior). Image should be high-quality, slightly desaturated to maintain text readability. Overlay with gradient (dark at bottom) for contrast.

**Service Icons**: Use Heroicons (outline style) via CDN for service representations - document-text, shield-check, wrench-screwdriver, users, chat-bubble-left-right, clock icons.

**Optional Supporting Images**: NYC Department of Buildings entrance, professional team working on permits, approved building plans (blurred for confidentiality).

## Component Library

### Navigation
- Fixed/sticky header with Kataria LLC logo (text-based, bold font)
- Desktop: Horizontal menu (Home, Services, About, Contact)
- Mobile: Hamburger menu with slide-out drawer
- CTA button in nav: "Get Started" or "Free Consultation"

### Hero Section
- Full-width background image with overlay
- Centered content: Company name, powerful headline ("Navigating NYC Building Regulations With Confidence" or "Your Trusted Partner for NYC Permit Expediting")
- Subheadline explaining value proposition
- Two CTAs: Primary "Schedule Consultation" with blurred background, Secondary "View Services" (outline style)
- Trust indicator: "Serving NYC Developers Since [Year]" or "500+ Projects Expedited"

### Services Section
- Section header: "Our Services" with supporting subtext
- Six service cards in 3-column grid (2 columns tablet, 1 column mobile)
- Each card: Icon, title, 2-3 sentence description
- Cards with subtle border, padding p-8, hover effect (subtle shadow lift)

### Client Trust Section
- "Trusted by NYC's Leading Developers" headline
- Logo grid or client name list (if logos unavailable, use text with subtle backgrounds)
- 4-6 columns on desktop, 2-3 on tablet, 2 on mobile

### Process/How It Works
- 4-step timeline or numbered cards
- Steps: 1) Consultation, 2) Application Prep, 3) Submission & Follow-up, 4) Approval & Delivery
- Horizontal flow on desktop, vertical stack on mobile

### About/Expertise Section
- Two-column layout: Text content + supporting element (stats, credentials, or image placeholder)
- Stats: "X Years Experience", "Y Projects Completed", "Z City Departments"
- Emphasis on NYC-specific expertise and relationships with city agencies

### Testimonial
- Single featured testimonial or 2-column testimonial cards
- Quote text, client name, company/role
- Subtle background differentiation from main content

### Contact Section
- Two-column layout: Form (60%) + Information (40%)
- Form fields: Name, Email, Phone, Project Type (dropdown: New Construction, Renovation, Violation Resolution, Other), Message
- Information column: Address (NYC location), Phone, Email, Business hours
- Submit button: "Send Inquiry" or "Request Consultation"

### Footer
- Three-column layout: Company info, Quick Links, Contact
- Copyright, privacy policy links
- Social media icons (if applicable - LinkedIn most relevant)

## Key Design Principles
1. **Trust & Professionalism**: Clean lines, generous whitespace, professional imagery
2. **Clarity**: Direct language, clear service descriptions, obvious CTAs
3. **NYC Focus**: Imagery and messaging emphasizing local expertise
4. **Accessibility**: High contrast ratios, readable font sizes, semantic HTML
5. **Responsiveness**: Mobile-first approach, content reflows naturally

## Minimal Animation
- Subtle fade-in on scroll for sections (optional)
- Smooth scroll for anchor links
- Hover states: slight shadow lift for cards, color shift for buttons
- No heavy parallax or complex animations