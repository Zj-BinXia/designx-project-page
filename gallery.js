"use strict";

const visualCases = [
  {
    id: "product",
    name: "Product advertisement",
    title: "Still Arc cold-brew advertisement",
    description: "A fictional cold-brew brand concept",
    prompt: "I’m building a design portfolio and need a cold-brew coffee advertisement for a fictional brand called STILL ARC. Show a clear bottle of dark coffee concentrate and make the brand and product category easy to recognize. Label it as a fictional brand concept."
  },
  {
    id: "seasonal",
    name: "Seasonal poster",
    title: "Pumpkin Days",
    description: "An autumn harvest poster for a community garden",
    prompt: "I’d like a seasonal poster celebrating our community garden’s autumn pumpkin harvest. Show a ripe pumpkin with its vine, leaves, and tendrils, and use the title “Pumpkin Days.” Add a short welcoming message for visitors, without turning it into a dated event announcement."
  },
  {
    id: "menu",
    name: "Café menu",
    title: "Japanese tea and desserts",
    description: "A café portfolio study",
    prompt: "Make a Japanese tea-and-dessert menu study: matcha latte, hojicha latte, iced matcha and iced hojicha ¥620 each; cold-brew green tea and cold-brew hojicha ¥550 each. Desserts: hojicha roll cake, matcha cheesecake and matcha chocolate cake ¥770 each; matcha mochi parfait ¥1,250. It's for my café design portfolio, not a live offer."
  },
  {
    id: "ceramics",
    name: "Ceramics presentation",
    title: "Mo Jing ceramics studio",
    description: "Opening slides from the reference and output decks",
    prompt: "Make one opening PowerPoint slide for Mo Jing, a contemporary ceramics studio. It introduces ceramic incense vessels and quiet moments at home to visitors at a craft fair, with a calm, welcoming feel."
  }
];

const visualViews = [
  { id: "reference", label: "Style reference" },
  { id: "unconditioned", label: "GPT Image", caption: "Prompt only" },
  { id: "astra", label: "GPT-6 Astra", caption: "Programmatic design", pptx: true },
  { id: "editable", label: "DesignX (Ours)", caption: "Editable reconstruction", pptx: true, featured: true }
];

const decompositionCases = [
  { id: "decomp-1", name: "Math study sheet" },
  { id: "decomp-6", name: "Rainforest infographic" },
  { id: "decomp-4", name: "Iced-latte poster" }
];

const decompositionViews = [
  { id: "reference", label: "Input raster" },
  { id: "astra", label: "GPT-6 Astra", pptx: true },
  { id: "qwen", label: "Qwen-Image-Layered", pptx: true },
  { id: "magiclayer", label: "MagicLayer", pptx: true },
  { id: "designx", label: "DesignX (Ours)", pptx: true, featured: true }
];

const svgCases = [
  { id: "svg-computer", name: "Computer icon" },
  { id: "svg-puppy", name: "Puppy" },
  { id: "svg-clown", name: "Clown with a ball" }
];

const svgViews = [
  { id: "starvector", label: "StarVector" },
  { id: "omnisvg", label: "OmniSVG" },
  { id: "internsvg", label: "InternSVG" },
  { id: "designx", label: "DesignX (Ours)", featured: true }
];

