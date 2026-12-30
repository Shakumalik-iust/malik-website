# Dr. S. A. Malik — Academic Website

Static website for Dr. S. A. Malik, Assistant Professor, Electronics &
Communication Engineering, Islamic University of Science and Technology
(IUST), Awantipora, Kashmir.

**Live site:** published by GitHub Pages from the `main` branch (see
_Deploying_ below).

## What is included

| Path | Contents |
| --- | --- |
| `index.html` | Profile, courses, research, projects, publications |
| `style.css`, `app.js` | Styling, navigation, charts, interactive labs |
| `portrait-dec2026.webp` | Profile photo |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Site icons |
| `model-lab/` | Model Lab app: Python engine, Equation Forge package, pinned Pyodide runtime and license notices |
| `scripts/make_icons.py` | Regenerates the PNG icons (requires Python + Pillow) |

The site is buildless HTML/CSS/JS — no build step, no dependencies to
install. Navigation uses hash routes (e.g. `#course/network-theory`), so
every URL works directly under `https://<user>.github.io/<repo>/`.

## Updating content

Most text lives in a single JSON block inside `index.html` (the
`<script id="model" type="application/json">` element): courses, units,
topics, lectures, research areas, projects and publications. Edit it,
commit to `main`, and GitHub Pages republishes within a minute or two.

To preview locally before committing (Python 3 required):

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. A web server is required — opening
`index.html` directly as a file is not enough for the Model Lab worker.

## Deploying (GitHub Pages)

1. Repository **Settings → Pages**
2. Source: **Deploy from a branch**
3. Branch: **main**, folder **/ (root)** → Save

The `.nojekyll` file at the repository root tells GitHub Pages to serve
the files exactly as they are.

## Third-party components

- **Pyodide 0.27.7** (Python in WebAssembly) — pinned copies and
  licenses in `model-lab/runtime/`, source URLs and SHA-256 hashes in
  `model-lab/runtime/manifest.json`
- **Equation Forge 0.5.0** — `model-lab/equation_forge_fpga-0.5.0-py3-none-any.whl`
- Lesson "Run Python" buttons load numpy/scipy/matplotlib from
  cdn.jsdelivr.net at runtime
- Fonts (DM Sans, Lora) are embedded in `style.css` under the SIL Open
  Font License

## Contact

s.a.malik@iust.ac.in
