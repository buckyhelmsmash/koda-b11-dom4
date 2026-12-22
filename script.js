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

function createField({ id, name, type, labelText }) {
  const labelDiv = createEl("div");
  const label = createEl("label", { for: id }, labelText);
  labelDiv.appendChild(label);

  const inputDiv = createEl("div");
  const input = createEl("input", { type, name, id });
  inputDiv.appendChild(input);

  return [labelDiv, inputDiv];
}

const [nameLabelDiv, nameInputDiv] = createField({
  id: "name",
  name: "name",
  type: "text",
  labelText: "Siapa nama anda?",
});

const [ageLabelDiv, ageInputDiv] = createField({
  id: "age",
  name: "age",
  type: "number",
  labelText: "Berapa umur anda?",
});

form.append(nameLabelDiv, nameInputDiv, ageLabelDiv, ageInputDiv);

container.appendChild(form);
document.body.prepend(heading, container);
