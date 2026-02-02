# Customization Guide

## Changing the name ("Beautiful" / "xyz")

**Option 1 – In code (default for all visitors)**  
Edit `script.js` and change the constant at the top:

```js
const VALENTINE_NAME = 'Beautiful';  // Change to your name, e.g. 'Sarah'
```

**Option 2 – Via URL (per-visit)**  
Use a query parameter so the same site can show different names:

```
https://yoursite.com/?name=Sarah
```

If `?name=...` is present, it overrides the `VALENTINE_NAME` constant.

---

## Changing colors

All main colors are in **`styles.css`** as CSS variables in the `:root` block.

| Variable | Use | Example value |
|----------|-----|----------------|
| `--primary` | Accent pink (question text, "Nah" button) | `#FF6B9D` |
| `--teal` | "Yes" button base | `#4ECDC4` |
| `--bg-light` | Question page background start | `#FFF5F7` |
| `--text-primary` | Main text | `#2D3436` |
| `--success-primary` | Success page red (heart, title) | `#D63447` |
| `--success-bg-start` | Success page gradient start | `#FFE5EC` |
| `--success-bg-end` | Success page gradient end | `#FFC2D1` |
| `--success-text` | Success message text | `#6D505D` |

Edit those values to match your Stitch design or brand. Dark mode uses the same names; override them under `[data-theme="dark"]` if you want different dark colors.

---

## Changing fonts

The site uses **Poppins** from Google Fonts. To change it:

1. In **`index.html`**, replace the Google Fonts `<link>` with your font (or add a second one).
2. In **`styles.css`**, update:

   ```css
   --font-display: 'Poppins', sans-serif;
   ```
   to your font family, e.g. `'Your Font', sans-serif`.

---

## Responsive breakpoints

- **Mobile:** Layout and typography scale down; buttons stack below 480px.
- **Desktop:** Tuned for ~1440px; larger bear and title on wide screens.

Breakpoints are in **`styles.css`** at the bottom (e.g. `@media (max-width: 480px)` and `@media (min-width: 1440px)`). Adjust those values if you need different breakpoints.

---

## Bear image

The polar bear on the question page is loaded from the URL in **`index.html`** (inside `.bear-wrapper`). To use your own image:

1. Put the image in the **`/assets`** folder (e.g. `bear.png`).
2. In **`index.html`**, set the `src` of the bear image to `assets/bear.png` (or your filename).

---

## Optional: sound on "Yes"

To play a sound when the user clicks "Yes":

1. Add an audio file (e.g. `success.mp3`) to **`/assets`**.
2. In **`script.js`**, inside `showSuccessPage()`, add:

   ```js
   const audio = new Audio('assets/success.mp3');
   audio.play().catch(() => {});
   ```

The `.catch(() => {})` avoids console errors if the browser blocks autoplay.
