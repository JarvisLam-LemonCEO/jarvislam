# Jarvis Lam — Portfolio Website

Personal portfolio website for Hei Lam (Jarvis), showcasing selected software engineering projects across web development, AI systems, cloud infrastructure, mobile applications, cybersecurity, and developer tooling.

## Featured Projects

The portfolio currently highlights projects including:

- **HK Bus Live** — Real-time Hong Kong bus ETA web application.
- **MarkItDown — Python 3.14 Edition** — Python 3.14-compatible modification and packaging workflow.
- **PixelVault** — AI-powered media management platform.
- **Lumina** — Distributed LLM split-inference system.
- **SplitMate** — Native iOS expense-splitting application.

## Additional Projects

The More Projects grid initially displays four projects. Use **Show more projects** to expand the full collection, or **Show less projects** to collapse it again.

- **MasterHeiAI** — Personal AI assistant using locally hosted models through LM Studio. [GitHub](https://github.com/JarvisLam-LemonCEO/MasterHeiAI)
- **AeroStay** — Vacation rental booking and management platform. [GitHub](https://github.com/JarvisLam-LemonCEO/AeroStay) · [Demo](https://youtu.be/GTxbyn1LOCo)

Both new projects appear first in the More Projects grid. The existing selected work and other project cards remain available.

## Technology

The portfolio itself is built as a lightweight responsive website using HTML, CSS, and JavaScript, with a custom Apple-inspired visual system, responsive project cards, modal project details, reveal animations, and light/dark appearance support.

## Running Locally

No build step is required for the portfolio. Open `index.html` directly or serve the directory with any static web server.

For example:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Assets

Project screenshots and images are stored alongside the site files and referenced from `script.js`. Project metadata, descriptions, tags, and links are also maintained in `script.js`.

## Portfolio layout update

Face Fighter is displayed as the first project in **Selected Work**, directly before HK Bus Live. Project cards use a flow-based media layout so longer descriptions and tag lines cannot overlap their preview images on narrow or mobile viewports.
