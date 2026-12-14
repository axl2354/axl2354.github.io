# AXL RHENANDA FANANY — Portfolio

A creative editorial portfolio website for **AXL RHENANDA FANANY** (Game Artist / Game Technology Student).

The site is built with **HTML, CSS, JavaScript, Three.js**, and **Vite**. It is designed to be hosted on **GitHub Pages** and uses **placeholders** for all visual assets so you can replace them with your own artwork.

## Features

- Editorial, typography-driven landing page
- About section with editable bio and interest areas
- Interactive 3D model viewer (Three.js) for local `.glb` / `.gltf` files
- Selected Works gallery with categories (3D Modeling, Character Art, Other Artwork)
- Project detail modal (title, description, gallery, software, project info)
- Skills & focus section
- Contact section with editable placeholders
- Responsive layout and accessible controls
- `prefers-reduced-motion` support

## Project Structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── documents/
│   ├── images/
│   │   ├── about/          # Portrait photo
│   │   ├── character-art/  # Character art images
│   │   ├── hero/           # Hero/featured image
│   │   ├── modeling/       # 3D render images
│   │   └── other-artwork/  # Other artwork images
│   └── models/             # .glb / .gltf 3D models
├── src/
│   ├── css/
│   │   ├── style.css
│   │   └── responsive.css
│   └── js/
│       ├── main.js         # Navigation, reveal animations, page interactions
│       ├── gallery.js      # Project data + gallery/modal rendering
│       └── 3d-showcase.js  # Three.js model viewer
└── .github/workflows/
    └── deploy.yml          # GitHub Pages deployment workflow
```

## Run Locally

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`).

### 3. Build for production

```bash
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

## Replace Placeholders

All visuals start as labeled placeholders. Replace them with your own files.

### Hero image

1. Add your image to `public/images/hero/` (for example `hero.jpg`).
2. Open `index.html`.
3. Find the hero placeholder block (`HERO IMAGE / REPLACE WITH ARTWORK`).
4. Replace the placeholder `<div class="placeholder ..."> ... </div>` with an image element, for example:

```html
<div class="placeholder placeholder--hero has-image" aria-label="Featured artwork">
  <img src="./images/hero/hero.jpg" alt="Featured artwork by Axl Rhenanda Fanany" />
</div>
```

### Portrait (About section)

1. Add your portrait to `public/images/about/` (for example `portrait.jpg`).
2. In `index.html`, replace the portrait placeholder the same way:

```html
<div class="placeholder placeholder--portrait has-image" aria-label="Portrait of Axl Rhenanda Fanany">
  <img src="./images/about/portrait.jpg" alt="Portrait of Axl Rhenanda Fanany" />
</div>
```

### Bio and text

Edit the text directly in `index.html`:

- Hero intro: `An artist making things for games.`
- About biography: the `[Write a short biography here...]` block
- Contact links: replace `your-email@example.com`, `your-username.itch.io`, and `your-link-here.com`

## Add Project Images (Selected Works)

Project content is stored in `src/js/gallery.js` inside the `PROJECTS` array.

For each project you can edit:

- `title`
- `description`
- `software`
- `type`
- `year`
- `info`
- `cover` (main image)
- `images` (extra images shown in the project modal)

### Example

1. Put your image in `public/images/modeling/` (for example `prop-render-01.jpg`).
2. Update a project entry in `src/js/gallery.js`:

```js
{
  id: 'model-01',
  category: 'modeling',
  title: 'Sci-Fi Prop',
  description: 'A hard-surface prop study focused on clean topology and readable shapes.',
  software: 'Blender, Substance Painter',
  type: 'Prop / Hard-surface',
  year: '2026',
  info: 'Rendered in Cycles. Game-ready asset workflow.',
  cover: {
    label: '3D MODEL RENDER',
    aspect: 'portrait',
    src: './images/modeling/prop-render-01.jpg',
    alt: 'Sci-fi prop render'
  },
  images: [
    { label: '3D MODEL RENDER', aspect: 'landscape', src: './images/modeling/prop-render-02.jpg', alt: 'Sci-fi prop wireframe view' }
  ]
}
```

Notes:
- Keep `src: ''` to show a placeholder.
- Supported aspect values: `portrait`, `landscape`, `square`, `wide`, `small`.
- Categories are: `modeling`, `character`, `other`.

## Add 3D Models (.glb / .gltf)

The 3D viewer supports local GLB/GLTF files.

### Option A: Load from the UI (quick preview)

1. Run the site.
2. Open the **3D Showcase** section.
3. Click **Load Model** and choose a local `.glb` or `.gltf` file.

### Option B: Set a default model

1. Place your model in `public/models/` (for example `character.glb`).
2. Open `src/js/3d-showcase.js`.
3. Set the `MODEL_PATH`:

```js
const MODEL_PATH = './models/character.glb';
```

4. Reload the site.

Tips:
- `.glb` is recommended (single-file).
- If using `.gltf` with external textures/buffers, keep the referenced files in the same folder and use correct relative paths.

## Deploy to GitHub Pages

This project includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

### Steps

1. Push this repository to GitHub.
2. In your GitHub repository, go to **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to the `main` branch (or run the workflow manually).
5. GitHub will build and deploy the site.

### Base path note

`vite.config.js` uses:

```js
base: './'
```

This makes asset paths work well for GitHub Pages project sites. If you prefer an absolute base, you can set:

```js
base: '/your-repo-name/'
```

## Customization

- **Colors and typography:** `src/css/style.css` (`:root` variables)
- **Layout/responsive rules:** `src/css/responsive.css`
- **Navigation and animations:** `src/js/main.js`
- **Projects/gallery data:** `src/js/gallery.js`
- **3D viewer settings:** `src/js/3d-showcase.js`

## Notes

- All artwork areas are intentionally placeholders until you add your own files.
- Do not commit private or copyrighted assets you do not have permission to publish.
