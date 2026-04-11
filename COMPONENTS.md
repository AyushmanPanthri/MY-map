# 🎨 Vibe Atlas - Components & API Reference

## CSS Classes Reference

### Layout Components

#### `.container`
Main content container, max-width 1200px, centered with padding.
```html
<div class="container">
  <!-- Main content -->
</div>
```

#### `section`
Full-width section with padding (5rem vertical, 2rem horizontal).
Suitable for major content blocks with alternating backgrounds.

#### `.hero`
Hero section - full viewport height, centered content, animated backgrounds.
```html
<section class="hero">
  <div class="hero-content">
    <h1>Title</h1>
    <p>Subtitle</p>
  </div>
</section>
```

---

### Navigation Components

#### `header`
Sticky navigation bar with blur effect and border.

#### `.navbar`
Flexbox container for header content with space-between alignment.

#### `.nav-brand`
Site logo/name with gradient text effect.

#### `.nav-links`
Horizontal list of navigation links. Becomes a vertical dropdown menu on mobile (handled by JavaScript).

#### `.nav-link`
Individual navigation link with hover effect and active state indicator.

#### `.nav-right`
Container for buttons/actions on the right side of navbar.

---

### Button Components

#### `.btn`
Base button class with padding, border-radius, and transitions.

**Variants:**

#### `.btn-primary`
Blue-to-green gradient with glow shadow effect.
```html
<button class="btn btn-primary">Click Me</button>
```

#### `.btn-secondary`
Transparent with border, primary color text.
```html
<button class="btn btn-secondary">Secondary</button>
```

#### `.btn-sm`
Small button size (10px padding instead of 14px).
```html
<button class="btn btn-primary btn-sm">Small Button</button>
```

#### `.btn-social`
Social login button style (full width, subtle border).
```html
<button class="btn-social">🔵 Continue with Google</button>
```

---

### Card Components

#### `.destination-card`
Destination showcase card with hover lift effect.
```html
<div class="destination-card">
  <div class="card-image-fallback">🏝️</div>
  <div class="card-content">
    <div class="card-location">Asia</div>
    <h4 class="card-title">Destination Name</h4>
    <p class="card-description">Description...</p>
    <div class="card-mood">
      <span class="mood-tag relax">🧘 Relax</span>
    </div>
  </div>
</div>
```

#### `.card-image-fallback`
Fallback container for emoji/icons (180px height) with shimmer animation.

#### `.card-content`
Text content area with flex layout and gap spacing.

#### `.card-location`
Small uppercase label for location (cyan color).

#### `.card-title`
Main destination title.

#### `.card-description`
Detailed description text.

#### `.card-mood`
Container for mood tags (flex with wrap).

#### `.mood-tag`
Individual mood tag with color variants:
- `.mood-tag.relax` - Green
- `.mood-tag.adventure` - Gold
- `.mood-tag.party` - Pink
- `.mood-tag.nature` - Sky blue

---

### Feature Components

#### `.feature-card`
Feature showcase card with glassmorphic design (used in Why Choose Vibe Atlas section).

#### `.feature-icon`
Large emoji icon (2.5rem font size).

#### `.features-grid`
Grid layout for features (responsive, min-width 280px).

---

### Form Components

#### `.form-card`
Container for forms with glassmorphic styling.

#### `.form-group`
Individual form input wrapper with label.

#### `.form-row`
Two-column grid for arranging multiple form groups.

#### `.form-group-full`
Full-width form group (spans both columns).

---

### Modal Components

#### `.modal`
Overlay modal with backdrop blur.
```html
<div class="modal" id="authModal">
  <div class="modal-content">
    <!-- Modal content here -->
  </div>
</div>
```

#### `.modal.active`
Active state that shows the modal (display: flex).

#### `.modal-content`
Modal body with padding and max-width.

#### `.modal-close`
Close button (top right, X icon).

#### `.auth-card`
Specialized modal card for authentication forms.

#### `.auth-divider`
Divider with text in the middle ("Or").

#### `.auth-footer`
Footer text with link (e.g., "Don't have an account?").

---

### Utility Classes

#### `.page`
Wrapper for page content. Hidden by default, shown via JavaScript.
```html
<section id="explore" class="page"><!-- Page content --></section>
```

#### `.active`
Active state for page visibility and nav links.

#### `.loader`
Spinning loader animation.

#### `.pulse`
Pulsing opacity animation.

---

### Layout Sections

#### `.features`
Features section with subtle background gradient.

#### `.about`
About section (inherits features styling).

#### `.about-content`
Two-column grid layout for about section (responsive).

