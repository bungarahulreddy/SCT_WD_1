# Chrono Landing - SkillCraft Technology Web Internship Task 1

An interactive, responsive, glassmorphic SaaS landing page engineered to showcase premium frontend design capabilities, modular architecture, and advanced visual patterns.

## 🌟 Project Overview
This project was built for **SkillCraft Technology Web Development Internship: Task 1**. The goal was to construct a highly polished landing page featuring a scroll-reactive navigation bar, theme adaptation, and animated interactive elements.

Instead of a basic homework assignment, **Chrono Landing** is styled like a high-end commercial SaaS application using modern design paradigms.

## 🛠️ Technology Stack
- **HTML5:** Semantic architecture, accessible forms, and structured metadata.
- **CSS3:** Flexbox, Grid layouts, Glassmorphic frosted-panel variables, glowing shadows, responsive media queries, and elastic smooth transitions.
- **Vanilla JavaScript (ES6+):** Scroll state managers, theme caching in `localStorage`, automated typing subtitle carousels, custom horizontal sliders, stats interpolation engine, scroll observers, and deep validation checking.
- **Lucide Icons & Font Awesome (v6):** Sleek vector iconography.
- **Inline SVG Graphics:** Custom responsive illustrations embedded directly in the markup to eliminate loading flicker and guarantee 100% vector scaling on Retina/4K screens.

---

## 🚀 Interactive Features Built

1. **Scroll-Progress Tracker:** A fine linear progress bar at the very top of the screen indicating active reading depth.
2. **Dynamic Sticky Glassmorphism Header:** 
   - Starts fully transparent with clean tracking.
   - Converts smoothly into a frosted blurred backdrop (`blur(18px)`) with fine boundary borders on down-scroll.
   - Highlights the active section dynamically using high-performance `IntersectionObserver` configurations.
3. **Smooth Local Anchoring:** Custom JavaScript anchoring recalculates the nav offset, scrolling users perfectly to targets with precise deceleration curves.
4. **Typing Headline Carousel:** A state-machine typewriter effect cycling through operational benefits with realistic pauses, variable typing speeds, and deletion modes.
5. **Interactive Statistics Counter:** Animates counter nodes up to targets (`12+`, `450+`, `99%`) using a custom cubic ease-out mathematical interpolation.
6. **Fully Validated Contact Form:** Intercepts submission, checks field lengths, checks email syntactic matches, paints glowing red invalid states, displays detailed correction labels, and reveals a success splash panel without reloading.
7. **Sliding Carousel Reviews:** A fully responsive review track supporting infinite manual button control, reactive pagination dots, and hover-paused auto-scroll triggers.
8. **Parallax Blob Tracker:** Measures mouse move actions and translates three absolute blur spheres to create depth.
9. **Dual-Theme Toggle:** Instantly flips standard body variables from a dark cosmic background (`#050816`) to a crisp clean slate mode (`#F8FAFC`), remembering choices in local browser memory.

---

## 📁 Workspace Directory Layout

```text
Task1/
├── index.html       # Primary semantic HTML layout & SVG structures
├── style.css        # Glassmorphic, glowing, and media query layouts
├── script.js        # Responsive sliders, validation, and observers
└── README.md        # Documentation and verification instructions
```

---

## 💻 Running the Landing Page Locally

1. Clone or download this project's files onto your system.
2. Ensure the folder structure remains intact (with `style.css` and `script.js` in the same directory as `index.html`).
3. Double-click `index.html` to open it in any modern browser (Chrome, Safari, Firefox, Edge).
4. No servers, node installations, or heavy setups required! Everything compiles natively on standard client runtimes.

---
*Created with care by the SkillCraft Web Development Intern.*
