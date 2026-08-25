
const PROJECTS = [
  {
    tag: "MLOps · Computer Vision",
    title: "CoffeeGuard End-to-End MLOps Platform",
    short: "Photo of a coffee leaf in, disease diagnosis out, a fully deployed, monitored ML system, not just a notebook.",
    desc: "A production-style ML system built to close the gap between 'a model that classifies leaf photos' and 'a system a stranger can rely on.' A PyTorch classifier is served over a FastAPI backend, containerized, deployed via an automated CI/CD pipeline, and monitored for real-world data drift — with a Flutter mobile client on top.",
    bullets: [
      "Trained an EfficientNet-B0 classifier (PyTorch, transfer learning) on a 5-class coffee leaf disease dataset 91.3% validation accuracy.",
      "Built a FastAPI inference service with request logging, containerized with Docker, deployed to Render via GitHub Actions CI/CD (test → build → publish to GHCR → deploy).",
      "Added MLOps practices: experiment tracking (MLflow), data versioning (DVC), automated tests (pytest), and production data-drift monitoring (Evidently AI) with a live Streamlit dashboard.",
      "Built a companion Flutter mobile client that consumes the deployed API for real-time diagnosis and care guidance from a photo."
    ],
    stack: ["PyTorch", "FastAPI", "Docker", "GitHub Actions", "MLflow", "DVC", "Flutter"],
    thumb: "assets/projects/coffethumb.png",
    media: {
      type: "gallery",
      src: [
        "assets/projects/coffeeguard-1-home.jpg",
        "assets/projects/coffeeguard-2-loading.jpg",
        "assets/projects/coffeeguard-3-gallery.jpg",
        "assets/projects/coffeeguard-4-result.jpg"
      ]
    },
    repo: "https://github.com/Misiker101/coffeeguard",
    demo: "https://coffeeguard-rapy.onrender.com"
  },
  {
    tag: "Computer Vision · NLP",
    title: "Amharic Handwritten Text Recognition",
    short: "Hybrid CNN + Vision Transformer system reading handwritten Amharic text lines.",
    desc: "A hybrid architecture combining CNNs for local feature extraction with Vision Transformers for sequence-level global context, trained on a self-curated dataset and shipped as a Flutter app with real-time inference.",
    bullets: [
      "Curated, preprocessed and annotated 29,947 original Amharic handwritten text-line images from 180 distinct writers.",
      "Set a new benchmark for Amharic text-line recognition: 2.58% Character Error Rate, 11.77% Word Error Rate.",
      "Built a Flutter mobile app with Google ML Kit for on-device pre-processing, backed by an async Python Uvicorn API for inference."
    ],
    stack: ["PyTorch", "CNN", "ViT", "OpenCV", "Flutter"],
    thumb: "assets/projects/amharic-ocr-thumb.png",
    media: { type: "video", src: "assets/projects/amharic_ocr.mp4" },
    repo: "https://github.com/Misiker101",
    demo: null
  },
  {
    tag: "NLP · RAG",
    title: "Academic Literature RAG Assistant",
    short: "Chat interface that answers questions over 100+ research papers with clickable citations.",
    desc: "A full-stack retrieval-augmented generation app built to replace manual PDF review during thesis and related-work synthesis, with a hybrid dense + sparse retrieval pipeline.",
    bullets: [
      "Hybrid retrieval: dense search (Chroma + MiniLM) combined with sparse BM25, plus cross-encoder re-ranking over a top-20 pool.",
      "Improved Hit Rate@8 by 14.7% and MRR by 49.4% over a dense-only baseline, evaluated on a 60-question benchmark across 110 papers.",
      "Query routing & decomposition to pick retrieval strategy by intent (lookup, single-paper summary, cross-paper comparison)."
    ],
    stack: ["LangChain", "ChromaDB", "Gemini", "BM25"],
    thumb: "assets/projects/rag-assistant-thumb.png",
    media: { type: "video", src: "assets/projects/rag-assistant-demo.mp4" },
    repo: "https://github.com/Misiker101",
    demo: null
  },
  {
    tag: "Speech",
    title: "Multi-Accent Speech Recognition",
    short: "Fine-tuned Wav2Vec2 for transcribing English across US, UK and AU accents.",
    desc: "Fine-tuned the pre-trained Wav2Vec2-base model to accurately transcribe multi-accent English speech, with augmentation to improve cross-accent generalization.",
    bullets: [
      "Fine-tuned Wav2Vec2-base with PyTorch and Hugging Face Transformers for en-US, en-GB and en-AU speech.",
      "Preprocessed and augmented the PolyAI/minds14 dataset across 1,800+ audio samples for better generalization."
    ],
    stack: ["PyTorch", "Wav2Vec2", "Hugging Face"],
    thumb: "assets/projects/asr-thumb.png",
    media: { type: "image", src: "assets/projects/asr-thumb.png" },
    repo: "https://github.com/Misiker101",
    demo: null
  },
  {
    tag: "NLP · Sequence Models",
    title: "English → French Neural Machine Translation",
    short: "Seq2Seq LSTM encoder-decoder translating English sentences into French.",
    desc: "An end-to-end sequence-to-sequence translation model built with an LSTM-based encoder-decoder architecture and custom preprocessing.",
    bullets: [
      "Built an end-to-end Seq2Seq English→French model with an LSTM encoder-decoder.",
      "Custom text preprocessing and dynamic padding with embedding layers to map variable-length sentences to contextualized latent vectors."
    ],
    stack: ["TensorFlow", "LSTM", "Seq2Seq"],
    thumb: "assets/projects/nmt-thumb.png",
    media: { type: "image", src: "assets/projects/nmt-thumb.png" },
    repo: "https://github.com/Misiker101",
    demo: null
  },
  {
    tag: "Computer Vision · Tabular",
    title: "Multimodal House Price Estimation",
    short: "Predicts property value from structured data and house photos together.",
    desc: "A deep learning model that simultaneously processes structured numerical data (via an MLP) and raw house images (via a CNN) to predict property values.",
    bullets: [
      "Combined an MLP branch for structured/tabular features with a CNN branch for house images in one model.",
      "Built and evaluated end-to-end in TensorFlow and Scikit-Learn."
    ],
    stack: ["TensorFlow", "Scikit-Learn", "CNN", "MLP"],
    thumb: "assets/projects/house-price-thumb.jpeg",
    media: { type: "image", src: "assets/projects/house-price-full.jpg" },
    repo: "https://github.com/Misiker101",
    demo: null
  }
];

