# FRAMEFLOW Studio

FRAMEFLOW Studio is a cinematic creative agency landing page for motion-led brand work, portfolio storytelling, and client inquiry capture. It is built as a lightweight static site with HTML, CSS, and vanilla JavaScript.

## Features

- Full-screen cinematic hero with image treatment, scanlines, and scroll parallax
- Fixed glass-style navigation with responsive mobile menu
- Scroll reveal animations and animated metrics counters
- Selected work, services, process, testimonial, and contact sections
- Custom cursor effect on pointer devices
- Contact form demo interaction with an inline confirmation message
- Reduced-motion support for users who prefer less animation

## Project Structure

```text
.
|-- index.html    # Page markup and content
|-- styles.css    # Responsive layout, visual design, and animations
|-- script.js     # Scroll effects, menu behavior, counters, and form handling
|-- server.js     # Optional local static preview server
`-- assets/       # Reserved for local media assets
```

## Getting Started

You can open the site directly in a browser:

```text
index.html
```

For a local preview server, use Node.js:

```bash
node server.js
```

Then visit:

```text
http://127.0.0.1:4173
```

To use a different port:

```bash
PORT=3000 node server.js
```

On Windows PowerShell:

```powershell
$env:PORT=3000; node server.js
```

## Notes

- The page currently loads fonts from Google Fonts and images from Unsplash, so an internet connection is required for the full visual experience.
- There is no package manager setup and no build pipeline required.
- The contact form is front-end only; it shows a confirmation message but does not send data to a backend.

## Customization

- Update copy and section content in `index.html`.
- Replace remote image URLs in `index.html` or move local media into `assets/`.
- Adjust colors, spacing, typography, and responsive behavior in `styles.css`.
- Extend interactive behavior in `script.js`.
