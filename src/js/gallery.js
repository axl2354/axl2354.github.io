/**
 * Gallery / Selected Works
 * -------------------------------------------------
 * HOW TO EDIT:
 * 1. Find the PROJECTS array below.
 * 2. Replace placeholder titles/descriptions/details with your real project info.
 * 3. Add your images to /public/images/<category>/ and set the `src` field.
 *    Example: src: './images/modeling/my-render.jpg'
 * 4. To add more images to a project, add more objects to the `images` array.
 * 5. To add a new project, copy an existing project object and edit it.
 *
 * NOTE: Keep `src` as an empty string ('') to show a placeholder box.
 */

const PROJECTS = [
  // =========================
  // 3D MODELING
  // =========================
  {
    id: 'model-01',
    category: 'modeling',
    title: 'Chef Owl',
    description:
      'A 3D model of a chef owl character, created as part of a college assignment.',
    software: 'blender, asesprite',
    type: 'character',
    year: '2026',
    info: 'This model was created as part of a college assignment. I used Blender to create the model and rig it, and Asesprite to create the textures. i made the design myself, with animal crossing as an inspiration. I also made a small animation of the character waving.',
    // Put your .glb/.gltf in public/models/ and set modelSrc (e.g. './models/my-model.glb')
    modelSrc: './models/Owl.glb',
    video: './images/modeling/Owl.mkv',
    cover: { label: '3D MODEL', aspect: 'portrait', src: './images/modeling/Owl.mp4', alt: '3D modeling project of Chef Owl' },
    images: [],
  },
  {
    id: 'model-02',
    category: 'modeling',
    title: 'Weather Girl Eleanor Forte',
    description:
      'A high poly 3D model of Eleanor Forte, the singer from the song Weather Girl. This model was created as a personal project.',
    software: 'Blender.',
    type: 'character',
    year: '2026',
    info: 'i made this model as a personal project, i used Blender to make the model it. i based the design from the music video of Weather Girl by Flavor Foley.',
    modelSrc: './models/Weathergirl2.glb',
    cover: { label: '3D MODEL', aspect: 'portrait', src: './images/modeling/WeatherGirl.png', alt: '3D modeling project of Eleanor Forte' },
    images: [],
  },
  {
    id: 'model-03',
    category: 'modeling',
    title: 'Low Poly Meursault (Limbus Company)',
    description:
      'My first try in making 3d characters, I made this low poly model of Meursault from Limbus Company.',
    software: 'Blender, Asesprite.',
    type: 'Character',
    year: '2025',
    info: 'Used crashsune academy for tutorials. i used Asesprite to make the textures and blender to make the model and rig it.',
    modelSrc: './models/LowPolyMeursault3.glb',
    cover: { label: '3D MODEL', aspect: 'portrait', src: './images/modeling/LowPolyMeursault.png', alt: '3D modeling project of Low Poly Meursault' },
    images: [],
  },
{
    id: 'model-04',
    category: 'modeling',
    title: 'Isabelle (Animal Crossing)',
    description:
      'A 3D model of Isabelle from Animal Crossing, created for a college assignment.',
    software: 'Blender, Asesprite.',
    type: 'Character',
    year: '2026',
    info: 'This model was created as part of a college assignment. I used Blender to create the model and rig it, and Asesprite to create the textures.i also made a small animation of the character walking.',
    modelSrc: './models/Isabelle.glb',
    video: './images/modeling/0012-0060.mkv',
    cover: { label: '3D MODEL', aspect: 'portrait', src: './images/modeling/0012-0060.mkv', alt: '3D modeling project of Low Poly Meursault' },
    images: [],
  },
  {
    id: 'model-05',
    category: 'modeling',
    title: 'Cabin',
    description:
      'A simple 3D model of a cabin, created for a project.',
    software: 'Blender, Asesprite.',
    type: 'Character',
    year: '2025',
    info: 'This model was created as part of a project. I used Blender to create the model and Asesprite to create the textures.',
    modelSrc: './models/Cabin.glb',
    cover: { label: '3D MODEL', aspect: 'portrait', src: './images/modeling/Cabin.png', alt: '3D modeling project of a cabin' },
    images: [],
  },
  // =========================
  // CHARACTER ART
  // =========================
  {
    id: 'char-01',
    category: 'character',
    title: 'Character Project 01',
    description:
      '[Add a short description of this character. Who are they, what is the concept, and what was your design focus?]',
    software: '[e.g. Photoshop, Clip Studio Paint, Procreate]',
    type: '[e.g. Character Concept / Character Sheet]',
    year: '[Year]',
    info: '[Add any extra details: iterations, story, style notes, etc.]',
    cover: {
      label: 'CHARACTER ART',
      aspect: 'portrait',
      src: '',
      alt: 'Character art project placeholder 01',
    },
    images: [
      { label: 'CHARACTER SHEET', aspect: 'landscape', src: '', alt: 'Character art project placeholder 01 - sheet' },
      { label: 'CHARACTER DETAIL', aspect: 'square', src: '', alt: 'Character art project placeholder 01 - detail' },
    ],
  },
  {
    id: 'char-02',
    category: 'character',
    title: 'Character Project 02',
    description:
      '[Add a short description of this character artwork or concept.]',
    software: '[e.g. Photoshop, Blender]',
    type: '[e.g. Illustration / Concept Art]',
    year: '[Year]',
    info: '[Add any extra details about this project.]',
    cover: {
      label: 'CHARACTER ART',
      aspect: 'portrait',
      src: '',
      alt: 'Character art project placeholder 02',
    },
    images: [
      { label: 'CHARACTER ART', aspect: 'landscape', src: '', alt: 'Character art project placeholder 02 - view 1' },
    ],
  },
  {
    id: 'char-03',
    category: 'character',
    title: 'Character Project 03',
    description:
      '[Add a short description of this character artwork. Replace this with your own project details.]',
    software: '[e.g. Clip Studio Paint]',
    type: '[e.g. Character Design]',
    year: '[Year]',
    info: '[Add any extra details about this project.]',
    cover: {
      label: 'CHARACTER ART',
      aspect: 'portrait',
      src: '',
      alt: 'Character art project placeholder 03',
    },
    images: [
      { label: 'CHARACTER ART', aspect: 'portrait', src: '', alt: 'Character art project placeholder 03 - view 1' },
    ],
  },

  // =========================
  // OTHER ARTWORK
  // =========================
  {
    id: 'other-01',
    category: 'other',
    title: 'Artwork / Study 01',
    description:
      '[Add a short description of this artwork. It can be a study, experiment, illustration, or anything else.]',
    software: '[e.g. Photoshop / Procreate / Blender]',
    type: '[e.g. Illustration / Study / Experiment]',
    year: '[Year]',
    info: '[Add any extra details about this project.]',
    cover: {
      label: 'ARTWORK PLACEHOLDER',
      aspect: 'landscape',
      src: '',
      alt: 'Other artwork placeholder 01',
    },
    images: [
      { label: 'ARTWORK PLACEHOLDER', aspect: 'landscape', src: '', alt: 'Other artwork placeholder 01 - view 1' },
    ],
  },
  {
    id: 'other-02',
    category: 'other',
    title: 'Artwork / Study 02',
    description:
      '[Add a short description of this artwork or visual study.]',
    software: '[e.g. Photoshop]',
    type: '[e.g. Study]',
    year: '[Year]',
    info: '[Add any extra details about this project.]',
    cover: {
      label: 'ARTWORK PLACEHOLDER',
      aspect: 'portrait',
      src: '',
      alt: 'Other artwork placeholder 02',
    },
    images: [
      { label: 'ARTWORK PLACEHOLDER', aspect: 'portrait', src: '', alt: 'Other artwork placeholder 02 - view 1' },
    ],
  },
  {
    id: 'other-03',
    category: 'other',
    title: 'Artwork / Study 03',
    description:
      '[Add a short description of this artwork. Replace with your own work and details.]',
    software: '[e.g. Any software]',
    type: '[e.g. Personal Work]',
    year: '[Year]',
    info: '[Add any extra details about this project.]',
    cover: {
      label: 'ARTWORK PLACEHOLDER',
      aspect: 'square',
      src: '',
      alt: 'Other artwork placeholder 03',
    },
    images: [
      { label: 'ARTWORK PLACEHOLDER', aspect: 'square', src: '', alt: 'Other artwork placeholder 03 - view 1' },
    ],
  },
];

