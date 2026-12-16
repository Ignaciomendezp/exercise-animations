import { search, exerciseUrl, previewUrl } from "./catalog.mjs";
import { snippet } from "./embed.mjs";

const $ = (selector) => document.querySelector(selector);
const list = $("#results");
const input = $("input");
const image = $("#preview");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let still = motion.matches;
let type = "";
let format = "html";
let catalog = [];
let matches = [];
let selected;
let feedback;

function updateSnippet() {
  clearTimeout(feedback);
  $("#copy").textContent = "Copy code";
  $("#snippet").textContent = snippet(selected, format);
  $("pre").scrollTop = 0;
}

function updatePreview() {
  $("#motion").textContent = still ? "Play preview" : "Show still";
  if (!selected) return;
  image.alt = `${selected.name}, with ${selected.groups.join(", ")} highlighted in red`;
  image.src = previewUrl(selected, still);
}

image.onload = () => {
  image.hidden = false;
  $("#missing").hidden = true;
};
image.onerror = () => {
  image.hidden = true;
  $("#missing").hidden = false;
};

function select(index, scroll = false) {
  const next = matches[index];
  if (!next) return;
  list.querySelector('[aria-selected="true"]')?.setAttribute("aria-selected", "false");
  const row = list.children[index];
  row.setAttribute("aria-selected", "true");
  list.setAttribute("aria-activedescendant", row.id);
  if (scroll) row.scrollIntoView({ block: "nearest" });
  selected = next;
  $("#type").textContent = next.type;
  $("#name").textContent = next.name;
  $("#groups").textContent = next.groups.join(", ");
  $("#equipment").textContent = next.equipment.join(", ");
  $("#view").href = exerciseUrl(next.id);
  updateSnippet();
  updatePreview();
}

function render(preferred) {
  const filtered = search(catalog, input.value, "");
  for (const button of document.querySelectorAll("[data-type]")) {
    const value = button.dataset.type;
    button.setAttribute("aria-pressed", String(value === type));
    button.querySelector("span").textContent = filtered.filter((item) => !value || item.type === value).length;
  }
  matches = filtered.filter((item) => !type || item.type === type);
  list.removeAttribute("aria-activedescendant");
  list.replaceChildren(...matches.map((item, i) => {
    const row = document.createElement("div");
    row.id = "row-" + item.id;
    row.setAttribute("role", "option");
    row.setAttribute("aria-selected", "false");
    row.textContent = item.name;
    row.addEventListener("click", () => {
      list.focus({ preventScroll: true });
      select(i);
    });
    return row;
  }));
  list.scrollTop = 0;
  $("#count").textContent = `${matches.length} ${matches.length === 1 ? "exercise" : "exercises"} · ↑ ↓ to browse`;
  $("#empty").hidden = matches.length !== 0;
  $("#details").hidden = !matches.length;
  selected = null;
  if (matches.length) {
    const index = Math.max(0, matches.findIndex((e) => e.id === preferred));
    select(index);
    const active = list.children[index];
    const offset = active.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom;
    if (offset > 0) list.scrollTop = offset;
  }
}

list.addEventListener("keydown", (event) => {
  if (!matches.length) return;
  const i = matches.indexOf(selected);
  const keys = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: matches.length - 1 };
  if (!Object.hasOwn(keys, event.key)) return;
  event.preventDefault();
  select(Math.max(0, Math.min(keys[event.key], matches.length - 1)), true);
});
input.addEventListener("input", () => render());
input.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" && matches.length) {
    event.preventDefault();
    list.focus();
  }
});
for (const button of document.querySelectorAll("[data-type]")) {
  button.addEventListener("click", () => {
    type = button.dataset.type;
    render();
  });
}
for (const button of document.querySelectorAll("[data-language]")) {
  button.addEventListener("click", () => {
    format = button.dataset.language;
    for (const tab of document.querySelectorAll("[data-language]")) {
      tab.setAttribute("aria-pressed", String(tab === button));
    }
    updateSnippet();
  });
}
$("#motion").addEventListener("click", () => {
  still = !still;
  updatePreview();
});
motion.addEventListener("change", () => {
  still = motion.matches;
  updatePreview();
});
$("#copy").addEventListener("click", async () => {
  const code = $("#snippet").textContent;
  try {
    await navigator.clipboard.writeText(code);
    if (code !== $("#snippet").textContent) return;
    $("#copy").textContent = "Copied";
  } catch {
    window.getSelection().selectAllChildren($("#snippet"));
    $("#copy").textContent = "Copy selection";
  }
  clearTimeout(feedback);
  feedback = setTimeout(() => { $("#copy").textContent = "Copy code"; }, 2400);
});

try {
  const response = await fetch("/catalog.json");
  if (!response.ok) throw new Error("Catalog unavailable");
  catalog = await response.json();
  $("#loading").hidden = true;
  $("#explorer").hidden = false;
  render("hip-90-90");
} catch {
  $("#explorer").hidden = true;
  $("#loading").hidden = false;
  $("#loading").textContent = "The catalog could not load. Check the connection and reload this page.";
}