const powerPointRelease = "https://github.com/Zj-BinXia/designx-project-page/releases/download/powerpoint-examples/";
const latestPowerPointRelease = "https://github.com/Zj-BinXia/designx-project-page/releases/download/latest-cases/";
const homepageFeaturedVideoId = "anc-12";
const codeVideoPromptDescriptions = {
  "last-train": "a cinematic story about editing a train-chase scene and screen-direction rhythm",
  "ai-future-society": "how artificial intelligence may shape society and everyday life",
  "anc-12": "how active noise cancellation uses microphones and inverse sound waves",
  "basketball-rules": "the core rules, positions, and flow of a basketball game",
  "blue-white-porcelain": "the history, craft, and visual language of blue-and-white porcelain",
  "chang-an": "a visual introduction to ChangAn and its cultural story",
  "football-rules": "the core rules, positions, and flow of a football game",
  "multimodal-llm": "how text, images, audio, and video work together in multimodal AI",
  "okr": "what objectives and key results are and how teams use them",
  "lifetime": "a reflective explainer about how a human lifetime is spent across time and milestones"
};
const deckPromptDescriptions = {
  "01": "a deep-sea expedition into the Mariana Trench",
  "02": "a timeline of major milestones in artificial intelligence",
  "03": "how Christmas is celebrated in China",
  "04": "how a pair of sneakers moves through factories, shipping, and inventory",
  "05": "how semiconductor wafers become finished microchips",
  "06": "a speculative plan for human migration across space by 2077",
  "07": "a visual concept presentation centered on a near-future world",
  "08": "a cinematic gallery about speed, motion, and acceleration",
  "09": "a cinematic story about speed, motion, and acceleration",
  "10": "the global journey of a coffee bean from farm to cup",
  "11": "the future of technology-enhanced human capabilities",
  "12": "a visual journey across the scales of the universe",
  "13": "an introduction to the world, characters, and evolution of Pokémon",
  "14": "an overview of the four industrial revolutions",
  "15": "an introduction to Team 7 and their story in Naruto",
  "16": "an introduction to the world, characters, and evolution of Pokémon",
  "17": "a science-fiction story about humanity leaving Earth in 2049",
  "18": "an ocean-themed concept poster built around depth and perspective",
  "19": "a playful Martian day poster with a bold space-travel identity",
  "20": "a winter alpine shell product poster for a cold-weather outdoor brand",
  "21": "a luminous brand poster built around glow, color, and product identity",
  "22": "a cedarwood body wash product poster with a misty island mood",
  "23": "a premium beauty identity poster with a clean visual language",
  "24": "an editorial poster about plant communication and hidden signals",
  "25": "a zero-gravity science-fiction poster about space and weightlessness",
  "26": "a whimsical miniature planet poster built around sweet planetary imagery",
  "27": "a night-time mountain folklore poster with a mysterious spirit",
  "28": "a bold outdoor poster about wild energy and visual contrast",
  "29": "how sneakers move through factories, shipping, and inventory",
  "30": "an editable resume and portfolio for Baizhou",
  "31": "a cocktail menu presenting drinks and tasting details",
  "32": "a botanical menu about a garden in bloom",
  "33": "a lunar-themed food menu set in a canteen on the moon",
  "34": "a modern business card identity for a creative studio",
  "35": "a playful packaging concept with an offbeat orbital theme",
  "36": "a recipe-led packaging design with a crafted editorial feel",
  "37": "an editable resume and portfolio for a level designer",
  "38": "an editable resume and portfolio for Zhiye Shen",
  "39": "an English tea gift-box packaging concept with layered editable artwork"
};
const extraCodeVideoProjects = [
  ["last-train", "Last Train"],
  ["ai-future-society", "How AI Could Shape Our Future"],
  ["anc-12", "How Noise-Cancelling Headphones Work"],
  ["basketball-rules", "Basketball Rules Explained"],
  ["blue-white-porcelain", "Blue and White Porcelain"],
  ["chang-an", "ChangAn"],
  ["football-rules", "Football Rules"],
  ["multimodal-llm", "Multimodal AI"],
  ["okr", "What Is an OKR?"],
  ["lifetime", "Where Does a Lifetime Go?"]
].map(([id, title]) => ({
  id,
  title,
  duration: "Rendered MP4 · Editable PPTX",
  cover: `assets/latest-cases/code/${id}-cover.jpg`,
  video: latestPowerPointRelease + `code2video-${id}.mp4`,
  pptx: latestPowerPointRelease + `code2video-${id}.pptx`,
  description: "Code-to-video example with a rendered animation and editable PowerPoint source.",
  promptDescription: codeVideoPromptDescriptions[id]
}));

const codeVideoCodexEntries = extraCodeVideoProjects.map((project) => ({
  id: "code2video-" + project.id,
  title: project.title,
  category: "video",
  categoryLabel: "Code-to-video",
  cover: project.cover,
  pages: [project.cover],
  pageCount: project.id === "last-train" ? 13 : 1,
  download: project.pptx,
  video: project.video,
  codeProject: true,
  promptDescription: project.promptDescription,
  codexMeta: project.id === "last-train"
    ? "13 pages · Editable PowerPoint · Code-to-video example"
    : "Rendered MP4 · Editable PowerPoint · Code-to-video example"
}));

