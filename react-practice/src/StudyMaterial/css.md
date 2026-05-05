# CSS3 Interview Questions - Complete Guide

######################## CSS3

##Que1:- Explain CSS Box Model

##Ans:- 
The CSS Box Model describes how elements are rendered on a web page. Every HTML element is treated as a rectangular box with four main areas: content, padding, border, and margin.

**Box Model Components:**
1. **Content** - The actual content (text, images, etc.)
2. **Padding** - Space between content and border
3. **Border** - Line around the padding
4. **Margin** - Space outside the border

**Box Model Types:**
- **Standard Box Model** - Width/height includes only content
- **Border Box Model** - Width/height includes content + padding + border

**Example:**
```css
.box {
    width: 200px;
    height: 100px;
    padding: 20px;
    border: 5px solid black;
    margin: 10px;
    box-sizing: border-box; /* Includes padding and border in width/height */
}

/* Visual representation:
   Margin: 10px (outside)
   Border: 5px solid black
   Padding: 20px (inside)
   Content: 150px (200px - 20px padding - 5px border on each side)
*/
```

---

##Que2:- What are the differences between position: relative, absolute, fixed, and sticky?

##Ans:- 
CSS positioning controls how elements are positioned on the page. Each position value behaves differently:

**position: static (default):**
- Normal document flow
- Not affected by top, right, bottom, left

**position: relative:**
- Positioned relative to its normal position
- Still takes up space in document flow
- Can use top, right, bottom, left to offset

**position: absolute:**
- Positioned relative to nearest positioned ancestor
- Removed from normal document flow
- Other elements act as if it doesn't exist

**position: fixed:**
- Positioned relative to viewport
- Stays in same position when scrolling
- Removed from document flow

**position: sticky:**
- Switches between relative and fixed
- Sticks to specified position when scrolling
- Requires a threshold (top, bottom, etc.)

**Example:**
```css
.container {
    position: relative;
    height: 500px;
    border: 2px solid #ccc;
}

.relative-box {
    position: relative;
    top: 20px;
    left: 30px;
    background: lightblue;
}

.absolute-box {
    position: absolute;
    top: 50px;
    right: 20px;
    background: lightgreen;
}

.fixed-box {
    position: fixed;
    top: 10px;
    right: 10px;
    background: lightcoral;
}

.sticky-box {
    position: sticky;
    top: 0;
    background: lightyellow;
}
```

---

##Que3:- Explain Flexbox and its properties

##Ans:- 
Flexbox (Flexible Box Layout) is a one-dimensional layout method for arranging items in rows or columns. It provides efficient ways to distribute space and align items.

**Main Flexbox Properties:**

**Container Properties:**
- `display: flex` - Creates flex container
- `flex-direction` - Row, column, row-reverse, column-reverse
- `justify-content` - Aligns items along main axis
- `align-items` - Aligns items along cross axis
- `flex-wrap` - Allows items to wrap to new lines
- `gap` - Space between flex items

**Item Properties:**
- `flex-grow` - How much item should grow
- `flex-shrink` - How much item should shrink
- `flex-basis` - Initial size before free space distribution
- `flex` - Shorthand for grow, shrink, basis
- `align-self` - Override align-items for specific item

**Example:**
```css
.flex-container {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
    height: 300px;
    border: 2px solid #333;
}

.flex-item {
    flex: 1;
    min-width: 100px;
    height: 50px;
    background: lightblue;
    display: flex;
    align-items: center;
    justify-content: center;
}

.flex-item:nth-child(2) {
    flex: 2; /* Takes twice the space */
    align-self: flex-end; /* Override container alignment */
}
```

---

##Que4:- What is CSS Grid and when would you use it over Flexbox?

##Ans:- 
CSS Grid is a two-dimensional layout system that allows you to create complex layouts with rows and columns. It's more powerful than Flexbox for grid-based designs.

**CSS Grid vs Flexbox:**

**Use CSS Grid when:**
- Creating complex 2D layouts
- Need precise control over rows and columns
- Building page layouts (header, sidebar, main, footer)
- Creating card grids or image galleries

**Use Flexbox when:**
- Creating 1D layouts (row or column)
- Aligning items within a container
- Building navigation bars
- Centering content

