# Magnetto – Page Topology

## Page URL
https://magnetto.framer.website/

## Page Height
~7569px (desktop 1440px wide)

## Layout Model
- Black `#000000` page background
- Each section rendered as a dark-gray `rgb(22,22,22)` **rounded-rectangle card** (~32px border-radius)
- Cards separated by black gutters (~8px padding on section wrapper)
- Lenis smooth scroll active (detected via `hasLenis: true`)
- Fixed floating navbar at bottom of viewport

## Z-Index Layers (top to bottom)
1. Floating Navbar (fixed, bottom, z-index high)
2. Section content
3. Page background (black)

## Sections (top to bottom)

| # | Name | Top (px) | Height (px) | Background |
|---|------|----------|-------------|------------|
| 1 | Hero / Desktop | 0 | 900 | `rgb(255,255,255)` outer → dark image |
| 2 | Projects | 900 | 1652 | transparent (black page bg) |
| 3 | About us | 2552 | 656 | gradient white→black |
| 4 | Clients | 3208 | 916 | `rgb(0,0,0)` outer / `rgb(22,22,22)` card |
| 5 | Services + Milestones | 4124 | 816 | `rgb(0,0,0)` outer / `rgb(22,22,22)` cards |
| 6 | Journal | 4940 | 996 | `rgb(0,0,0)` outer / `rgb(22,22,22)` card |
| 7 | Get In Touch / Contact | 5936 | 816 | `rgb(0,0,0)` outer |
| 8 | Footer | 6752 | 817 | `rgb(0,0,0)` outer / `rgb(22,22,22)` card |
| 9 | Translation (big text) | 7232 | 100 | transparent |

## Floating Navbar
- **Position**: fixed, bottom of viewport
- **Structure**: [avatar portrait] [HOME ABOUT PROJECTS JOURNAL] [CONTACT +]
- **Background**: `rgba(0,0,0,0.24)` pill shape
- **Contact button**: `rgb(255,255,255)` background, black text
- **Font**: Kode Mono 500

## Section Detail

### 1. Hero
- Full-screen (100vh)
- Background image: Maverick person (B&W portrait, top-right area)
- Text: "MAGNETTO" (Times New Roman, large serif), "DESIGN STUDIO・LONDON" (Kode Mono)
- Body copy below (Neue Montreal Regular)
- Small counter/number indicators on right side
- Thumbnail strip at bottom-right with 3 portfolio preview images

### 2. Projects
- 2×2 grid of full-bleed project cards
- Each card: 50% width, 800px height
- Category label (small, uppercase) above image
- Project title (large, white) overlay on image
- Cards: BEYOND TIME, BRAND REDEFINE, EVERY SECOND, TIMELESS MASTERY
- Rounded corners on cards

### 3. About us
- Gradient background (white at top → black at bottom)
- Left: large portrait/silhouette photo
- Right: "ABOUT" label badge, heading, description text
- "ABOUT US.25" counter badge

### 4. Clients
- "CLIENTS" heading (Kode Mono, very large, left-aligned)
- Description text (right-aligned)
- 5 client logo boxes in horizontal row
- Each logo box: rounded square, `rgba(99,99,99,0.24)` background
- Logos: Wave Studios (SVG), Meridian (SVG), arch. (SVG), + 2 more
- Logos appear as text+icon in gray

### 5. Services + Milestones (two-panel)
- Left panel (Services):
  - "SERVICES" heading (Kode Mono)
  - Stacked service images (4 images at angles)
  - Pill tabs: 01 Strategy, 02 Web Design, 03 Branding, 04 UI/UX
  - Description text below
  - INTERACTION: click-driven pill selection → image changes
- Right panel (Milestones):
  - "MILESTONES" heading (Kode Mono)
  - "7+" count (Kode Mono huge) + "Extensive Industry Experience"
  - Horizontal divider
  - "24+" count + "Projects Completed"

### 6. Journal
- "JOURNAL" heading (Kode Mono)
- Description text (right)
- 3 journal cards in horizontal row
- Each card: tall portrait image + title + category tag below
- Cards: "How AI is Transforming Design in 2025 / AI DESIGN", "How to Choose the Right Palette / VISUAL DESIGN", "10 Web Design Trends / TRENDS"

### 7. Contact
- Left: "GET IN TOUCH" large display text + description
- Right: Contact form
  - "CONTACT US.25" badge
  - Fields: First name, Last name, Email, Phone no.
  - SUBMIT button (white)
- Background: dark with warm orange/brown image

### 8. Footer
- "STAY CONNTECTED." (small label, note: typo in original)
- "HI@MAGNETTO.COM" (large, Kode Mono)
- Description paragraph
- "Made with Love by FTC Studio"
- Nav links column: Home, About, Projects(06), Journal(05), Contact us
- Social media icons: X, Instagram, LinkedIn, YouTube (SVG)
- Huge "Magnetto" text (mixed serif + mono font, bottom)
- "@2025 MAGNETTO Studio. All right reserved."
