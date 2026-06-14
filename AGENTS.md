# AGENTS.md

Progress log for Claude Code teaching sessions.

---

## Lesson 1 — HTML (2026-06-13)

**Concepts covered:**
- What HTML is (structure, not logic)
- Tags: opening, closing, self-closing (`<br />`)
- Attributes: `href`, `lang`, `class`, `target`, `charset`
- Document structure: `<!DOCTYPE>`, `<html>`, `<head>`, `<body>`
- Semantic tags: `<main>`, `<section>`, `<nav>`
- Content tags: `<h1>`, `<p>`, `<ul>`, `<li>`, `<a>`, `<div>`, `<span>`
- Comments: `<!-- -->`
- What `class` is and why it exists (handle for CSS/JS)

**Assessed understanding:** Strong. Correctly explained head vs body, and the purpose of class.

---

## Lesson 2 — CSS (2026-06-13)

**Concepts covered:**
- CSS syntax: selector, property, value
- Targeting by tag (`h1`) vs class (`.hero`)
- The `*` reset and why it matters
- `box-sizing: border-box`
- Color with hex codes (`#0a0a0a`, `#ffffff`)
- Units: `px`, `vh`
- `display: flex` and Flexbox properties: `flex-direction`, `align-items`, `justify-content`, `gap`
- `font-size`, `font-weight`, `line-height`, `letter-spacing`
- `list-style: none`
- `text-decoration`, `text-underline-offset`
- `border`, `border-radius`, `padding`
- `:hover` pseudo-class
- `transition` for smooth animations
- Google Fonts via `<link>` in `<head>`, `rel="preconnect"`
- Difference between `margin` (outside border) and `padding` (inside border) — self-researched

**Assessed understanding:** Strong. Answered all questions correctly including the self-research one.

---

## Lesson 3 — JavaScript Basics + Age Counter (2026-06-13)

**Concepts covered:**
- `const` vs `let`
- Functions, calling functions
- `new Date()` and date math
- `document.getElementById()`
- `.textContent` to update DOM content
- `setInterval()` for repeating code
- `.toFixed()` for number formatting
- `<script src="...">` placement at bottom of body

## Lesson 4 — DOM Manipulation + Cursor Effect (2026-06-13)

**Concepts covered:**
- `document.createElement()`, `classList.add()`, `appendChild()`
- Arrays and `.push()`
- `for` loops to generate elements programmatically
- `document.addEventListener('mousemove', ...)`
- Event object: `event.clientX`, `event.clientY`
- `getBoundingClientRect()` to get element position
- `Math.atan2(dy, dx)` for angle calculation
- Radians to degrees conversion
- Template literals: `` `rotate(${angle}deg)` ``
- `element.style.transform` for live CSS updates
- CSS Grid: `display: grid`, `grid-template-columns: repeat()`
- `transform-origin: center`

---

## Up next
- Dark/light mode toggle (CSS variables + JS class toggling)
- Fill in real GitHub/LinkedIn URLs
- Deploy to Vercel