**Grid Properties:**
```css
.grid-container {
    display: grid;
    grid-template-columns: 1fr 2fr 1fr; /* 3 columns */
    grid-template-rows: auto 1fr auto; /* 3 rows */
    gap: 20px;
    height: 100vh;
}

.grid-item {
    background: lightblue;
    padding: 20px;
}

.header {
    grid-column: 1 / -1; /* Span all columns */
}

.sidebar {
    grid-row: 2;
}

.main {
    grid-column: 2;
    grid-row: 2;
}

.footer {
    grid-column: 1 / -1;
}
```

---

##Que5:- What are CSS custom properties (variables) and their benefits?

##Ans:- 
CSS custom properties (CSS variables) allow you to store values that can be reused throughout your stylesheet. They make CSS more maintainable and dynamic.

**Benefits:**
1. **Reusability** - Define once, use many times
2. **Maintainability** - Change value in one place
3. **Dynamic** - Can be changed with JavaScript
4. **Scoping** - Can be global or local to elements
5. **Fallbacks** - Provide default values

**Syntax:**
```css
:root {
    --primary-color: #007bff;
    --secondary-color: #6c757d;
    --font-size: 16px;
    --spacing: 20px;
}

.button {
    background-color: var(--primary-color);
    font-size: var(--font-size);
    padding: var(--spacing);
    color: white;
}

.button:hover {
    background-color: var(--secondary-color);
}

/* With fallback */
.text {
    color: var(--text-color, #333); /* Fallback to #333 if --text-color not defined */
}

/* Scoped variables */
.card {
    --card-bg: #f8f9fa;
    background-color: var(--card-bg);
}
```

---

##Que6:- What is mobile-first approach in CSS?

##Ans:- 
Mobile-first is a design approach where you start designing for mobile devices first, then progressively enhance for larger screens. This ensures better performance and user experience on mobile devices.

**Mobile-First Benefits:**
1. **Performance** - Smaller CSS files for mobile
2. **User Experience** - Optimized for most common device
3. **Progressive Enhancement** - Add features for larger screens
4. **Touch-Friendly** - Better touch interactions

**Implementation:**
```css
/* Mobile-first: Base styles for mobile */
.container {
    width: 100%;
    padding: 10px;
    font-size: 14px;
}

.navigation {
    display: none; /* Hidden on mobile */
}

.mobile-menu {
    display: block;
}

/* Tablet: 768px and up */
@media (min-width: 768px) {
    .container {
        padding: 20px;
        font-size: 16px;
    }
    
    .mobile-menu {
        display: none;
    }
    
    .navigation {
        display: flex;
    }
}

/* Desktop: 1024px and up */
@media (min-width: 1024px) {
    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 30px;
    }
    
    .grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
    }
}
```

---

##Que7:- Explain different units in CSS (px, em, rem, %, vw, vh)

##Ans:- 
CSS units determine the size of elements. Different units have different behaviors and use cases:

**Absolute Units:**
- **px** - Pixels, fixed size regardless of device
- **pt** - Points, mainly for print
- **in, cm, mm** - Physical measurements

**Relative Units:**
- **em** - Relative to parent element's font-size
- **rem** - Relative to root element's font-size
- **%** - Percentage of parent element
- **vw** - 1% of viewport width
- **vh** - 1% of viewport height
- **vmin/vmax** - Smaller/larger of vw or vh

**Example:**
```css
html {
    font-size: 16px; /* Root font size */
}

.container {
    font-size: 18px;
    width: 80%; /* 80% of parent width */
    height: 50vh; /* 50% of viewport height */
}

.text {
    font-size: 1.2em; /* 1.2 × 18px = 21.6px */
    margin: 1rem; /* 1 × 16px = 16px */
    padding: 2em; /* 2 × 21.6px = 43.2px */
}

.full-width {
    width: 100vw; /* Full viewport width */
    height: 100vh; /* Full viewport height */
}

.responsive-text {
    font-size: clamp(14px, 4vw, 24px); /* Min 14px, preferred 4vw, max 24px */
}
```

---

##Que8:- What are CSS media queries and breakpoints?

##Ans:- 
Media queries allow you to apply CSS styles based on device characteristics like screen size, resolution, and orientation. Breakpoints are specific screen sizes where the layout changes.