function setUpShowcase() {
  const strip = document.querySelector("#featured-templates");
  if (!strip) return;
  const frame = strip.parentElement;
  const previous = frame.querySelector(".previous");
  const next = frame.querySelector(".next");
  const toggle = document.querySelector(".strip-toggle");
  const preview = document.querySelector("#lightbox");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  // Keep the opening selection in the HTML, then include every other design once.
  const featured = [...strip.children];
  const seen = new Set(featured.map(item => item.href));
  for (const link of document.querySelectorAll(".template-grid .enlarge-figure")) {
    if (!seen.has(link.href)) {
      strip.append(link.cloneNode(true));
      seen.add(link.href);
    }
  }
  strip.classList.add("looping");
  previous.hidden = next.hidden = toggle.hidden = false;

  function offset(item) {
    return item.offsetLeft + (item.offsetWidth - strip.clientWidth) / 2;
  }

  // Move only offscreen cards. Measure the same visible side before and after
  // the move so mixed widths and responsive gaps don't produce a jump.
  function rebalance(left = strip.scrollLeft) {
    const limit = strip.scrollWidth - strip.clientWidth;
    if (limit < strip.clientWidth || (left > limit * .1 && left < limit * .9)) return;
    const items = [...strip.children];
    const count = Math.floor(items.length / 4);
    const nearStart = left <= limit * .1;
    const anchor = items[nearStart ? 0 : count];
    const before = anchor.getBoundingClientRect().left;
    if (nearStart) strip.prepend(...items.slice(-count));
    else strip.append(...items.slice(0, count));
    strip.scrollLeft += anchor.getBoundingClientRect().left - before;
  }

  const initial = Math.floor(featured.length / 2) + (window.innerWidth <= 760 ? 1 : 0);
  strip.scrollLeft = offset(featured[initial]);
  rebalance();
  strip.addEventListener("scroll", () => {
    // Leave the tab order stable while a keyboard user moves through the links.
    if (!strip.querySelector("a:focus-visible")) rebalance();
  }, { passive: true });

  let paused = reduced.matches;
  let visible = false;
  let hovering = false;
  let touching = false;
  let resumeTimer;
  let animation;
  let lastTime;
  let remainder = 0;

  function advance(now) {
    const elapsed = Math.max(0, Math.min(64, now - lastTime));
    lastTime = now;
    // Carry fractional pixels across frames, including on high-refresh displays.
    const distance = remainder + elapsed * (strip.clientWidth <= 760 ? .034 : .052);
    const start = strip.scrollLeft;
    strip.scrollLeft = start + distance;
    remainder = distance - (strip.scrollLeft - start);
    animation = requestAnimationFrame(advance);
  }

  function syncPlayback() {
    cancelAnimationFrame(animation);
    if (paused || !visible || hovering || touching || resumeTimer || preview.open ||
        document.hidden || frame.querySelector(":focus-visible")) return;
    rebalance();
    lastTime = performance.now();
    animation = requestAnimationFrame(advance);
  }

  function setPaused(value) {
    paused = value;
    toggle.toggleAttribute("data-paused", paused);
    toggle.setAttribute("aria-label", paused ? "Play carousel" : "Pause carousel");
    syncPlayback();
  }

  function pauseForInteraction() {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      resumeTimer = null;
      syncPlayback();
    }, 1800);
    syncPlayback();
  }

  function step(direction) {
    pauseForInteraction();
    rebalance();
    const items = [...strip.children];
    if (direction < 0) items.reverse();
    const target = items.find(item => (offset(item) - strip.scrollLeft) * direction > 2);
    if (!target) return;
    // Make room before the smooth scroll, so it is never interrupted mid-step.
    rebalance(offset(target));
    if (strip.querySelector("a:focus-visible")) target.focus({ preventScroll: true });
    strip.scrollTo({ left: offset(target), behavior: reduced.matches ? "instant" : "smooth" });
  }

  previous.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  strip.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      step(event.key === "ArrowRight" ? 1 : -1);
    }
  });
  toggle.addEventListener("click", () => setPaused(!paused));
  reduced.addEventListener("change", () => setPaused(reduced.matches));
  frame.addEventListener("pointerenter", event => {
    hovering = event.pointerType === "mouse";
    syncPlayback();
  });
  frame.addEventListener("pointerleave", () => {
    hovering = false;
    syncPlayback();
  });
  strip.addEventListener("wheel", pauseForInteraction, { passive: true });
  for (const type of ["touchstart", "touchend", "touchcancel"]) {
    strip.addEventListener(type, event => {
      touching = event.touches.length > 0;
      pauseForInteraction();
    }, { passive: true });
  }
  frame.addEventListener("focusin", syncPlayback);
  frame.addEventListener("focusout", () => queueMicrotask(syncPlayback));
  preview.addEventListener("focusin", syncPlayback);
  preview.addEventListener("close", syncPlayback);
  document.addEventListener("visibilitychange", syncPlayback);
  setPaused(paused);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(strip);
}

setUpShowcase();

function createPowerPointControl(id, context) {
  const link = document.createElement("a");
  link.className = "download-control";
  link.href = `${powerPointRelease}${id}.pptx`;
  link.download = `${id}.pptx`;
  link.textContent = "Download PPTX";
  link.setAttribute("aria-label", `${context} · Download PPTX`);
  return link;
}

const dialog = document.querySelector("#lightbox");
const dialogTitle = document.querySelector("#lightbox-title");
const dialogImage = document.querySelector("#lightbox-img");
const dialogOriginal = document.querySelector("#lightbox-original");
const dialogDownload = document.querySelector("#lightbox-download");
const dialogTemplate = document.querySelector("#lightbox-template");
// Reuse the grid's download paths when a template also appears in the opening strip.
const templateBundles = new Map(
  Array.from(document.querySelectorAll("a[data-bundle]"), link => [link.href, link.dataset.bundle])
);

