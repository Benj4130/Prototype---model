let draggedItem = null;

const state = {
  top: null,
  pants: null,
  hat: null,
};

const CONFIG = {
  top: {
    top: "22%",
    left: "50%",
    width: "60%",
    transform: "translateX(-50%)",
  },
  pants: {
    top: "55%",
    left: "50%",
    width: "65%",
    transform: "translateX(-50%)",
  },
  hat: {
    top: "2%",
    left: "50%",
    width: "40%",
    transform: "translateX(-50%)",
  },
};

document.querySelectorAll("[draggable=true]").forEach((item) => {
  item.addEventListener("dragstart", () => {
    draggedItem = item;
  });
});

const modelArea = document.getElementById("modelArea");

modelArea.addEventListener("dragover", (e) => {
  e.preventDefault();

  const type = draggedItem.dataset.type;
  const layer = getLayer(type);

  applyClothing(type, draggedItem.src, layer, 0.5);
});

modelArea.addEventListener("drop", (e) => {
  e.preventDefault();

  const type = draggedItem.dataset.type;
  const src = draggedItem.src;
  const layer = getLayer(type);

  if (state[type] === src) {
    removeClothing(type);
  } else {
    state[type] = src;
    applyClothing(type, src, layer, 1);
  }
});

function applyClothing(type, src, layer, opacity = 1) {
  const cfg = CONFIG[type];

  layer.src = src;
  layer.style.opacity = opacity;

  layer.style.top = cfg.top;
  layer.style.left = cfg.left;
  layer.style.width = cfg.width;
  layer.style.transform = cfg.transform;
}

function removeClothing(type) {
  const layer = getLayer(type);

  layer.style.opacity = 0;

  setTimeout(() => {
    layer.src = "";
    state[type] = null;
  }, 150);
}

function getLayer(type) {
  if (type === "top") return document.getElementById("top-layer");
  if (type === "pants") return document.getElementById("pants-layer");
  if (type === "hat") return document.getElementById("hat-layer");
}

const resetBtn = document.createElement("button");
resetBtn.innerText = "Reset outfit";
resetBtn.style.marginTop = "20px";

resetBtn.onclick = () => {
  Object.keys(state).forEach((type) => removeClothing(type));
};

document.body.appendChild(resetBtn);