**Common Breakpoints:**
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1439px
- **Large Desktop**: 1440px+

**Media Query Types:**
```css
/* Screen size */
@media (max-width: 768px) {
    .container { padding: 10px; }
}

@media (min-width: 769px) and (max-width: 1024px) {
    .container { padding: 20px; }
}

/* Device orientation */
@media (orientation: landscape) {
    .sidebar { width: 200px; }
}

@media (orientation: portrait) {
    .sidebar { width: 100%; }
}

/* Screen resolution */
@media (min-resolution: 2dppx) {
    .logo { background-image: url('logo@2x.png'); }
}

/* Combined queries */
@media screen and (min-width: 768px) and (max-width: 1024px) {
    .grid { grid-template-columns: repeat(2, 1fr); }
}
```

---

##Que9:- How do you implement responsive images?

##Ans:- 
Responsive images adapt to different screen sizes and device capabilities. There are several techniques to implement them:

**1. CSS-based Responsive Images:**
```css
.responsive-img {
    max-width: 100%;
    height: auto;
    display: block;
}

/* Different images for different screen sizes */
.hero-image {
    background-image: url('hero-mobile.jpg');
}

@media (min-width: 768px) {
    .hero-image {
        background-image: url('hero-tablet.jpg');
    }
}

@media (min-width: 1024px) {
    .hero-image {
        background-image: url('hero-desktop.jpg');
    }
}
```

**2. HTML Picture Element:**
```html
<picture>
    <source media="(min-width: 1024px)" srcset="large.jpg">
    <source media="(min-width: 768px)" srcset="medium.jpg">
    <img src="small.jpg" alt="Responsive image">
</picture>
```

**3. Srcset Attribute:**
```html
<img src="image.jpg" 
     srcset="image-320w.jpg 320w,
             image-640w.jpg 640w,
             image-1024w.jpg 1024w"
     sizes="(max-width: 320px) 280px,
            (max-width: 640px) 600px,
            1000px"
     alt="Responsive image">
```

---

##Que10:- What are CSS preprocessors (Sass, Less) and their advantages?

##Ans:- 
CSS preprocessors extend CSS with programming features like variables, nesting, mixins, and functions. They compile to regular CSS.

**Popular Preprocessors:**
- **Sass/SCSS** - Most popular, Ruby-based
- **Less** - JavaScript-based
- **Stylus** - Node.js-based

**Advantages:**
1. **Variables** - Reusable values
2. **Nesting** - Hierarchical structure
3. **Mixins** - Reusable code blocks
4. **Functions** - Built-in and custom functions
5. **Import** - Modular CSS files
6. **Math Operations** - Calculations in CSS

**Sass Example:**
```scss
// Variables
$primary-color: #007bff;
$font-size: 16px;
$spacing: 20px;

// Mixins
@mixin button-style($bg-color, $text-color: white) {
    background-color: $bg-color;
    color: $text-color;
    padding: $spacing;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    
    &:hover {
        background-color: darken($bg-color, 10%);
    }
}

// Nesting
.button {
    @include button-style($primary-color);
    
    &.large {
        font-size: $font-size * 1.5;
        padding: $spacing * 1.5;
    }
    
    &.small {
        font-size: $font-size * 0.8;
        padding: $spacing * 0.5;
    }
}

// Functions
.container {
    width: percentage(2/3); // 66.66667%
    margin: $spacing * 2;
}
```

---

##Que11:- Explain CSS specificity and cascade

##Ans:- 
CSS specificity determines which styles are applied when multiple rules target the same element. The cascade determines the order of style application.

**Specificity Calculation:**
- **Inline styles**: 1000 points
- **IDs**: 100 points each
- **Classes, attributes, pseudo-classes**: 10 points each
- **Elements, pseudo-elements**: 1 point each

**Cascade Order:**
1. **Source order** - Later rules override earlier ones
2. **Specificity** - Higher specificity wins
3. **Importance** - `!important` overrides everything

**Example:**
```css
/* Specificity: 1 point (element) */
div { color: red; }

/* Specificity: 10 points (class) */
.text { color: blue; }

/* Specificity: 11 points (class + element) */
div.text { color: green; }

/* Specificity: 100 points (ID) */
#special { color: purple; }

/* Specificity: 1000 points (inline style) */
<div style="color: orange;">Text</div>

/* Specificity: 1000+ points (!important) */
.text { color: black !important; }

/* Result: black (due to !important) */
```

