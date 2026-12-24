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

function setUpShowcase() {
  const strip = document.querySelector("#featured-templates");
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