#### `.about-image`
Placeholder image area with gradient and emoji.

#### `.about-text`
Text content in about section.

---

## JavaScript Functions Reference

### Page Navigation

#### `navigateToPage(page)`
Switch between pages (landing, explore, about).
```javascript
navigateToPage("explore"); // Navigate to explore page
```

#### `initializePageNavigation()`
Set up click handlers for all navigation links.
Called on page load automatically.

---

### Card Filtering & Rendering

#### `filterDestinations(mood)`
Filter cards by mood category.
```javascript
filterDestinations("adventure"); // Show only adventure destinations
filterDestinations("all");        // Show all destinations
```

#### `renderCards()`
Render filtered destinations to the DOM.
Called when filter changes.

#### `createDestinationCard(destination, index)`
Create a single destination card element.
Returns HTMLElement with event listeners.

#### `showDestinationDetail(destination)`
Display destination details in a modal.
Called when "Learn More" button is clicked.

---

### Authentication

#### `openAuthModal()`
Open the login/signup modal.
```javascript
openAuthModal();
```

#### `closeModal()`
Close any open modal.
```javascript
closeModal();
```

#### `switchAuthForm()`
Toggle between login and signup forms.
```javascript
switchAuthForm();
```

---

### Mobile Menu

#### `handleMobileMenu()`
Set up mobile hamburger menu toggle.
Shows/hides navigation on small screens.

---

### Initialization

#### `initializeButtons()`
Set up button event listeners (Explore, Login, Filters).
Called on page load.

#### `initializeCards()`
Initialize destination cards grid.
Called on page load.

---

## CSS Variables (Customization)

Located in `:root` selector, easily customizable:

```css
:root {
  --primary: #38bdf8;           /* Cyan - main interactive color */
  --secondary: #22c55e;         /* Green - secondary accent */
  --accent: #f59e0b;            /* Gold - special emphasis */
  --dark-bg: #020617;           /* Deep dark background */
  --card-bg: #0f172a;           /* Card background */
  --text-primary: #e2e8f0;      /* Main text color */
  --text-secondary: #cbd5e1;    /* Secondary text color */
  --border: rgba(255, 255, 255, 0.08); /* Border color */
  --shadow-sm: 0 4px 6px rgba(0, 0, 0, 0.3);   /* Small shadow */
  --shadow-lg: 0 20px 60px rgba(0, 0, 0, 0.5); /* Large shadow */
}
```

---

## Responsive Breakpoints

### Desktop
Default styles, full multi-column layout.

### Tablet & Below (max-width: 768px)
- Navigation links hidden (use mobile menu)
- Single card column
- Adjusted hero section
- Stacked content

### Mobile (max-width: 480px)
- Smaller fonts
- Single column everywhere
- Optimized padding and spacing
- Small modal adjustments

---

## Animation Names

### Keyframe Animations
- `float` - Continuous upward floating motion
- `fadeInUp` - Fade in while moving up
- `slideInDown` - Slide down while appearing
- `slideIn` - Horizontal slide animation
- `shimmer` - Loading shimmer effect
- `spin` - Circular rotation (loaders)
- `pulse` - Opacity pulsing
- `fadeIn` - Simple fade animation
- `slideUp` - Slide up in animation

---

## Color Coding by Mood

### Mood Tag Colors
- **Relax** 🧘: Green (#22c55e) - Calming
- **Adventure** 🏔️: Gold (#f59e0b) - Warm & exciting
- **Party** 🎉: Pink (#ec4899) - Vibrant & energetic
- **Nature** 🌿: Sky Blue (#0ea5e9) - Cool & natural

---

## Example: Creating a New Page

```html
<!-- Add to HTML -->
<section id="yourpage" class="page">
  <div class="container">
    <h2>Your Page Title</h2>
    <!-- Content here -->
  </div>
</section>

<!-- Add navigation link -->
<li><a href="#" data-page="yourpage" class="nav-link">Your Page</a></li>
```

```javascript
// Already handled by initializePageNavigation()
// Just add the above HTML and it works!
```

---

## Tips for Customization

1. **Colors**: Edit CSS variables in `:root`
2. **Text**: Update HTML content directly
3. **Fonts**: Already using Inter from Google Fonts
4. **Spacing**: Use CSS variables or rem units
5. **Animations**: Modify `@keyframes` in CSS
6. **Destinations**: Edit `destinations` array in script.js
7. **Responsive**: Adjust breakpoints in media queries

---

All components use consistent styling with the dark theme, glassmorphism effects, and smooth animations for a premium user experience.