---

##Que12:- What are pseudo-classes and pseudo-elements?

##Ans:- 
Pseudo-classes and pseudo-elements allow you to style specific states or parts of elements that don't exist in the HTML.

**Pseudo-classes** - Style element states:
- `:hover` - When mouse hovers over element
- `:focus` - When element has focus
- `:active` - When element is being activated
- `:first-child` - First child element
- `:last-child` - Last child element
- `:nth-child(n)` - Nth child element

**Pseudo-elements** - Style parts of elements:
- `::before` - Insert content before element
- `::after` - Insert content after element
- `::first-line` - First line of text
- `::first-letter` - First letter of text

**Example:**
```css
.button {
    background: blue;
    color: white;
    padding: 10px 20px;
    border: none;
    cursor: pointer;
}

/* Pseudo-classes */
.button:hover {
    background: darkblue;
}

.button:focus {
    outline: 2px solid orange;
}

.button:active {
    transform: translateY(1px);
}

.button:disabled {
    background: gray;
    cursor: not-allowed;
}

/* Pseudo-elements */
.button::before {
    content: "→ ";
    margin-right: 5px;
}

.button::after {
    content: " ←";
    margin-left: 5px;
}

/* Complex selectors */
.list li:first-child {
    font-weight: bold;
}

.list li:last-child {
    border-bottom: none;
}

.list li:nth-child(odd) {
    background: #f0f0f0;
}
```

---

##Que13:- How do CSS animations and transitions work?

##Ans:- 
CSS animations and transitions create smooth visual effects. Transitions animate property changes, while animations create complex sequences.

**CSS Transitions:**
- Animate property changes smoothly
- Triggered by state changes (hover, focus, etc.)
- Simple and lightweight

**CSS Animations:**
- Create complex sequences with keyframes
- Can loop, reverse, and have multiple steps
- More powerful but heavier

**Transition Example:**
```css
.button {
    background: blue;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 4px;
    transition: all 0.3s ease;
    /* Shorthand: property duration timing-function delay */
}

.button:hover {
    background: red;
    transform: scale(1.1);
    box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

/* Multiple properties */
.card {
    transition: 
        transform 0.3s ease,
        box-shadow 0.3s ease,
        background-color 0.2s linear;
}
```

**Animation Example:**
```css
@keyframes slideIn {
    0% {
        transform: translateX(-100%);
        opacity: 0;
    }
    50% {
        opacity: 0.5;
    }
    100% {
        transform: translateX(0);
        opacity: 1;
    }
}

.slide-in {
    animation: slideIn 1s ease-in-out;
    /* Shorthand: name duration timing-function delay iteration-count direction */
}

.bounce {
    animation: bounce 2s infinite;
}

@keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
        transform: translateY(0);
    }
    40% {
        transform: translateY(-30px);
    }
    60% {
        transform: translateY(-15px);
    }
}
```

---

##Que14:- What is CSS-in-JS and its pros/cons?

##Ans:- 
CSS-in-JS is a styling approach where CSS is written in JavaScript files instead of separate CSS files. Popular libraries include styled-components, emotion, and JSS.

**Pros:**
1. **Scoped styles** - No global CSS conflicts
2. **Dynamic styling** - Styles based on props/state
3. **Type safety** - TypeScript support
4. **Dead code elimination** - Unused styles removed
5. **Component co-location** - Styles with components

**Cons:**
1. **Runtime overhead** - Styles generated at runtime
2. **Learning curve** - New syntax to learn
3. **Bundle size** - Additional JavaScript
4. **Debugging** - Harder to debug styles
5. **SEO** - Potential FOUC (Flash of Unstyled Content)

**Example (styled-components):**
```jsx
import styled from 'styled-components';

const Button = styled.button`
    background: ${props => props.primary ? 'blue' : 'gray'};
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
        background: ${props => props.primary ? 'darkblue' : 'darkgray'};
        transform: scale(1.05);
    }
    
    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
`;

// Usage
<Button primary>Primary Button</Button>
<Button>Secondary Button</Button>
```

---

##Que15:- How do you optimize CSS for performance?

