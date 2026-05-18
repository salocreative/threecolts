# Threecolts — Logo System

> Variants, sizing scale, clear space, the official logo gradient, and usage rules. Load alongside `01-brand-overview.md` when working on any asset that includes the Threecolts mark.

---

## The mark

The Threecolts logo is the numeral **3** rendered with a six-stop diagonal gradient, paired with the word **Threecolts** in Inter Bold. The numeral is the brand's primary identifier and can be used standalone (icon-only) when the lockup is too small for the wordmark.

## Variants

Four official lockups, plus an icon-only mark for small contexts.

| Variant filename                          | What it is                                                   | Use on                              |
| ----------------------------------------- | ------------------------------------------------------------ | ----------------------------------- |
| `assets/logo/threecolts-colour-light.png` | Gradient mark + **white** wordmark                            | **Dark** backgrounds (primary)       |
| `assets/logo/threecolts-colour-dark.png`  | Gradient mark + **black** wordmark                            | **Light** backgrounds                |
| `assets/logo/threecolts-light.png`        | All-**white** mono lockup                                     | **Dark** backgrounds, single-colour  |
| `assets/logo/threecolts-dark.png`         | All-**black** mono lockup                                     | **Light** backgrounds, single-colour |
| `assets/logo/threecolts-icon.svg`         | Icon-only (the 3 mark with its gradient)                      | Favicons, app icons, small UI        |

> **Naming reminder.** "Light" and "Dark" refer to the **logo's colour**, not the surface it sits on. The Light variant is light-coloured (white) and is used on dark surfaces. The Dark variant is dark-coloured (black) and is used on light surfaces. Match the variant to the **opposite** of its surface.

## The official logo gradient

The 3 mark uses a six-stop diagonal gradient. Direction is top-left to bottom-right at approximately 63°. This is **not** the same as the brand text gradient documented in `03-colour-system.md` — the logo gradient is wider, adding warm amber and yellow stops at the end.

| Stop | Position | Hex       | Name    |
| ---- | -------- | --------- | ------- |
| 1    | 0%       | `#1CC98C` | Mint    |
| 2    | 20.5%    | `#24CBDE` | Cyan    |
| 3    | 40%      | `#57A9F7` | Blue    |
| 4    | 60%      | `#BD52F9` | Purple  |
| 5    | 80%      | `#EBB347` | Amber   |
| 6    | 100%     | `#FFF845` | Yellow  |

```svg
<linearGradient id="threecolts-logo" x1="0" y1="5.6" x2="30.55" y2="65.37" gradientUnits="userSpaceOnUse">
  <stop offset="0"     stop-color="#1CC98C"/>
  <stop offset="0.205" stop-color="#24CBDE"/>
  <stop offset="0.4"   stop-color="#57A9F7"/>
  <stop offset="0.6"   stop-color="#BD52F9"/>
  <stop offset="0.8"   stop-color="#EBB347"/>
  <stop offset="1"     stop-color="#FFF845"/>
</linearGradient>
```

The wordmark itself is rendered in solid white or solid black depending on the surface — never with the gradient.

## Clear space

Maintain clear space equal to the **icon height** on all sides of the logo. Nothing — type, photography, edges, other UI — should encroach into this space.

## Minimum size

- Lockup (icon + wordmark): **20px** height minimum on digital, **15mm** on print. Below this, switch to the icon-only mark.
- Icon-only: **16px** minimum on digital, **8mm** on print.

## Usage rules — do

- Use **Colour · Light** as the default on dark backgrounds — this is the primary expression.
- Use **Colour · Dark** on white or light backgrounds (product pages, blog, docs).
- Use the **Mono** variants for single-colour reproduction (print, embroidery, fax).
- Maintain clear space equal to the icon height on all sides.
- Use the icon-only mark when the lockup would render below 20px height.
- Use the official 6-stop logo gradient — never substitute the 4-stop brand text gradient.

## Usage rules — don't

- Don't stretch, skew, or distort either element.
- Don't recolour the gradient mark with a flat colour, or change the gradient stops.
- Don't place the colour mark on a busy photograph without a contrast guard.
- Don't use a Light-coloured logo on a light surface, or a Dark-coloured logo on a dark surface.
- Don't add drop shadows, outlines, glows, or any other effects.
- Don't use the full lockup below 20px height — switch to the icon-only mark.

## When the logo is required

Every marketing canvas must include the Threecolts logo somewhere — always. There is no exception for "minimalist" social posts or "design-led" hero pieces. The mark is the anchor of the brand system.

In product UI, the logo appears in the top-left of the app shell and in the marketing footer; sub-views inherit it from the chrome.

## Missing artwork

The official pack does not yet include:

- SVG versions of the four full lockups (vector source for print and infinite scaling).
- Standalone icon-only PNG files at fixed sizes (16, 32, 64, 256, 512px).
- Favicon ICO and Apple touch icon.

Request these from Salo Creative — **hello@salo.uk**.
