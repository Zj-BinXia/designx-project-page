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
  { id: "conditioned", label: "GPT Image", caption: "Prompt and style reference" },
  { id: "astra", label: "GPT-6 Astra", caption: "Programmatic design", pptx: true },
  { id: "editable", label: "DesignX", caption: "Editable reconstruction", pptx: true, featured: true }
];

const decompositionCases = [
  { id: "decomp-1", name: "Math study sheet" },
  { id: "decomp-6", name: "Rainforest infographic" },
  { id: "decomp-4", name: "Iced-latte poster" }
];

const decompositionViews = [
  { id: "reference", label: "Input raster" },
  { id: "astra", label: "GPT-6 Astra" },
  { id: "qwen", label: "Qwen-Image-Layered" },
  { id: "magiclayer", label: "MagicLayer" },
  { id: "designx", label: "DesignX", pptx: true, featured: true }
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
  { id: "designx", label: "DesignX", featured: true }
];

const powerPointRelease = "https://github.com/Zj-BinXia/designx-project-page/releases/download/powerpoint-examples/";

function createPowerPointControl(id, label, context) {
  const link = document.createElement("a");
  link.className = "download-control";
  link.href = `${powerPointRelease}${id}.pptx`;
  link.download = `${id}.pptx`;
  link.textContent = label;
  link.setAttribute("aria-label", `${context} · Download PPTX`);
  return link;
}

const dialog = document.querySelector("#lightbox");
const dialogTitle = document.querySelector("#lightbox-title");
const dialogImage = document.querySelector("#lightbox-img");
const dialogDownload = document.querySelector("#lightbox-download");

function showPreview(title, imagePath, downloadPath, downloadLabel) {
  dialogTitle.textContent = title;
  dialogImage.src = imagePath;
  dialogImage.alt = title;
  dialogDownload.href = downloadPath;
  dialogDownload.textContent = downloadLabel;
  dialog.showModal();
}

document.querySelectorAll(".enlarge-figure").forEach((figure) => {
  figure.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showPreview(figure.dataset.title, figure.href, figure.href, "Download image");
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
  const cards = views.map((view) => {
    const stem = `assets/${selectedCase.id}-${view.id}`;
    const previewPath = `${stem}.webp`;
    const originalPath = format === "svg" ? `${stem}.svg` : previewPath;
    const name = view.caption ? `${view.label} · ${view.caption}` : view.label;
    const title = `${selectedCase.title || selectedCase.name} · ${name}`;

    const card = document.createElement("figure");
    card.className = view.featured ? "gallery-card featured" : "gallery-card";

    const media = document.createElement("button");
    media.type = "button";
    media.className = "gallery-media";
    media.setAttribute("aria-label", `Enlarge ${name}`);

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

    media.addEventListener("click", () => {
      showPreview(title, originalPath, originalPath, format === "svg" ? "Download SVG" : "Download image");
    });

    card.append(media, caption);
    if (view.pptx) {
      const download = document.createElement("div");
      download.className = "gallery-download";
      download.append(createPowerPointControl(`${selectedCase.id}-${view.id}`, "Download PPTX", title));
      card.append(download);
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


function createDownloadGroup(title, rows) {
  const group = document.createElement("section");
  group.className = "download-group";
  const heading = document.createElement("h3");
  heading.textContent = title;
  const list = document.createElement("ul");
  rows.forEach(({ name, links }) => {
    const row = document.createElement("li");
    row.className = "download-row";
    row.id = `download-${links[0].id}`;

    const label = document.createElement("div");
    label.className = "download-name";
    label.textContent = name;
    const options = document.createElement("div");
    options.className = "download-options";
    links.forEach(({ id, text, model }) => {
      options.append(createPowerPointControl(id, text, `${name} · ${model}`));
    });

    row.append(label, options);
    list.append(row);
  });
  group.append(heading, list);
  return group;
}

const visualDownloads = visualCases.map((entry) => ({
  name: entry.name,
  links: [
    { id: `${entry.id}-editable`, text: "DesignX PPTX", model: "DesignX" },
    { id: `${entry.id}-astra`, text: "Astra PPTX", model: "GPT-6 Astra" }
  ]
}));
const decompositionDownloads = decompositionCases.map((entry) => ({
  name: entry.name,
  links: [{ id: `${entry.id}-designx`, text: "DesignX PPTX", model: "DesignX" }]
}));
document.querySelector("#download-list").append(
  createDownloadGroup("Design generation", visualDownloads),
  createDownloadGroup("Raster decomposition", decompositionDownloads)
);
