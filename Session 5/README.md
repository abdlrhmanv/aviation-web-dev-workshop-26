<h1 align="center">Session 5</h1>

<p align="center">
  <em>Calculator web app — phone-style UI with HTML, CSS, and JavaScript</em>
</p>

<p align="center">
  <a href="https://developer.mozilla.org/en-US/docs/Web/HTML"><img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5"></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/CSS"><img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3"></a>
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"><img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript"></a>
  <img src="https://img.shields.io/badge/Materials-PDF-E11D48?logo=adobeacrobatreader&logoColor=white" alt="PDF">
</p>

---

## Status

✅ **Done**

---

## Contents

### `calculator/`

A **mobile-style** calculator in the browser:

- **Phone chrome** — status bar (time, signal-style icons), toolbar (menu and calculator icons).
- **Two-line display** — equation in light gray (e.g. `38,670÷50,000`), main result in large white type with US-style grouping (`38,670`, `0.7734`).
- **5×4 circular keypad** — dark gray numbers, light gray **AC** / **%**, orange **÷ × − + =**, **backspace** on the top row, **+/- · 0 · . · =** on the bottom row.

| File         | Role |
| :----------- | :--- |
| `index.html` | Structure, buttons, SVG icons |
| `style.css`  | Phone frame, grid, colors, typography |
| `script.js`  | Expression building, evaluation, display formatting |

### Slides

- **Session 5.pdf** — Session 5 slides or notes (open alongside the project if helpful).

---

## Folder layout

```
Session 5/
├── calculator/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── Session 5.pdf
└── README.md
```

---

## How to use

1. Open **`calculator/index.html`** in a modern browser (double-click or **Live Server**).
2. Optional local server from the calculator folder:

```bash
cd "Session 5/calculator"
python3 -m http.server 8080
# Visit http://localhost:8080
```

3. Open **Session 5.pdf** with any PDF reader for lecture materials.

---

## Navigation

|                   |                                                                  |
| :---------------- | :--------------------------------------------------------------- |
| **Workshop home** | [Repository README](../README.md)                                |
| **Previous**      | [Session 4](../Session%204/README.md)                            |
| **Next**          | [Session 6](../Session%206/README.md)                            |

---

<p align="center">
  <a href="../README.md">← Aviation Web Development Workshop</a>
</p>

<p align="center">
  Made with ❤️ by <strong>Abdlrhman Ismail</strong>
</p>