function showPreview(title, imagePath, downloadPath, downloadLabel) {
  dialogTitle.textContent = title;
  dialogImage.removeAttribute("src");
  dialogImage.src = imagePath;
  dialogImage.alt = title;
  dialogOriginal.href = imagePath;
  dialogDownload.href = downloadPath;
  dialogDownload.textContent = downloadLabel;
  const bundle = templateBundles.get(imagePath);
  dialogTemplate.hidden = !bundle;
  dialogDownload.classList.toggle("button-primary", !bundle);
  if (bundle) {
    dialogTemplate.href = `https://huggingface.co/datasets/AIXIO/DesignX/resolve/main/${bundle}?download=true`;
  } else {
    dialogTemplate.removeAttribute("href");
  }
  dialog.showModal();
}

document.querySelectorAll(".enlarge-figure").forEach((figure) => {
  figure.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showPreview(figure.dataset.title, figure.href, figure.href, "Save image");
    dialogImage.alt = figure.querySelector("img").alt;
  });
});

dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const area = dialog.getBoundingClientRect();
    if (event.clientX < area.left || event.clientX > area.right || event.clientY < area.top || event.clientY > area.bottom) {
      dialog.close();
    }
  }
});

function renderGallery(container, selectedCase, views, format) {
  container.dataset.example = selectedCase.id;
  const cards = views.map((view) => {
    const stem = `assets/${selectedCase.id}-${view.id}`;
    const previewPath = `${stem}.webp?v=hd`;
    const hasPdf = view.pptx || selectedCase.id === "ceramics";
    const originalPath = format === "svg"
      ? `${stem}.svg`
      : `assets/detail/${selectedCase.id}-${view.id}.${hasPdf ? "pdf" : "webp"}`;
    const name = view.caption ? `${view.label} · ${view.caption}` : view.label;
    const title = `${selectedCase.title || selectedCase.name} · ${name}`;

    const card = document.createElement("figure");
    card.className = view.featured ? "gallery-card featured" : "gallery-card";

    const media = document.createElement(hasPdf ? "a" : "button");
    media.className = "gallery-media";
    if (hasPdf) {
      media.href = originalPath;
      media.target = "_blank";
      media.rel = "noopener";
      media.setAttribute("aria-label", `Open PDF of ${name} in a new tab`);
    } else {
      media.type = "button";
      media.setAttribute("aria-label", `Enlarge ${name}`);
      media.addEventListener("click", () => {
        showPreview(title, originalPath, originalPath, format === "svg" ? "Download SVG" : "Download image");
      });
    }

    const image = document.createElement("img");
    image.src = previewPath;
    image.alt = title;
    image.loading = "lazy";
    image.decoding = "async";
    media.append(image);

    const caption = document.createElement("figcaption");
    const label = document.createElement("div");
    label.className = "gallery-label";
    label.textContent = view.label;
    caption.append(label);

    if (view.caption) {
      const context = document.createElement("div");
      context.className = "gallery-caption";
      context.textContent = view.caption;
      caption.append(context);
    }

    card.append(media, caption);
    if (hasPdf) {
      const actions = document.createElement("div");
      actions.className = "gallery-actions";
      const pdf = document.createElement("a");
      pdf.className = "download-control";
      pdf.href = originalPath;
      pdf.target = "_blank";
      pdf.rel = "noopener";
      pdf.textContent = "Open PDF";
      pdf.setAttribute("aria-label", `${title} · Open PDF in a new tab`);
      actions.append(pdf);
      if (view.pptx) {
        actions.append(createPowerPointControl(`${selectedCase.id}-${view.id}`, title));
      }
      card.append(actions);
    }

    return card;
  });
  container.replaceChildren(...cards);
}

function setUpTabs(prefix, cases, onSelect) {
  const list = document.querySelector(`#${prefix}-tabs`);
  const panel = document.querySelector(`#${prefix}-panel`);
  if (!list || !panel) return;
  const buttons = cases.map((entry) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", panel.id);
    button.id = `${entry.id}-tab`;
    button.textContent = entry.name;
    return button;
  });

  function select(index, focus = false) {
    buttons.forEach((button, position) => {
      const selected = index === position;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", buttons[index].id);
    onSelect(cases[index]);
    if (focus) buttons[index].focus();
  }

  list.append(...buttons);
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => select(index));
    button.addEventListener("keydown", (event) => {
      const options = {
        ArrowLeft: (index + buttons.length - 1) % buttons.length,
        ArrowRight: (index + 1) % buttons.length,
        Home: 0,
        End: buttons.length - 1
      };
      if (!Object.hasOwn(options, event.key)) return;
      event.preventDefault();
      select(options[event.key], true);
    });
  });
  select(0);
}