##Ans:- 
CSS performance optimization improves page load times and user experience. Here are key optimization techniques:

**1. Minification:**
```css
/* Before */
.button {
    background-color: #007bff;
    color: white;
    padding: 10px 20px;
    border-radius: 4px;
}

/* After (minified) */
.button{background-color:#007bff;color:white;padding:10px 20px;border-radius:4px}
```

**2. Critical CSS:**
```html
<!-- Inline critical CSS in <head> -->
<style>
    .header { display: flex; }
    .nav { display: none; }
    .hero { background: blue; }
</style>

<!-- Load non-critical CSS asynchronously -->
<link rel="preload" href="styles.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
```

**3. CSS Optimization Techniques:**
```css
/* Use efficient selectors */
.button { } /* Good */
div > ul > li > a { } /* Avoid - too specific */

/* Use shorthand properties */
.element {
    margin: 10px 20px 10px 20px; /* Bad */
    margin: 10px 20px; /* Good */
}

/* Avoid expensive properties */
.element {
    /* Expensive - causes reflow */
    width: 100px;
    height: 100px;
    
    /* Better - uses compositor */
    transform: scale(1.1);
    opacity: 0.8;
}

/* Use CSS containment */
.card {
    contain: layout style paint;
}
```

---

##Que16:- What is critical CSS and how to implement it?

##Ans:- 
Critical CSS is the CSS needed to render the above-the-fold content (visible without scrolling). It's inlined in the HTML to prevent render-blocking.

**Implementation Steps:**

**1. Identify Critical CSS:**
```css
/* Critical CSS - Above the fold */
.header { display: flex; justify-content: space-between; }
.nav { display: flex; }
.hero { background: linear-gradient(45deg, #007bff, #0056b3); }
.hero h1 { font-size: 2.5rem; color: white; }
```

**2. Inline Critical CSS:**
```html
<!DOCTYPE html>
<html>
<head>
    <style>
        /* Critical CSS inlined */
        .header { display: flex; justify-content: space-between; }
        .nav { display: flex; }
        .hero { background: linear-gradient(45deg, #007bff, #0056b3); }
        .hero h1 { font-size: 2.5rem; color: white; }
    </style>
    
    <!-- Load full CSS asynchronously -->
    <link rel="preload" href="styles.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
    <noscript><link rel="stylesheet" href="styles.css"></noscript>
</head>
<body>
    <!-- Above the fold content -->
    <header class="header">...</header>
    <section class="hero">...</section>
    
    <!-- Below the fold content -->
    <section class="content">...</section>
</body>
</html>
```

**3. Tools for Critical CSS:**
- **Critical** (Node.js tool)
- **Penthouse** (Critical CSS generator)
- **Chrome DevTools** (Coverage tab)

---

##Que17:- Explain CSS containment and its benefits

##Ans:- 
CSS containment is a performance optimization that tells the browser which parts of the page are independent, allowing for better optimization.

**Containment Types:**
- **layout** - Layout changes don't affect outside elements
- **style** - Style changes don't affect outside elements
- **paint** - Element's descendants don't display outside its bounds
- **size** - Element's size is independent of its children

**Benefits:**
1. **Performance** - Browser can optimize rendering
2. **Isolation** - Changes don't affect other elements
3. **Predictability** - Better control over layout

**Example:**
```css
.card {
    contain: layout style paint;
    /* Shorthand for layout, style, and paint containment */
}

.widget {
    contain: size layout;
    /* Size and layout containment */
}

.isolated-component {
    contain: strict;
    /* Shorthand for all containment types */
}

/* Use cases */
.modal {
    contain: layout style paint;
    /* Modal changes don't affect page layout */
}

.sidebar {
    contain: layout;
    /* Sidebar layout changes are isolated */
}

.gallery-item {
    contain: paint;
    /* Gallery items don't overflow their containers */
}
```

---

##Que18:- How do you handle browser compatibility issues?

##Ans:- 
Browser compatibility ensures your CSS works across different browsers and versions. Here are strategies to handle compatibility issues:

**1. Feature Detection:**
```css
/* Use @supports for feature detection */
@supports (display: grid) {
    .container {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
    }
}

@supports not (display: grid) {
    .container {
        display: flex;
        flex-wrap: wrap;
    }
}

/* Fallbacks */
.button {
    background: linear-gradient(45deg, blue, red); /* Modern browsers */
    background: blue; /* Fallback for older browsers */
}
```

