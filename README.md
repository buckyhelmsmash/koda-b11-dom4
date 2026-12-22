# Smoker's Survey

A survey form about smoking habits, built **from scratch with plain HTML and DOM manipulation**. No frameworks, no build step, no dependencies — just `document.createElement`, `append`, and `setAttribute`.

The page starts as an empty `<body>` and the entire form is generated at runtime by JavaScript.

## How it works

`index.html` contains nothing but the document skeleton and a single `<script>` tag:

```html
<body>
  <script src="script.js"></script>
</body>
```

Everything the user sees — the heading, the form, the inputs, the buttons — is created by `script.js` and inserted into the page with `document.body.prepend()`.

## The logic journey in `script.js`

The script builds the form in layers, starting generic and getting more specific as it goes.

### 1. A tiny element factory

```js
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
```

Every node in the page goes through this one helper. It creates an element, applies any attributes, and sets the text content. Having a single factory keeps the rest of the script free of repeated `document.createElement` / `setAttribute` boilerplate.

### 2. The page shell

With the factory in place, the top-level structure is assembled: an `h1` heading, a `div` container, and a `form` named `smoker's-survey`.

```js
const heading = createEl("h1", {}, "Smoker's Survey");
const container = createEl("div");
const form = createEl("form", { name: "smoker's-survey" });
```

### 3. Text fields

`createField({ id, name, type, labelText })` builds a label and an input as two sibling `div`s (label on top, input below) and returns them as a pair. This is used twice:

- Name (text input)
- Age (number input)

```js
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
```

![preview createField](snapshot.png)

### 4. Inline radio groups

Gender and smoker status both need a question with a short list of mutually exclusive answers, so they share `createInlineGroup({ role, labelId, labelText, inputType, name, options })`. Each option is rendered as an `<input>` immediately followed by its `<label>` on the same row. The group is given `role="radiogroup"` and `aria-labelledby` so screen readers announce the question once for the whole set.

```js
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

form.append(genderGroup, smokerGroup);
```

![preview createInlineGroup](snapshot1.png)

### 5. Checkbox group

The cigarette brands question allows multiple answers, so each option gets its own row. `createCheckboxGroup` is a separate helper because the layout differs from the inline radio groups (one option per line instead of side by side), even though the structure — group label, then input + label pairs — is the same.

```js
function createCheckboxGroup({ labelId, labelText, name, options }) {
  const group = createEl("div", { role: "group", "aria-labelledby": labelId });
  const groupLabel = createEl("div", { id: labelId }, labelText);
  group.appendChild(groupLabel);

  options.forEach(({ id, value, label }) => {
    const row = createEl("div");
    const input = createEl("input", { type: "checkbox", id, name, value });
    const inputLabel = createEl("label", { for: id }, label);
    row.append(input, inputLabel);
    group.appendChild(row);
  });

  return group;
}

const ciggarGroup = createCheckboxGroup({
  labelId: "ciggar-group-label",
  labelText: "Jika anda perokok, rokok apa yang anda pernah coba?",
  name: "ciggar",
  options: [
    { id: "ciggar-gg", value: "ciggar-gg", label: "Gudang Garam Filter" },
    { id: "ciggar-ls", value: "ciggar-ls", label: "Lucky Strike" },
    { id: "ciggar-mb", value: "ciggar-mb", label: "Marlboro" },
    { id: "ciggar-es", value: "ciggar-es", label: "Esse" },
  ],
});
form.append(ciggarGroup);
```

![preview createCheckboxGroup](snapshot2.png)

### 6. Actions and mounting

Finally a Submit and a Reset button are appended to the form, the form goes into the container, and the heading plus container are prepended to `<body>`.

```js
const actionsDiv = createEl("div");
const submitBtn = createEl("button", { type: "submit" }, "Submit");
const resetBtn = createEl("button", { type: "reset" }, "Reset");
actionsDiv.append(submitBtn, resetBtn);
form.append(actionsDiv);

container.appendChild(form);
document.body.prepend(heading, container);
```

![preview actionsDiv](snapshot3.png)
