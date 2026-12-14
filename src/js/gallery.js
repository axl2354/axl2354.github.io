/**
 * Gallery / Selected Works
 * -------------------------------------------------
 * HOW TO EDIT:
 * 1. Find the PROJECTS array below.
 * 2. Replace placeholder titles/descriptions/details with your real project info.
 * 3. Add your images to /public/images/<category>/ and set the `src` field.
 *    Example: src: './images/modeling/my-render.jpg'
 * 4. To add more images to a project, add more objects to the `images` array.
 * 5. To add music/audio, add objects to the `audio` array:
 *    audio: [{ title: 'Track 01', src: './audio/my-track.mp3', note: 'optional' }]
 *    (Put audio files in /public/audio/)
 * 6. To add a new project, copy an existing project object and edit it.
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
    cover: { label: '3D MODEL', aspect: 'landscape', src: './images/modeling/Owl.mp4', alt: '3D modeling project of Chef Owl' },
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
    cover: { label: '3D MODEL', aspect: 'small', src: './images/modeling/LowPolyMeursault.png', alt: '3D modeling project of Low Poly Meursault' },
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
    cover: { label: '3D MODEL', aspect: 'landscape', src: './images/modeling/0012-0060.mkv', alt: '3D modeling project of Low Poly Meursault' },
    images: [],
  },
  {
    id: 'model-05',
    category: 'modeling',
    title: 'Cabin',
    description:
      'A simple 3D model of a cabin, created for a project.',
    software: 'Blender, Asesprite.',
    type: 'Prop',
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
    title: 'Miyabi',
    description:'Fanart of Miyabi from the Zenless Zone Zero',
    software: 'Magma',
    type: 'Key art / Illustration',
    year: '2026',
    info: ' i did this to study a bit of foreshortening and anatomy. i also wanted to practice my digital painting skills. probably my best piece.',
    cover: {
      label: 'CHARACTER ART',
      aspect: 'wide',
      src: './images/character-art/Big Yabi.png',
      alt: 'Character art of Miyabi from Zenless Zone Zero',
    },
    images: [],
  },
  {
    id: 'char-02',
    category: 'character',
    title: 'Kakikan',
    description:
      'Characters and animations from the game Kakikan, created as part of a game jam',
    software: 'Medibang',
    type: 'Character Art / Game Art',
    year: '2026',
    info: 'made it for a 3 day game jam, i made the characters and animations for the game. i also did the music. was very fun to make because i had a lot of freedom.',
    cover: {
      label: 'CHARACTER ART',
      aspect: 'square',
      src: './images/character-art/Kakikan/Fish_Walk2.png',
      alt: 'Kakikan character art',
    },
    images: [
      { label: 'SWIM ANIMATION', aspect: 'square', src: './images/character-art/Kakikan/fish_swim.gif', alt: 'Kakikan swim animation' },
      { label: 'WALK ANIMATION', aspect: 'square', src: './images/character-art/Kakikan/fish_walk.gif', alt: 'Kakikan walk animation' },
      { label: 'CHARACTER ART', aspect: 'square', src: './images/character-art/Kakikan/Jelly1.png', alt: 'Kakikan jelly character' },
      { label: 'CHARACTER ART', aspect: 'square', src: './images/character-art/Kakikan/Puff.png', alt: 'Kakikan puff character' },
      { label: 'CHARACTER ART', aspect: 'square', src: './images/character-art/Kakikan/Swordfish.png', alt: 'Kakikan swordfish character' },
    ],
  },
  {
    id: 'char-03',
    category: 'character',
    title: 'Rocco and the haunted forest',
    description:
      'character designs for a game called Rocco and the haunted forest, created as part of a college assignment.',
    software: 'medibang',
    type: 'Character Design',
    year: '2026',
    info: 'This project involved creating character designs for a game concept. I designed the main character, Rocco, and several all enemies, as well as the haunted forest environment. The goal was to guide the team on the visual style and animation of each character.',
    cover: {
      label: 'CHARACTER SHEET',
      aspect: 'square',
      src: './images/character-art/Rocco/Rocco stuff.png',
      alt: 'Rocco and the haunted forest character sheet',
    },
    images: [
      { label: 'CHARACTER ART', aspect: 'landscape', src: './images/character-art/Rocco/Screenshot 2026-12-14 044033.png', alt: 'Rocco and the haunted forest artwork 01' },
      { label: 'CHARACTER ART', aspect: 'portrait', src: './images/character-art/Rocco/Screenshot 2026-12-14 044047.png', alt: 'Rocco and the haunted forest artwork 02' },
      { label: 'CHARACTER ART', aspect: 'square', src: './images/character-art/Rocco/Screenshot 2026-12-14 044053.png', alt: 'Rocco and the haunted forest artwork 03' },
      { label: 'CHARACTER ART', aspect: 'portrait', src: './images/character-art/Rocco/Screenshot 2026-12-14 044056.png', alt: 'Rocco and the haunted forest artwork 04' },
      { label: 'CHARACTER ART', aspect: 'landscape', src: './images/character-art/Rocco/Screenshot 2026-12-14 044106.png', alt: 'Rocco and the haunted forest artwork 05' },
      { label: 'CHARACTER ART', aspect: 'portrait', src: './images/character-art/Rocco/Screenshot 2026-12-14 044112.png', alt: 'Rocco and the haunted forest artwork 06' },
      { label: 'CHARACTER ART', aspect: 'landscape', src: './images/character-art/Rocco/Screenshot 2026-12-14 044117.png', alt: 'Rocco and the haunted forest artwork 07' },
      { label: 'CHARACTER ART', aspect: 'landscape', src: './images/character-art/Rocco/Screenshot 2026-12-14 044122.png', alt: 'Rocco and the haunted forest artwork 08' },
    ],
  },
  {
    id: 'char-04',
    category: 'character',
    title: 'Capote',
    description: 'Sprites and tilemap for a college assignment.',
    software: 'aseprite.',
    type: 'Character Art / Game Art',
    year: '2026',
    info: 'i had to put everything in unity and play it there.',
    cover: {
      label: 'CHARACTER ART',
      aspect: 'small',
      src: './images/character-art/Capote/Capote anim full.gif',
      alt: 'Capote character art',
    },
    images: [
      { label: 'ANIMATION', aspect: 'square', src: './images/character-art/Capote/Capote BG.png', alt: 'Capote animation' },
      { label: 'TILEMAP', aspect: 'square', src: './images/character-art/Capote/Capote tilemap.png', alt: 'Capote tilemap' },
    ],
  },
  {
    id: 'char-05',
    category: 'character',
    title: 'Menial Tasks',
    description: 'A "splash art" style illustration of an original character doing menial tasks, created as a personal project.',
    software: 'magma',
    type: 'Character Art / Illustration',
    year: '2026',
    info: 'i made this to try rendering whole art pieces, so more focus on the framing and composition of the piece. i tried to do a relaxed pose and a skewed prespective to make it more dynamic. very proud of how this one turned out.',
    cover: {
      label: 'CHARACTER ART',
      aspect: 'landscape',
      src: './images/character-art/Menial Tasks.png',
      alt: 'Menial Tasks artwork',
    },
    images: [
      { label: 'CHARACTER ART', aspect: 'Wide', src: './images/character-art/OC 1.png', alt: 'the sketch' },
    ],
  },

  // =========================
  // OTHER ARTWORK
  // =========================
  {
    id: 'other-01',
    category: 'other',
    title: 'Textures',
    description: 'Bunch of textures for 3d models.',
    software: '[aseprite, blender, medibang]',
    type: 'Texture Art',
    year: '2026',
    info: '',
    cover: {
      label: 'TEXTURE',
      aspect: 'square',
      src: './images/other-artwork/Textures/Isabelle.png',
      alt: 'Isabelle texture',
    },
    images: [
      { label: 'TEXTURE', aspect: 'square', src: './images/other-artwork/Textures/Chicken Texture.png', alt: 'Chicken texture' },
      { label: 'TEXTURE', aspect: 'square', src: './images/other-artwork/Textures/House.png', alt: 'House texture' },
      { label: 'TEXTURE', aspect: 'square', src: './images/other-artwork/Textures/Owl0.png', alt: 'Owl texture' },
      { label: 'TEXTURE', aspect: 'wide', src: './images/other-artwork/Textures/shirttexturecolor4.png', alt: 'Shirt texture' },
      { label: 'TEXTURE', aspect: 'square', src: './images/other-artwork/Textures/Texture.png', alt: 'Texture' },
      { label: 'TEXTURE', aspect: 'square', src: './images/other-artwork/Textures/Wall.png', alt: 'Wall texture' },
    ],
  },
  {
    id: 'other-02',
    category: 'other',
    title: 'Music',
    description: 'Music made for a bunch of games and personal projects.',
    software: 'FL Studio.',
    type: 'Music / Audio',
    year: '2026',
    info: 'just a buncha music, i started a doing music a year ago so its kinda doodoo butt.',
    cover: {
      label: 'My Music',
      aspect: 'square',
      src: './images/other-artwork/Talk Sprite.png',
      alt: 'Music project placeholder',
    },
    images: [],
    audio: [
      { title: 'Hospital', src: './audio/Menu.mp3', note: 'From Crazy Doctor Mayhem' },
      { title: 'Rave at the heart op', src: './audio/Run.mp3', note: 'From Crazy Doctor Mayhem' },
      { title: 'Beach for legs', src: './audio/Water.mp3', note: 'From Kakikan' },
      { title: 'i gotta go quick my mom is coming', src: './audio/Gameplay.mp3', note: 'From Bersihin Rumah' },
      { title: 'Farms and cannons', src: './audio/Farm.mp3', note: 'From Cannonimals' },
      { title: 'Regret in 30 seconds', src: './audio/Regret in 30 seconds.mp3', note: 'From Memoria Loop' },
      { title: 'Main Menu 2', src: './audio/Main Menu 2.mp3', note: 'From Nasi Kotak Jumat Berkah' },
      { title: 'Fight', src: './audio/TopDownFigther.ogg', note: 'From EGO' },
    ],
  },
  {
    id: 'other-03',
    category: 'other',
    title: 'Main Menu For Slimy Slimber',
    description: 'The main menu for a game called Slimy Slimber, created as part of a college assignment.',
    software: 'Aseprite.',
    type: 'Game Art / UI',
    year: '2026',
    info: 'Has parallax in the engine, so I had to separate the layers.',
    cover: {
      label: 'UI ART',
      aspect: 'landscape',
      src: './images/other-artwork/Main Menu.png',
      alt: 'Main menu for Slimy Slimber',
    },
    images: [],
  },
  {
    id: 'other-04',
    category: 'other',
    title: 'Rocco backstory',
    description:
      'a comic sketch for the backstory of Rocco, created as part of a college assignment.',
    software: 'magma',
    type: 'comic sketch',
    year: '2026',
    info: 'made this comic for the backstory of Rocco, the main character of my college assignment. i made it to give more context to the character and the story in the game.',
    cover: {
      label: 'Rocco backstory comic',
      aspect: 'wide',
      src: './images/other-artwork/Rocco/Rocco.png',
      alt: 'Rocco backstory comic page 1',
    },
    images: [
      { label: 'COMIC PAGE', aspect: 'landscape', src: './images/other-artwork/Rocco/Rocco2.png', alt: 'Rocco backstory comic page 2' },
      { label: 'COMIC PAGE', aspect: 'landscape', src: './images/other-artwork/Rocco/Rocco3.png', alt: 'Rocco backstory comic page 3' },
      { label: 'COMIC PAGE', aspect: 'landscape', src: './images/other-artwork/Rocco/Rocco4.png', alt: 'Rocco backstory comic page 4' },
      { label: 'COMIC PAGE', aspect: 'landscape', src: './images/other-artwork/Rocco/Rocco5.png', alt: 'Rocco backstory comic page 5' },
    ],
  },
  {
    id: 'other-05',
    category: 'other',
    title: 'Memoria Loop Cutscenes ',
    description:
      'CONTENT WARNING: BULLYING, SUICIDE. Cutscenes for a game called Memoria Loop, created as part of a game jam.',
    software: 'medibang',
    type: 'Cutscenes / Game Art',
    year: '2026',
    info: 'made these cutscenes for a 3 day game jam, i made the characters and backgrounds. Its a very emotional and dark game. i also did the music.',
    cover: {
      label: 'CUTSCENE',
      aspect: 'wide',
      src: './images/other-artwork/Memoria Loop/Roof.png',
      alt: 'Memoria Loop cutscene - roof',
    },
    images: [
      { label: 'CUTSCENE', aspect: 'wide', src: './images/other-artwork/Memoria Loop/Book.png', alt: 'Memoria Loop cutscene - book' },
      { label: 'CUTSCENE', aspect: 'wide', src: './images/other-artwork/Memoria Loop/Book Camera.png', alt: 'Memoria Loop cutscene - book camera' },
      { label: 'CUTSCENE', aspect: 'wide', src: './images/other-artwork/Memoria Loop/Table.png', alt: 'Memoria Loop cutscene - table' },
      { label: 'CUTSCENE', aspect: 'wide', src: './images/other-artwork/Memoria Loop/Locker.png', alt: 'Memoria Loop cutscene - locker' },
      { label: 'CUTSCENE', aspect: 'wide', src: './images/other-artwork/Memoria Loop/Blackmail.png', alt: 'Memoria Loop cutscene - blackmail' },
      { label: 'CUTSCENE', aspect: 'wide', src: './images/other-artwork/Memoria Loop/Pet.png', alt: 'Memoria Loop cutscene - pet' },
      { label: 'CUTSCENE', aspect: 'wide', src: './images/other-artwork/Memoria Loop/Roof 2.png', alt: 'Memoria Loop cutscene - roof 2' },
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
    small: 'placeholder--project-small',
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
  ${project.video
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


    // Build audio tracks (optional)
    const audioEl = document.getElementById('modal-audio');
    if (audioEl) {
      const tracks = Array.isArray(project.audio) ? project.audio : [];
      if (tracks.length) {
        audioEl.hidden = false;
        audioEl.innerHTML = tracks
          .map((track, index) => {
            const hasAudio = typeof track.src === 'string' && track.src.trim().length > 0;
            return `
              <div class="audio-track">
                <div class="audio-track__head">
                  <p class="audio-track__title">${escapeHTML(track.title || `Track ${String(index + 1).padStart(2, '0')}`)}</p>
                  ${track.note ? `<p class="audio-track__note">${escapeHTML(track.note)}</p>` : ''}
                </div>
                ${hasAudio
                  ? `<audio class="audio-track__player" controls preload="metadata" src="${escapeAttr(track.src)}"></audio>`
                  : `<p class="audio-track__placeholder">Add your audio file to <code>public/audio/</code> and set <code>src</code> for this track in <code>src/js/gallery.js</code>.</p>`}
              </div>
            `;
          })
          .join('');
      } else {
        audioEl.hidden = true;
        audioEl.innerHTML = '';
      }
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
    // Stop any playing audio when the modal closes
    modal.querySelectorAll('audio').forEach((el) => el.pause());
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