const CATEGORY_LABELS = {
  modeling: '3D Modeling',
  character: 'Character Art',
  other: 'Other Artwork',
};
function aspectClass(aspect) {
  const map = {
    portrait: 'placeholder--project',
    landscape: 'placeholder--project-landscape',
    square: 'placeholder--project-square',
    wide: 'placeholder--project-wide',
  };
  return map[aspect] || 'placeholder--project';
}

function createPlaceholderHTML({ label, aspect, src, alt, meta }) {
  const classes = ['placeholder', aspectClass(aspect)];
  const hasImage = typeof src === 'string' && src.trim().length > 0;
  if (hasImage) classes.push('has-image');

  const safeLabel = escapeHTML(label || 'PROJECT IMAGE');
  const safeMeta = escapeHTML(meta || '');
  const safeAlt = escapeHTML(alt || label || 'Project image');

  return `
    <div class="${classes.join(' ')}" role="${hasImage ? 'img' : 'img'}" aria-label="${safeAlt}">
      ${hasImage ? `<img src="${escapeAttr(src)}" alt="${safeAlt}" loading="lazy" />` : ''}
      <div class="placeholder__inner">
        <p class="placeholder__label">${safeLabel}</p>
        <p class="placeholder__sub">PLACEHOLDER / REPLACE WITH YOUR IMAGE</p>
        ${safeMeta ? `<p class="placeholder__meta">${safeMeta}</p>` : ''}
      </div>
      <span class="placeholder__corner placeholder__corner--tl" aria-hidden="true"></span>
      <span class="placeholder__corner placeholder__corner--br" aria-hidden="true"></span>
    </div>
  `;
}

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(str) {
  return escapeHTML(str).replace(/`/g, '&#96;');
}

function projectNumber(index) {
  return String(index + 1).padStart(2, '0');
}

function getProjectsByCategory(category) {
  return PROJECTS.filter((p) => p.category === category);
}

function renderGrids() {
  const categories = ['modeling', 'character', 'other'];

  categories.forEach((category) => {
    const grid = document.getElementById(`grid-${category}`);
    const count = document.getElementById(`count-${category}`);
    if (!grid) return;

    const items = getProjectsByCategory(category);
    if (count) count.textContent = String(items.length);

    grid.innerHTML = items
      .map((project, index) => {
        const cover = project.cover || {};
        const meta = [project.type, project.year].filter(Boolean).join(' / ');
        return `
          <button
            type="button"
            class="project-card"
            data-project-id="${escapeAttr(project.id)}"
            aria-label="Open project: ${escapeAttr(project.title)}"
          >
            <div class="project-card__media">
  ${
    project.video
      ? `
        <video
          class="project-card__thumbnail-video"
          src="${escapeAttr(project.video)}"
          autoplay
          muted
          loop
          playsinline
          preload="metadata"
          aria-label="${escapeAttr(project.title)} preview"
        ></video>
      `
      : createPlaceholderHTML({
          label: cover.label || 'PROJECT IMAGE',
          aspect: cover.aspect || 'portrait',
          src: cover.src || '',
          alt: cover.alt || project.title,
          meta: hasRealImage(cover) ? '' : 'Add image path in src/js/gallery.js',
        })
  }

  <div class="project-card__overlay" aria-hidden="true">
    <span class="project-card__open">
      Open Project <span class="project-card__open-arrow">&nearr;</span>
    </span>
  </div>
</div>
            <div class="project-card__body">
              <span class="project-card__index">${projectNumber(index)}</span>
              <div class="project-card__text">
                <h3 class="project-card__title">${escapeHTML(project.title)}</h3>
                <p class="project-card__meta">${escapeHTML(meta || CATEGORY_LABELS[category] || '')}</p>
              </div>
              <span class="project-card__arrow" aria-hidden="true">&nearr;</span>
            </div>
          </button>
        `;
      })
      .join('');
  });
}

function hasRealImage(item) {
  return item && typeof item.src === 'string' && item.src.trim().length > 0;
}
function initTabs() {
  const tabs = Array.from(document.querySelectorAll('.works-tab[data-category]'));
  const panels = Array.from(document.querySelectorAll('.works-panel[data-category]'));
  if (!tabs.length || !panels.length) return;

  const activate = (category, { focusTab = false } = {}) => {
    tabs.forEach((tab) => {
      const isActive = tab.dataset.category === category;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.setAttribute('tabindex', isActive ? '0' : '-1');
      if (isActive && focusTab) tab.focus();
    });

    panels.forEach((panel) => {
      const isActive = panel.dataset.category === category;
      panel.classList.toggle('is-active', isActive);
      panel.toggleAttribute('hidden', !isActive);
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      activate(tab.dataset.category);
    });

    tab.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') nextIndex = 0;
      if (e.key === 'End') nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        e.preventDefault();
        const next = tabs[nextIndex];
        activate(next.dataset.category, { focusTab: true });
      }
    });
  });
}

function initModal() {
  const modal = document.getElementById('project-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close');
  const gallery = document.getElementById('modal-gallery');

  const titleEl = document.getElementById('modal-title');
  const categoryEl = document.getElementById('modal-category');
  const descEl = document.getElementById('modal-description');
  const softwareEl = document.getElementById('modal-software');
  const typeEl = document.getElementById('modal-type');
  const yearEl = document.getElementById('modal-year');
  const infoEl = document.getElementById('modal-info');

  if (!modal || !backdrop || !closeBtn || !gallery) return;

  let lastFocus = null;

  const getFocusable = () => {
    return Array.from(
      modal.querySelectorAll(
        'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null || modal === el);
  };

  const onKeydown = (e) => {
    if (!modal.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }

    // Focus trap
    if (e.key === 'Tab') {
      const focusable = getFocusable();
      if (!focusable.length) {
        e.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey) {
        if (active === first || !modal.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  };

  const openModal = (project) => {
    lastFocus = document.activeElement;

    categoryEl.textContent = CATEGORY_LABELS[project.category] || 'Project';
    titleEl.textContent = project.title || 'Untitled Project';
    descEl.textContent = project.description || '';
    softwareEl.textContent = project.software || '—';
    typeEl.textContent = project.type || '—';
    yearEl.textContent = project.year || '—';
    infoEl.textContent = project.info || '—';

    // Build gallery: cover + detail images
   
// Build gallery
gallery.innerHTML = '';

if (project.modelSrc) {
  // 3D project: create viewer container
  const viewerHost = document.createElement('div');

  viewerHost.className = 'modal__3d-viewer-host';
  viewerHost.id = 'portfolio-3d-host';

  gallery.appendChild(viewerHost);

  // Add optional detail images below the viewer
  if (Array.isArray(project.images)) {
    project.images.forEach((item, index) => {
      const figure = document.createElement('figure');

      figure.className = 'modal__gallery-item';

      figure.innerHTML = `
        ${createPlaceholderHTML({
          label: item.label || 'PROJECT IMAGE',
          aspect: item.aspect || 'landscape',
          src: item.src || '',
          alt: item.alt || `${project.title} image ${index + 1}`,
          meta: hasRealImage(item) ? '' : '',
        })}
        <figcaption class="modal__gallery-caption">
          <span>FIG. ${String(index + 1).padStart(2, '0')}</span>
          <span>${escapeHTML(item.caption || '')}</span>
        </figcaption>
      `;

      gallery.appendChild(figure);
    });
  }
} else {
  // Normal image-based project
  const galleryItems = [];

  if (project.cover) {
    galleryItems.push({
      ...project.cover,
      caption: 'Main view / cover',
    });
  }

  if (Array.isArray(project.images)) {
    project.images.forEach((img, i) => {
      galleryItems.push({
        ...img,
        caption: img.caption || `View ${String(i + 1).padStart(2, '0')}`,
      });
    });
  }

  gallery.innerHTML = galleryItems
    .map((item, index) => {
      const wide = index === 0 && galleryItems.length > 1
        ? ' modal__gallery-item--wide'
        : '';

      return `
        <figure class="modal__gallery-item${wide}">
          ${createPlaceholderHTML({
            label: item.label || 'PROJECT IMAGE',
            aspect: index === 0 && galleryItems.length > 1
              ? 'wide'
              : (item.aspect || 'landscape'),
            src: item.src || '',
            alt: item.alt || `${project.title} image ${index + 1}`,
            meta: hasRealImage(item)
              ? ''
              : 'Replace by setting src in src/js/gallery.js',
          })}
          <figcaption class="modal__gallery-caption">
            <span>FIG. ${String(index + 1).padStart(2, '0')}</span>
            <span>${escapeHTML(item.caption || '')}</span>
          </figcaption>
        </figure>
      `;
    })
    .join('');
}


    modal.classList.add('is-open');
    if (project.modelSrc) {
  const host = gallery.querySelector('#portfolio-3d-host');

  document.dispatchEvent(
    new CustomEvent('portfolio:3d-open', {
      detail: {
        host,
        modelSrc: project.modelSrc,
      },
    })
  );
}
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    // Reset scroll position of the modal panel
    const panel = modal.querySelector('.modal__panel');
    if (panel) panel.scrollTop = 0;

    document.addEventListener('keydown', onKeydown);

    // Focus close button
    window.requestAnimationFrame(() => {
      closeBtn.focus({ preventScroll: true });
    });
  };

  const closeModal = () => {
    document.dispatchEvent(new CustomEvent('portfolio:3d-close'));
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    document.removeEventListener('keydown', onKeydown);

    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus({ preventScroll: true });
    }
  };

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  // Event delegation for project cards
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card[data-project-id]');
    if (!card) return;
    const id = card.getAttribute('data-project-id');
    const project = PROJECTS.find((p) => p.id === id);
    if (project) openModal(project);
  });

  // Also support Enter/Space naturally since cards are buttons.
}

export function initGallery() {
  renderGrids();
  initTabs();
  initModal();
}
