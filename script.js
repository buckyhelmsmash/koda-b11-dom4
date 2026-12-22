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

function createInlineGroup({
  role,
  labelId,
  labelText,
  inputType,
  name,
  options,
}) {
  const group = createEl("div", { role, "aria-labelledby": labelId });
  const groupLabel = createEl("div", { id: labelId }, labelText);
  const row = createEl("div");

  options.forEach(({ id, value, label }) => {
    const input = createEl("input", { type: inputType, id, name, value });
    const inputLabel = createEl("label", { for: id }, label);
    row.append(input, inputLabel);
  });

  group.append(groupLabel, row);
  return group;
}

const genderGroup = createInlineGroup({
  role: "radiogroup",
  labelId: "gender-group-label",
  labelText: "Apa jenis kelamin anda?",
  inputType: "radio",
  name: "gender",
  options: [
    { id: "gender-male", value: "male", label: "Laki-laki" },
    { id: "gender-female", value: "female", label: "Perempuan" },
  ],
});

const smokerGroup = createInlineGroup({
  role: "radiogroup",
  labelId: "smoker-group-label",
  labelText: "Apa anda perokok?",
  inputType: "radio",
  name: "smoker",
  options: [
    { id: "smoker-yes", value: "yes", label: "Ya" },
    { id: "smoker-no", value: "no", label: "Tidak" },
  ],
});


form.append(
  nameLabelDiv,
  nameInputDiv,
  ageLabelDiv,
  ageInputDiv,
  genderGroup,
  smokerGroup,
);

container.appendChild(form);
document.body.prepend(heading, container);
