function createEl(tag, attrs = {}, text = "") {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  if (text) {
    el.textContent = text;
  }
  return el;
}
const heading = createEl("h1", {}, "Smoker's Survey");
const container = createEl("div");
const form = createEl("form", { name: "smoker's-survey" });

container.appendChild(form);
document.body.prepend(heading, container);
