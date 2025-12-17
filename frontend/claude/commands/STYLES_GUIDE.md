# Instagram-Style UI Design Guide

## /redesign-ui-instagram
Completely redesign the application UI to match Instagram's visual aesthetic with Fiverr functionality

## Design Philosophy

### Visual Style: Instagram-Inspired
- **Clean, minimalist interface** with lots of white space
- **Subtle shadows and borders** for depth
- **Rounded corners** on all interactive elements
- **Smooth animations and transitions**
- **Mobile-first responsive design**

### Color Palette
```css
Primary: #000000 (Black)
Accent: #FF3040 (Instagram Red)
Background: #FFFFFF (Pure White)
Secondary BG: #FAFAFA (Light Gray)
Border: #DBDBDB (Light Border)
Text Primary: #262626 (Dark Gray)
Text Secondary: #8E8E8E (Medium Gray)
Text Muted: #C7C7C7 (Light Gray)
```

### Typography
- **Primary Font**: SF Pro Display (system font)
- **Weights**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
- **Sizes**: 
  - Heading 1: 28px/32px
  - Heading 2: 24px/28px  
  - Heading 3: 20px/24px
  - Body: 14px/20px
  - Small: 12px/16px
  - Caption: 11px/14px

### Spacing System (Instagram-based)
- **Base unit**: 4px
- **Components**: 8px, 12px, 16px, 24px, 32px, 48px
- **Sections**: 64px, 96px, 128px

### Components Style Guide

#### Cards
```css
- Background: White (#FFFFFF)
- Border: 1px solid #DBDBDB
- Border-radius: 8px
- Shadow: 0 1px 3px rgba(0,0,0,0.1)
- Padding: 16px
- Mobile: Full width with 16px margin
```

#### Buttons
```css
Primary (Instagram Blue): 
- Background: #0095F6
- Text: White
- Border-radius: 8px
- Height: 32px
- Font-weight: 600

Secondary:
- Background: #EFEFEF
- Text: #262626
- Border-radius: 8px

Danger:
- Background: #ED4956
- Text: White

Ghost:
- Background: Transparent
- Text: #262626
- Border: 1px solid #DBDBDB
```

#### Input Fields
```css
- Border: 1px solid #DBDBDB
- Border-radius: 3px
- Height: 36px
- Background: #FAFAFA
- Focus: Border #0095F6, Background White
- Placeholder: #8E8E8E
```

#### Navigation
```css
Header:
- Height: 54px
- Background: White
- Border-bottom: 1px solid #DBDBDB
- Sticky positioning

Mobile Tab Bar:
- Height: 49px
- Background: White  
- Border-top: 1px solid #DBDBDB
- Fixed bottom positioning
```

#### Feed Layout
```css
Post Container:
- Max-width: 470px on desktop
- Full width on mobile
- Margin-bottom: 24px

Post Header:
- Height: 60px
- Padding: 16px
- User avatar: 32px diameter

Post Content:
- Images: Square aspect ratio (1:1)
- Text: 16px line height
```

#### Job Cards (Fiverr-style)
```css
Job Card:
- Background: White
- Border: 1px solid #DBDBDB  
- Border-radius: 8px
- Hover: Shadow upgrade
- Padding: 20px
- Margin-bottom: 16px

Gig Image:
- Aspect ratio: 16:9
- Border-radius: 8px
- Object-fit: cover
```

### Responsive Breakpoints
```css
Mobile: < 768px
Tablet: 768px - 1024px  
Desktop: > 1024px
```

### Animation Guidelines
```css
Transitions: 150ms ease-in-out
Hover states: Transform scale(1.02)
Button press: Transform scale(0.98)
Page transitions: 300ms ease-in-out
Loading states: Gentle pulse animation
```

### Icon Guidelines
- **Style**: Outline icons (similar to Heroicons)
- **Size**: 24px default, 20px small, 28px large
- **Stroke width**: 1.5px
- **Color**: Inherit from parent text color
- **Location**: `/src/components/icons/` directory

## Layout Patterns

### Mobile Layout
```
┌─────────────────┐
│ Sticky Header   │
├─────────────────┤
│                 │
│   Scrollable    │
│    Content      │
│                 │
├─────────────────┤
│ Bottom Tab Bar  │
└─────────────────┘
```

### Desktop Layout
```
┌─────────────────────────────────┐
│         Sticky Header           │
├─────────────────────────────────┤
│        │              │         │
│ Left   │    Main      │ Right   │
│ Sidebar│   Content    │ Sidebar │
│        │              │         │
└─────────────────────────────────┘
```

### Feed Layout (Instagram-style)
```
┌─────────────────┐
│ User Avatar     │
│ + Username      │
├─────────────────┤
│                 │
│  Post Image/    │
│   Content       │
│                 │
├─────────────────┤
│ Like Comment    │
│ Share Actions   │
├─────────────────┤
│ Caption Text    │
└─────────────────┘
```

## Implementation Commands

### /update-design-system
Update all UI components to match Instagram aesthetic:
- Redesign Button, Card, Input, Avatar components
- Update color variables and spacing
- Add Instagram-style shadows and borders

### /create-instagram-layout
Create Instagram-style layout structure:
- Mobile-first responsive navigation
- Feed layout with proper spacing
- Sidebar layouts for desktop
- Bottom tab bar for mobile

### /redesign-feed-components
Update feed components to look like Instagram:
- Post cards with proper image sizing
- Story-style user headers
- Like/comment/share button styling
- Caption and hashtag formatting

### /redesign-job-components
Update job marketplace to Fiverr aesthetic:
- Gig-style job cards with preview images
- Seller profile components
- Price and rating displays
- Category browsing interface

### /add-instagram-animations
Add smooth Instagram-style animations:
- Hover states and micro-interactions
- Loading animations
- Page transitions
- Pull-to-refresh effects

### /optimize-mobile-experience
Ensure perfect mobile experience:
- Touch-friendly button sizes (44px minimum)
- Swipe gestures for navigation
- Mobile-optimized forms
- Proper keyboard handling

## Quick Redesign Sequence

```bash
# 1. Update design system
/update-design-system

# 2. Create new layout structure  
/create-instagram-layout

# 3. Redesign feed to look like Instagram
/redesign-feed-components

# 4. Update job marketplace styling
/redesign-job-components

# 5. Add animations and polish
/add-instagram-animations

# 6. Mobile optimization
/optimize-mobile-experience
```

## Key Visual References
- **Instagram**: Clean white backgrounds, subtle borders, rounded profile images
- **Fiverr**: Professional job cards, clear pricing, seller ratings
- **Responsive**: Mobile-first design with touch-friendly interactions
- **Modern**: Subtle shadows, smooth animations, proper typography hierarchy