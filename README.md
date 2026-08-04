# Prasanth Ganapavarapu — Interactive Portfolio

A dependency-free, responsive portfolio built with semantic HTML, modern CSS, and modular JavaScript. It is intentionally easy to preview locally while still demonstrating front-end engineering through dynamic rendering, responsive layouts, accessibility, animation, filtering, dialogs, stateful UI, keyboard navigation, and a local portfolio assistant.

## Preview locally

### Fastest
Double-click `index.html`.

Most features work under `file://`. Automatic video-file detection requires a local server.

### Recommended
From this folder:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Add the introduction video

### Automatic local-file method
1. Add your video at `assets/introduction.mp4`.
2. Preview through the Python server or deploy to Vercel.
3. The site detects the file and renders the entire Introduction section automatically.

When the file is absent, the section is hidden and occupies no space.

### Hosted-video method
Open `config.js` and set:

```js
introVideoUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
```

Supported options include YouTube, Vimeo, and direct MP4 URLs. You can also set `introVideoPoster` for direct video files.

## Add GitHub later

GitHub is hidden while `githubUrl` is empty. Once meaningful repositories are public, edit `config.js`:

```js
githubUrl: "https://github.com/gpk432"
```

## Portfolio assistant

The assistant is intentionally local and privacy-friendly. It uses a curated in-browser knowledge base and sends no messages to an external service. To connect a real LLM later, use a server-side endpoint and never place an API key in browser JavaScript.

## Included interactions

- Animated engineering-system hero
- Cursor-responsive depth effect
- Scroll progress and active navigation
- Dynamic project rendering and category filters
- Accessible project-detail dialogs
- Interactive experience tabs
- Skills accordion and animated capability orbit
- Light/dark themes with persistence
- Command palette with `Ctrl/Command + K`
- Local portfolio assistant with intent matching
- Conditional introduction-video section
- Keyboard navigation and reduced-motion support
- Responsive mobile navigation
- SEO and structured profile metadata

## Deploy to Vercel

1. Create a GitHub repository, for example `prasanth-portfolio`.
2. Upload these files to the repository root.
3. Import the repository in Vercel.
4. Framework preset: **Other**.
5. No build command is required.
6. No output directory is required.

Use a clean deployment name such as `prasanth-ganapavarapu`.


## Add real project repositories

Open `config.js` and add the exact public repository URLs:

```js
repositoryUrls: {
  "distributed-commerce": "https://github.com/gpk432/your-repository",
  "aws-commerce": "https://github.com/gpk432/your-repository",
  "cabconnect": "https://github.com/gpk432/your-repository"
}
```

A **View source on GitHub** button then appears only for that project. When a URL is blank, no placeholder, policy message, or planned-repository label is displayed.

## Chatbot matching

The local portfolio guide normalizes punctuation and spacing, recognizes common aliases such as `front-end`, `front end`, and `frontend`, and applies typo-tolerant matching across the supported portfolio vocabulary. For example, questions containing `experiance`, `frntend`, `projets`, or `Kfaka` can still route to the relevant answer. It remains intentionally grounded in the portfolio content rather than pretending to be an unrestricted generative assistant.

## Project filters

Projects can belong to multiple categories. The current filters are Backend, Frontend, Distributed Systems, Cloud, and Full Stack. Update each project's `categories` array in `script.js` when the project scope changes.