**2. Vendor Prefixes:**
```css
.button {
    -webkit-border-radius: 4px; /* Safari/Chrome */
    -moz-border-radius: 4px;    /* Firefox */
    border-radius: 4px;         /* Standard */
    
    -webkit-transform: scale(1.1);
    -ms-transform: scale(1.1);
    transform: scale(1.1);
}
```

**3. Polyfills and Tools:**
```css
/* Autoprefixer automatically adds vendor prefixes */
.flex-container {
    display: flex; /* Autoprefixer adds -webkit- and -ms- prefixes */
}

/* PostCSS with plugins */
@custom-media --mobile (max-width: 768px);

@media (--mobile) {
    .container { padding: 10px; }
}
```

---

##Que19:- What are vendor prefixes and when to use them?

##Ans:- 
Vendor prefixes are browser-specific prefixes added to CSS properties during experimental phases. They allow browsers to implement new features before standardization.

**Common Vendor Prefixes:**
- **-webkit-** - WebKit browsers (Chrome, Safari, Edge)
- **-moz-** - Firefox
- **-ms-** - Internet Explorer/Edge
- **-o-** - Opera (legacy)

**When to Use:**
1. **Experimental features** - Before standardization
2. **Browser-specific implementations** - Different behavior needed
3. **Legacy support** - Supporting older browsers

**Example:**
```css
/* Flexbox with vendor prefixes */
.flex-container {
    display: -webkit-box;      /* Old Safari */
    display: -webkit-flex;     /* Safari 6.1+ */
    display: -moz-box;         /* Old Firefox */
    display: -ms-flexbox;      /* IE 10 */
    display: flex;             /* Standard */
}

/* CSS Grid with prefixes */
.grid-container {
    display: -ms-grid;         /* IE 10-11 */
    display: grid;             /* Standard */
    -ms-grid-columns: 1fr 1fr; /* IE 10-11 */
    grid-template-columns: 1fr 1fr; /* Standard */
}

/* Transforms with prefixes */
.element {
    -webkit-transform: rotate(45deg);
    -moz-transform: rotate(45deg);
    -ms-transform: rotate(45deg);
    transform: rotate(45deg);
}
```

**Modern Approach:**
```css
/* Use Autoprefixer instead of manual prefixes */
.button {
    display: flex;
    border-radius: 4px;
    transform: scale(1.1);
    /* Autoprefixer adds necessary prefixes automatically */
}
```

---

##Que20:- How do you test CSS across different browsers?

##Ans:- 
Testing CSS across browsers ensures consistent appearance and functionality. Here are effective testing strategies:

**1. Browser Testing Tools:**
```html
<!-- Browser-specific CSS -->
<!--[if IE]>
    <link rel="stylesheet" href="ie-styles.css">
<![endif]-->

<!--[if lt IE 9]>
    <script src="html5shiv.js"></script>
<![endif]-->
```

**2. Cross-Browser Testing:**
```css
/* Progressive enhancement */
.button {
    background: blue; /* Fallback */
    background: linear-gradient(45deg, blue, red); /* Modern browsers */
}

/* Feature queries */
@supports (display: grid) {
    .layout { display: grid; }
}

@supports not (display: grid) {
    .layout { display: flex; }
}
```

**3. Testing Checklist:**
- **Desktop browsers** - Chrome, Firefox, Safari, Edge
- **Mobile browsers** - iOS Safari, Chrome Mobile
- **Different screen sizes** - Mobile, tablet, desktop
- **Accessibility** - Screen readers, keyboard navigation
- **Performance** - Page load times, rendering speed

**4. Testing Tools:**
- **BrowserStack** - Cross-browser testing
- **Chrome DevTools** - Device simulation
- **Lighthouse** - Performance and accessibility
- **Can I Use** - Feature support database

**Example Testing Setup:**
```css
/* Test different viewport units */
.responsive-text {
    font-size: 16px; /* Fallback */
    font-size: 4vw;  /* Modern browsers */
}

/* Test CSS Grid fallback */
.grid {
    display: flex; /* Fallback */
    flex-wrap: wrap;
}

@supports (display: grid) {
    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    }
}
```