setUpTabs("visual", visualCases, (selectedCase) => {
  document.querySelector("#visual-title").textContent = selectedCase.title;
  document.querySelector("#visual-description").textContent = selectedCase.description;
  document.querySelector("#visual-prompt").textContent = selectedCase.prompt;
  renderGallery(document.querySelector("#visual-gallery"), selectedCase, visualViews, "webp");
});

setUpTabs("decomp", decompositionCases, (selectedCase) => {
  renderGallery(document.querySelector("#decomp-gallery"), selectedCase, decompositionViews, "webp");
});

setUpTabs("svg", svgCases, (selectedCase) => {
  renderGallery(document.querySelector("#svg-gallery"), selectedCase, svgViews, "svg");
});

async function initLatestCases() {
  const grid = document.querySelector("#latest-case-grid");
  const filters = [...document.querySelectorAll("button.latest-filter")];
  const sampleFilters = [...document.querySelectorAll(".latest-sample-filter")];
  const pageFilter = document.body?.dataset.latestFilter || "all";
  const summary = document.querySelector("#latest-cases-summary");
  const viewer = document.querySelector("#latest-viewer");
  const viewerTitle = document.querySelector("#latest-viewer-title");
  const viewerCount = document.querySelector("#latest-viewer-count");
  const viewerImage = document.querySelector("#latest-viewer-image");
  const viewerFull = document.querySelector("#latest-viewer-full");
  const viewerThumbs = document.querySelector("#latest-viewer-thumbs");
  const viewerClose = document.querySelector("#latest-viewer-close");
  const videoPanel = document.querySelector("#latest-video");
  const codeProjectsPanel = document.querySelector("#latest-code-projects");
  const codeCategoryHeading = document.querySelector("#latest-code-category-heading");
  const codexSelect = document.querySelector("#codex-case-select");
  const codexPrompt = document.querySelector("#codex-prompt");
  const codexOutputCover = document.querySelector("#codex-output-cover");
  const codexOutputTitle = document.querySelector("#codex-output-title");
  const codexOutputMeta = document.querySelector("#codex-output-meta");
  const codexOutputView = document.querySelector("#codex-output-view");
  const codexOutputDownload = document.querySelector("#codex-output-download");
  const codexOutputLabel = document.querySelector("#codex-output-label");
  const codexOutputStatus = document.querySelector("#codex-output-status");
  if (!grid || !viewer) return;

  let manifest;
  try {
    const response = await fetch("assets/latest-cases/manifest.json");
    if (!response.ok) throw new Error("manifest request failed");
    manifest = await response.json();
  } catch (error) {
    grid.innerHTML = "<p>Latest cases are temporarily unavailable.</p>";
    return;
  }

  const categoryNames = {
    deck: "Deck",
    poster: "Poster",
    video: "Code-to-video",
    sample: "Editable sample"
  };
  const categoryDescriptions = {
    deck: "Latest repaired deck export",
    poster: "Latest repaired poster export",
    video: "Code-to-video · Latest repaired storyboard",
    sample: "Latest editable sample export"
  };
  const sampleTypeNames = {
    resume: "Resume / portfolio",
    menu: "Menu",
    packaging: "Packaging",
    "business-card": "Business card"
  };

  const resolveAssetPath = (path) => new URL(path, document.baseURI).href;
  const restrictToPage = (entries) => {
    if (pageFilter === "all") return entries;
    return entries.filter((entry) => entry.category === pageFilter);
  };
  const homepageCodexEntries = (() => {
    const featured = codeVideoCodexEntries.find((entry) => entry.id === "code2video-" + homepageFeaturedVideoId);
    return featured
      ? [featured, ...codeVideoCodexEntries.filter((entry) => entry !== featured)]
      : codeVideoCodexEntries;
  })();
  const codexEntries = pageFilter === "video"
    ? codeVideoCodexEntries
    : pageFilter === "deck"
      ? manifest.cases.filter((entry) => entry.category === "deck")
      : [...homepageCodexEntries, ...manifest.cases];
  const pageCases = restrictToPage(manifest.cases);

  if (summary) {
    if (pageFilter === "video") {
      summary.innerHTML = "<span><strong>" + codeVideoCodexEntries.length + "</strong> examples</span><span><strong>" + codeVideoCodexEntries.length + "</strong> MP4 videos</span><span>editable PPTX sources</span>";
    } else {
      const pagePages = pageFilter === "all" ? manifest.totalPages : pageCases.reduce((total, entry) => total + entry.pageCount, 0);
      summary.innerHTML = "<span><strong>" + (pageFilter === "all" ? manifest.totalCases : pageCases.length) + "</strong> cases</span><span><strong>" + pagePages + "</strong> pages</span><span>latest repaired renders</span>";
    }
  }

  function openViewer(entry) {
    viewerTitle.textContent = entry.title;
    viewerCount.textContent = entry.pageCount + (entry.pageCount === 1 ? " page" : " pages");
    viewerThumbs.replaceChildren();
    entry.pages.forEach((path, index) => {
      const thumb = document.createElement("button");
      thumb.className = "latest-viewer-thumb";
      thumb.type = "button";
      thumb.setAttribute("aria-label", "Open page " + (index + 1));
      thumb.setAttribute("aria-current", String(index === 0));
      const image = document.createElement("img");
      image.src = resolveAssetPath(path);
      image.alt = entry.title + ", page " + (index + 1);
      image.loading = "lazy";
      image.decoding = "async";
      thumb.append(image);
      thumb.addEventListener("click", () => {
        viewerImage.src = resolveAssetPath(path);
        viewerImage.alt = entry.title + ", page " + (index + 1);
        viewerFull.href = resolveAssetPath(path);
        viewerThumbs.querySelectorAll(".latest-viewer-thumb").forEach((item) => {
          item.setAttribute("aria-current", String(item === thumb));
        });
      });
      viewerThumbs.append(thumb);
    });
    viewerImage.src = resolveAssetPath(entry.pages[0]);
    viewerImage.alt = entry.title + ", page 1";
    viewerFull.href = resolveAssetPath(entry.pages[0]);
    viewer.showModal();
  }

  function makeCaseCard(entry) {
    const card = document.createElement("article");
    card.className = "latest-case-card";
    card.dataset.kind = entry.category;

    const media = document.createElement("button");
    media.className = "latest-case-media";
    media.type = "button";
    media.setAttribute("aria-label", "Open " + entry.title);
    const image = document.createElement("img");
    // These cards are rendered after a filter click. Resolve the asset against
    // the current page and load it eagerly so the newly inserted preview is
    // requested immediately instead of waiting on a lazy-loading viewport
    // calculation.
    image.src = resolveAssetPath(entry.cover);
    image.alt = entry.title + " preview";
    image.loading = "eager";
    image.fetchPriority = "high";
    image.decoding = "async";
    const badge = document.createElement("span");
    badge.className = "latest-case-badge";
    badge.textContent = entry.category === "sample" ? (sampleTypeNames[entry.sampleType] || "Other sample") : (categoryNames[entry.category] || "Case");
    media.append(image, badge);
    media.addEventListener("click", () => openViewer(entry));

    const body = document.createElement("div");
    body.className = "latest-case-body";
    const title = document.createElement("h3");
    title.textContent = entry.title;
    const meta = document.createElement("p");
    meta.className = "latest-case-meta";
    const sampleLabel = entry.category === "sample" ? (sampleTypeNames[entry.sampleType] || "Other sample") : null;
    const categoryLabel = entry.category === "sample" ? "Other sample · " + sampleLabel + " · Editable PowerPoint" : (categoryNames[entry.category] || "Case");
    meta.textContent = categoryLabel + " · " + entry.pageCount + (entry.pageCount === 1 ? " page" : " pages") + " · " + (categoryDescriptions[entry.category] || "Latest export");
    const note = document.createElement("p");
    note.className = "latest-case-note";
    note.textContent = entry.fixed ? "Adjusted in latest pass · " + entry.fixed : "Re-exported from the latest repaired delivery";
    const actions = document.createElement("div");
    actions.className = "latest-case-actions";
    const view = document.createElement("button");
    view.className = "button button-primary";
    view.type = "button";
    view.textContent = "View pages";
    view.addEventListener("click", () => openViewer(entry));
    actions.append(view);
    if (entry.source) {
      const download = document.createElement("a");
      const assetName = "latest-case-" + String(entry.id).padStart(2, "0") + ".pptx";
      download.className = "button";
      download.href = latestPowerPointRelease + assetName;
      download.download = "";
      download.textContent = "Download PPTX";
      download.setAttribute("aria-label", entry.title + " · Download PowerPoint");
      actions.append(download);
    }
    body.append(title, meta, note, actions);
    card.append(media, body);
    return card;
  }

  function updateCodexConversation(entry) {
    if (!codexSelect || !codexPrompt || !codexOutputCover || !codexOutputTitle || !codexOutputMeta || !codexOutputView || !codexOutputDownload) return;
    codexPrompt.replaceChildren();
    codexPrompt.append(document.createTextNode("Use the skill "));
    const skillLink = document.createElement("a");
    skillLink.href = "https://github.com/Aixio-AI/DesignX";
    skillLink.target = "_blank";
    skillLink.rel = "noopener";
    skillLink.textContent = "https://github.com/Aixio-AI/DesignX";
    const outputType = entry.codeProject ? "introduction video" : "introduction PPT";
    const promptDescription = entry.promptDescription || deckPromptDescriptions[entry.id];
    const descriptionSuffix = promptDescription ? `, ${promptDescription}` : "";
    codexPrompt.append(skillLink, document.createTextNode(` to create an ${outputType} for “${entry.title}”${descriptionSuffix}.`));
    codexOutputCover.src = resolveAssetPath(entry.cover);
    codexOutputCover.alt = entry.title + (entry.codeProject ? " · Generated video preview" : " · Generated PowerPoint preview");
    codexOutputTitle.textContent = entry.title;
    codexOutputMeta.textContent = entry.codexMeta || (entry.pageCount + (entry.pageCount === 1 ? " page" : " pages") + " · Repaired editable PowerPoint");
    codexOutputView.textContent = entry.codeProject ? "View preview" : "View pages";
    codexOutputView.onclick = () => openViewer(entry);
    codexOutputDownload.href = entry.download || entry.pptx || (latestPowerPointRelease + "latest-case-" + String(entry.id).padStart(2, "0") + ".pptx");
    codexOutputDownload.setAttribute("aria-label", entry.title + " · Download PowerPoint");
    if (codexOutputLabel) codexOutputLabel.textContent = entry.codeProject ? "Generated video" : "Generated PPT";
    if (codexOutputStatus) codexOutputStatus.textContent = entry.codeProject ? "Ready to play" : "Ready to download";
    const outputActions = codexOutputView.parentElement;
    outputActions?.querySelector("[data-codex-video-link]")?.remove();
    if (entry.codeProject && entry.video && outputActions) {
      const videoLink = document.createElement("a");
      videoLink.className = "button button-primary";
      videoLink.href = entry.video;
      videoLink.target = "_blank";
      videoLink.rel = "noopener";
      videoLink.dataset.codexVideoLink = "";
      videoLink.textContent = "Play video";
      videoLink.setAttribute("aria-label", entry.title + " · Play video");
      outputActions.append(videoLink);
    }
  }

  function renderCases(filter) {
    let entries;
    if (filter === "all") {
      entries = restrictToPage(manifest.cases);
    } else if (filter === "sample") {
      entries = restrictToPage(manifest.cases.filter((entry) => entry.category === "sample"));
    } else if (filter.startsWith("sample-")) {
      const sampleType = filter.slice("sample-".length);
      entries = restrictToPage(manifest.cases.filter((entry) => entry.category === "sample" && entry.sampleType === sampleType));
    } else {
      entries = restrictToPage(manifest.cases.filter((entry) => entry.category === filter));
    }
    grid.replaceChildren(...entries.map(makeCaseCard));
    filters.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === filter)));
    sampleFilters.forEach((button) => {
      const sampleFilter = button.dataset.filter;
      button.setAttribute("aria-pressed", String(sampleFilter === filter || (sampleFilter === "sample" && filter === "sample")));
    });
    const showCodeToVideo = pageFilter === "video" || (pageFilter === "all" && (filter === "all" || filter === "video"));
    if (codeCategoryHeading) codeCategoryHeading.hidden = !showCodeToVideo;
    if (videoPanel) videoPanel.hidden = !showCodeToVideo;
    if (codeProjectsPanel) codeProjectsPanel.hidden = !showCodeToVideo;
  }
  filters.forEach((button) => button.addEventListener("click", () => renderCases(button.dataset.filter)));
  sampleFilters.forEach((button) => button.addEventListener("click", () => renderCases(button.dataset.filter)));
  if (pageFilter === "video" && grid) grid.hidden = true;
  renderCases(pageFilter === "all" ? "all" : pageFilter);

  if (codexSelect) {
    codexSelect.replaceChildren(...codexEntries.map((entry) => {
      const option = document.createElement("option");
      option.value = entry.id;
      option.textContent = entry.title;
      return option;
    }));
    const initialCase = codexEntries[0];
    codexSelect.value = initialCase.id;
    updateCodexConversation(initialCase);
    codexSelect.addEventListener("change", () => {
      const entry = codexEntries.find((item) => item.id === codexSelect.value);
      if (entry) updateCodexConversation(entry);
    });
  }

  const homepageFeaturedVideo = pageFilter === "all"
    ? extraCodeVideoProjects.find((project) => project.id === homepageFeaturedVideoId)
    : null;
  const featuredVideo = homepageFeaturedVideo
    ? {
      ...manifest.video,
      title: homepageFeaturedVideo.title,
      video: homepageFeaturedVideo.video,
      pptx: homepageFeaturedVideo.pptx,
      poster: homepageFeaturedVideo.cover,
      description: "Rendered MP4, editable PPTX, and a code-to-video storyboard example."
    }
    : manifest.video;

  if (featuredVideo && videoPanel) {
    videoPanel.hidden = false;
    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";
    video.poster = resolveAssetPath(featuredVideo.poster);
    video.setAttribute("playsinline", "");
    const source = document.createElement("source");
    source.src = featuredVideo.video;
    source.type = "video/mp4";
    video.append(source);
    if (featuredVideo.captions) {
      const track = document.createElement("track");
      track.kind = "subtitles";
      track.src = featuredVideo.captions;
      track.srclang = "en";
      track.label = "English";
      video.append(track);
    }
    const copy = document.createElement("div");
    copy.className = "latest-video-copy";
    const kicker = document.createElement("p");
    kicker.className = "latest-case-kicker";
    kicker.textContent = featuredVideo.label;
    const heading = document.createElement("h3");
    heading.textContent = featuredVideo.title;
    const description = document.createElement("p");
    description.textContent = featuredVideo.description;
    const link = document.createElement("a");
    link.className = "button";
    link.href = featuredVideo.video;
    link.download = "";
    link.textContent = "Download MP4";
    const videoActions = document.createElement("div");
    videoActions.className = "latest-video-actions";
    const playLink = document.createElement("a");
    playLink.className = "button button-primary";
    playLink.href = featuredVideo.video;
    playLink.target = "_blank";
    playLink.rel = "noopener";
    playLink.textContent = "Play video";
    videoActions.append(playLink);
    videoActions.append(link);
    if (featuredVideo.pptx) {
      const pptxLink = document.createElement("a");
      pptxLink.className = "button";
      pptxLink.href = featuredVideo.pptx;
      pptxLink.download = "";
      pptxLink.textContent = "Download PPTX";
      videoActions.append(pptxLink);
    }
    copy.append(kicker, heading, description, videoActions);
    videoPanel.replaceChildren(video, copy);
  }

  const codeProjects = pageFilter === "all" && homepageFeaturedVideo
    ? [homepageFeaturedVideo, ...extraCodeVideoProjects.filter((project) => project.id !== homepageFeaturedVideoId), ...(Array.isArray(manifest.codeProjects) ? manifest.codeProjects : [])]
    : [...extraCodeVideoProjects, ...(Array.isArray(manifest.codeProjects) ? manifest.codeProjects : [])];
  if (codeProjects.length && codeProjectsPanel) {
    codeProjectsPanel.hidden = false;
    codeProjects.forEach((project) => {
      const card = document.createElement("article");
      card.className = "latest-code-project";
      let media;
      if (project.video) {
        media = document.createElement("video");
        media.controls = true;
        media.preload = "metadata";
        media.poster = resolveAssetPath(project.cover);
        media.setAttribute("playsinline", "");
        const source = document.createElement("source");
        source.src = project.video;
        source.type = "video/mp4";
        media.append(source);
      } else {
        media = document.createElement("button");
        media.type = "button";
        media.setAttribute("aria-label", "Preview " + project.title);
        const image = document.createElement("img");
        image.src = project.cover;
        image.alt = project.title + " motion frame";
        image.loading = "lazy";
        media.append(image);
        media.addEventListener("click", () => showPreview(project.title, project.cover, project.cover, "Save image"));
      }
      const copy = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = project.title;
      const meta = document.createElement("p");
      meta.textContent = project.duration + " · " + project.description;
      const actions = document.createElement("div");
      actions.className = "latest-code-project-actions";
      if (project.video) {
        const playLink = document.createElement("a");
        playLink.className = "button button-primary";
        playLink.href = project.video;
        playLink.target = "_blank";
        playLink.rel = "noopener";
        playLink.textContent = "Play video";
        actions.append(playLink);
        const videoLink = document.createElement("a");
        videoLink.className = "button";
        videoLink.href = project.video;
        videoLink.download = "";
        videoLink.textContent = "Download MP4";
        actions.append(videoLink);
      }
      if (project.pptx) {
        const pptxLink = document.createElement("a");
        pptxLink.className = "button";
        pptxLink.href = project.pptx;
        pptxLink.download = "";
        pptxLink.textContent = "Download PPTX";
        actions.append(pptxLink);
      }
      if (project.source) {
        const source = document.createElement("a");
        source.className = "button button-primary";
        source.href = project.source;
        source.download = "";
        source.textContent = "Download source";
        actions.append(source);
      }
      copy.append(title, meta, actions);
      card.append(media, copy);
      codeProjectsPanel.append(card);
    });
  }

  viewerClose.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const area = viewer.getBoundingClientRect();
    if (event.clientX < area.left || event.clientX > area.right || event.clientY < area.top || event.clientY > area.bottom) {
      viewer.close();
    }
  });
}

initLatestCases();