/* =========================================================
   RENDER PROJECT CARDS
========================================================= */
const grid = document.getElementById('projectGrid');

function mediaBadgeLabel(p){
  if (p.media.type === 'video') return '▶ watch demo';
  if (p.media.type === 'gallery') return `view screenshots`;
  return 'view screenshots';
}

PROJECTS.forEach((p, i) => {
  const card = document.createElement('button');
  card.className = 'project-card';
  card.setAttribute('type', 'button');
  card.innerHTML = `
    <div class="project-card__media">
      <img src="${p.thumb}" alt="${p.title} preview" loading="lazy"
           onerror="this.classList.add('img-missing')" />
      <span class="img-missing__label">Add thumbnail<br><small>${p.thumb}</small></span>
      <span class="project-card__play">${mediaBadgeLabel(p)}</span>
    </div>
    <div class="project-card__body">
      <span class="project-card__tag mono">${p.tag}</span>
      <h3>${p.title}</h3>
      <p>${p.short}</p>
      <div class="project-card__stack">
        ${p.stack.map(s => `<span>${s}</span>`).join('')}
      </div>
    </div>
  `;
  card.addEventListener('click', () => openModal(i));
  grid.appendChild(card);
});
let currentGallery = null;   // array of image paths, or null if current project isn't a gallery
let currentGalleryTitle = '';
let currentGalleryIndex = 0;

function renderGalleryImage(){
  const src = currentGallery[currentGalleryIndex];
  const isFirst = currentGalleryIndex === 0;
  const isLast = currentGalleryIndex === currentGallery.length - 1;

  modalMedia.innerHTML = `
    <img src="${src}" alt="${currentGalleryTitle} screenshot ${currentGalleryIndex + 1}"
      onerror="this.classList.add('img-missing')" />
    <button type="button" class="gallery-arrow gallery-arrow--prev" aria-label="Previous screenshot" ${isFirst ? 'disabled' : ''}>&#8249;</button>
    <button type="button" class="gallery-arrow gallery-arrow--next" aria-label="Next screenshot" ${isLast ? 'disabled' : ''}>&#8250;</button>
    <div class="gallery-dots">
      ${currentGallery.map((_, i) => `<span class="gallery-dot${i === currentGalleryIndex ? ' is-active' : ''}"></span>`).join('')}
    </div>
    <span class="gallery-count mono">${currentGalleryIndex + 1} / ${currentGallery.length}</span>
  `;

  modalMedia.querySelector('.gallery-arrow--prev').addEventListener('click', showPrevImage);
  modalMedia.querySelector('.gallery-arrow--next').addEventListener('click', showNextImage);
}

