# Wild Bloom

Wild Bloom is a scroll-driven 3D-style nature website built with plain HTML, CSS, and JavaScript. It combines layered landscape elements, parallax depth, and animated bees to create an immersive one-page experience.

## Preview

The page is designed as a cinematic nature scene with:

- A full-screen hero section
- Layered mountains, trees, stones, river, grass, and flowers
- Scroll-based 3D parallax motion
- Bees flying across the screen as the user scrolls
- Soft lighting, gradients, and glass-style content cards

## Features

- Pure front-end setup with no framework required
- Scroll-reactive scene movement using depth layers
- Canvas-based bee animation overlay
- Responsive layout for desktop and mobile screens
- Clean visual styling with custom typography and atmospheric gradients
- Reduced-motion support for users who prefer less animation

## Project Structure

```text
3dWebsite/
|-- index.html
|-- style.css
|-- script.js
`-- README.md
```

## Files

### `index.html`

Defines the structure of the page, including:

- Hero section
- Nature scene layers
- Content panels
- Bee animation canvas

### `style.css`

Handles the full visual design, including:

- Color system and gradients
- 3D-style scene element shapes
- Layout and responsive behavior
- Glassmorphism cards and ambient effects

### `script.js`

Controls the motion behavior, including:

- Scroll progress tracking
- Parallax transforms for layered elements
- Animated tilt effects on cards
- Canvas rendering for the bee swarm

## How to Run

This project does not require a build step.

1. Open the project folder.
2. Launch `index.html` in any modern browser.

For the best experience, use the latest version of Chrome, Edge, or Firefox.

## Customization

You can easily adapt the experience by editing:

- `style.css` to change colors, shapes, spacing, and overall mood
- `script.js` to adjust bee speed, scroll intensity, or animation behavior
- `index.html` to add more sections or swap scene elements

## Ideas for Improvement

- Add real 3D models with Three.js
- Introduce sound effects or ambient forest audio
- Add a loading transition or intro animation
- Replace CSS scene elements with SVG or WebGL objects
- Add more interactive wildlife elements on hover or scroll

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Canvas API

## License

This project is open for personal use, learning, and customization.