function showPrevImage(){
  if (!currentGallery || currentGalleryIndex === 0) return;
  currentGalleryIndex -= 1;
  renderGalleryImage();
}

function showNextImage(){
  if (!currentGallery || currentGalleryIndex === currentGallery.length - 1) return;
  currentGalleryIndex += 1;
  renderGalleryImage();
}

/* =========================================================
   MODAL
========================================================= */
const modal = document.getElementById('modal');
const modalMedia = document.getElementById('modalMedia');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalBullets = document.getElementById('modalBullets');
const modalLinks = document.getElementById('modalLinks');

function openModal(i){
  const p = PROJECTS[i];
  modalTag.textContent = p.tag;
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.desc;
  modalBullets.innerHTML = p.bullets.map(b => `<li>${b}</li>`).join('');

  if (p.media.type === 'video') {
    currentGallery = null;
    modalMedia.className = 'modal__media';
    modalMedia.innerHTML = `<video src="${p.media.src}" controls playsinline poster="${p.thumb}"
        onerror="this.closest('.modal__media').innerHTML='<span class=&quot;img-missing__label&quot; style=&quot;display:flex;position:absolute;inset:0;align-items:center;justify-content:center;flex-direction:column;gap:6px;&quot;>Add demo video<br><small>${p.media.src}</small></span>'"></video>`;
  } else if (p.media.type === 'gallery') {
    // Multiple screenshots (e.g. a mobile app flow) — shown one at a
    // time with clickable arrows + arrow-key navigation, not a scroll strip.
    currentGallery = p.media.src;
    currentGalleryTitle = p.title;
    currentGalleryIndex = 0;
    modalMedia.className = 'modal__media modal__media--gallery';
    renderGalleryImage();
  } else {
    currentGallery = null;
    modalMedia.className = 'modal__media';
    modalMedia.innerHTML = `<img src="${p.media.src}" alt="${p.title} screenshot"
        onerror="this.classList.add('img-missing'); this.insertAdjacentHTML('afterend','<span class=&quot;img-missing__label&quot; style=&quot;display:flex;position:absolute;inset:0;align-items:center;justify-content:center;flex-direction:column;gap:6px;&quot;>Add full screenshot<br><small>${p.media.src}</small></span>')" />`;
  }

  modalLinks.innerHTML = '';
  if (p.repo) modalLinks.innerHTML += `<a class="btn btn--ghost" href="${p.repo}" target="_blank" rel="noopener">Code ↗</a>`;
  if (p.demo) modalLinks.innerHTML += `<a class="btn btn--primary" href="${p.demo}" target="_blank" rel="noopener">Live demo ↗</a>`;

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(){
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  currentGallery = null;
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalBackdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (!modal.classList.contains('is-open') || !currentGallery) return;
  if (e.key === 'ArrowLeft') showPrevImage();
  if (e.key === 'ArrowRight') showNextImage();
});

/* =========================================================
   NAV: mobile burger + smooth-scroll close
========================================================= */
const burger = document.getElementById('burger');
const navLinksEl = document.querySelector('.nav__links');
burger.addEventListener('click', () => {
  navLinksEl.style.display = navLinksEl.style.display === 'flex' ? 'none' : 'flex';
});

/* =========================================================
   FOOTER YEAR
========================================================= */
document.getElementById('year').textContent = new Date().getFullYear();

/* =========================================================
   BACKGROUND CANVAS — a quiet neural-network field.
   Nodes drift and connect to nearby nodes, like a network
   diagram breathing in the background. Respects reduced motion.
========================================================= */
(function initCanvas(){
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, nodes = [];

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = Math.max(window.innerHeight, document.body.scrollHeight);
    const count = Math.floor((w * h) / 90000);
    nodes = Array.from({ length: Math.min(count, 90) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15
    }));
  }

  function step(){
    ctx.clearRect(0, 0, w, h);
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    });
    for (let i = 0; i < nodes.length; i++){
      for (let j = i + 1; j < nodes.length; j++){
        const a = nodes[i], b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 150){
          ctx.strokeStyle = `rgba(232,183,92,${0.09 * (1 - d / 150)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    nodes.forEach(n => {
      ctx.fillStyle = 'rgba(79,209,197,0.5)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    });
    if (!reduceMotion) requestAnimationFrame(step);
  }

  window.addEventListener('resize', resize);
  resize();
  step();
})();
