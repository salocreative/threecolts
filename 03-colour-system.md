# Threecolts — Colour System

> The brand gradient, the dark and light palettes, all 12 product colours, and mode-switching rules. This is the most-loaded file in the context pack — most asset work pulls from here.

---

## The brand gradient

The gradient is Threecolts' most distinctive visual device. It runs **teal → cyan → blue → purple**, left to right, and is reserved exclusively for the most important text element on any given canvas. It is never used on backgrounds, borders, or decorative elements.

```css
background: linear-gradient(
  90deg,
  #2CCAC0 0%,
  #0CC2D2 27%,
  #57A9F7 53%,
  #C052FF 93%
);
```

> **Two related gradients.** The four stops above define the **brand text gradient** — used for emphasising one phrase on a canvas. The **logo mark** uses a separate six-stop gradient that extends through warm amber and yellow stops (mint → cyan → blue → purple → amber → yellow). The two are not interchangeable. See `02-logo-system.md` for the official mark gradient and `#1CC98C → #24CBDE → #57A9F7 → #BD52F9 → #EBB347 → #FFF845` stops.

### Gradient rules

- ✅ Apply to the single most important text element on a canvas.
- ✅ Use all four stops in the defined order — never reorder or truncate.
- ✅ Apply left-to-right direction on horizontal text.
- ✅ The gradient text treatment works on both light and dark backgrounds.
- ❌ Never use as a background fill.
- ❌ Never apply to more than one text element on the same canvas.
- ❌ Never approximate with a flat colour.
- ❌ Never add additional stops or change the colours.

---

## Dark mode — core UI palette

The brand's default. Marketing assets, editorial content, and primary expression all use this palette.

| Name        | Hex       | Role                                                   |
| ----------- | --------- | ------------------------------------------------------ |
| Black       | `#000000` | Primary background                                      |
| Near Black  | `#111111` | Section fills                                           |
| Surface     | `#1A1A1A` | Cards, panels                                           |
| Teal        | `#2CCAC0` | CTAs, accents, badges, eyebrows, links                  |
| UI Text     | `#434343` | Ghost borders, outlined badge stroke                    |
| Placeholder | `#BFBFBF` | Supporting and metadata text — never use pure white     |
| White       | `#FFFFFF` | Primary text on dark backgrounds                        |

---

## Light mode — core UI palette

Used on product marketing pages, documentation, blog content, and product UI. Backgrounds are white or near-white, text is near-black, and the teal accent darkens slightly to maintain WCAG AA contrast on white.

| Name        | Hex                       | Role                                                  |
| ----------- | ------------------------- | ----------------------------------------------------- |
| White       | `#FFFFFF`                 | Primary background                                     |
| Off White   | `#F7F7F8`                 | Section fills, page chrome                             |
| Surface 2   | `#F2F2F4`                 | Cards, hover states                                    |
| Near Black  | `#0F0F10`                 | Primary text, dark CTAs (primary button fill)          |
| Body        | `#0F0F10 · 65% opacity`   | Body copy — never pure black                            |
| Muted       | `#0F0F10 · 45% opacity`   | Supporting text, labels, captions                      |
| Teal Light  | `#1A9B92`                 | Brand accent on white — AA-contrast variant of teal    |

### When to use light mode

- Product UI (in-app screens, dashboards, settings).
- Web body content, documentation, blog articles.
- Contexts where the brand should feel approachable / understated.

### Cross-mode rules

- ✅ The gradient text treatment works on both — it remains the brand's signature device.
- ✅ Inter typography, weights, and the type scale are identical across modes.
- ✅ All product colours retain their full and shade values across modes.
- ✅ All buttons use the pill shape (`border-radius: 9999px`) regardless of mode.
- ❌ Never use the brand teal `#2CCAC0` on a white background — switch to `#1A9B92`.
- ❌ Never apply the gradient as a background fill on light mode.
- ❌ Never mix dark and light surfaces on the same canvas without intent.

---

## Button colours

The button shape is always a fully-rounded pill (`border-radius: 9999px`). The fill changes by mode.

### Dark mode

| Variant   | Background  | Text     | Notes                                |
| --------- | ----------- | -------- | ------------------------------------ |
| Primary   | `#2CCAC0`   | `#000`   | Teal pill with soft teal glow shadow |
| Secondary | `rgba(255,255,255,0.04)` translucent | `rgba(255,255,255,0.80)` | Outlined pill |

### Light mode

| Variant   | Background  | Text       | Notes                                |
| --------- | ----------- | ---------- | ------------------------------------ |
| Primary   | `#0F0F10`   | `#FFFFFF`  | Solid near-black pill, soft drop shadow |
| Outline   | `#FFFFFF`   | `#0F0F10`  | 1px `#0F0F10 · 14%` border — used as the medium-emphasis CTA on the marketing site (e.g. "Get My Free Audit") |
| Text link | transparent | `#0F0F10`  | Bold, with arrow — lowest emphasis    |

---

## Product colours

Each product has a **full colour** (used for logos, labels, and primary identification) and a **shade** (used for backgrounds, tag fills, and subtle UI highlights). Both values are stable across light and dark modes.

| Product            | Full      | Shade     |
| ------------------ | --------- | --------- |
| Tactical Arbitrage | `#FF6B3C` | `#FFEDE7` |
| Dataspark          | `#F97171` | `#FFE3E3` |
| ScoutIQ            | `#FB923C` | `#FFEEDC` |
| Scoutify           | `#FDBA74` | `#FEF3E7` |
| ScoutX             | `#FBC024` | `#FEF7D9` |
| InventoryLab       | `#BD52F9` | `#F9EFFF` |
| FeedbackWhiz       | `#34D399` | `#E0FBF3` |
| FeedbackWhiz Emails| `#10B981` | `#D1FAE5` |
| SmartRepricer      | `#22D3EE` | `#CFFAFE` |
| SellerRunning      | `#A78BFA` | `#EDE9FE` |
| Margin Pro         | `#2CCAC0` | `#E6FAF7` |
| Reseller Resources | `#94A3B8` | `#EEF2F6` |

> Note: confirm the full list and any updates with the Threecolts team — products are still being mapped in some places.

### Product colour rules

- Use the **full colour** for the product mark, name, and primary identification.
- Use the **shade** for tag backgrounds, badge fills, and subtle UI highlights.
- Never mix product colours unless deliberately showing the full suite.
- On dark backgrounds: shade swatches work as-is. On light backgrounds: the shade may need a slight darken (use Threecolts judgement; check contrast).

---

## Quick-reference CSS variables

```css
:root {
  /* Dark mode (default) */
  --background: #000000;
  --surface:    #1A1A1A;
  --foreground: #FFFFFF;
  --body:       #BFBFBF;
  --teal:       #2CCAC0;
  --gradient:   linear-gradient(90deg, #2CCAC0 0%, #0CC2D2 27%, #57A9F7 53%, #C052FF 93%);

  /* Light mode */
  --l-bg:       #FFFFFF;
  --l-surface:  #FFFFFF;
  --l-surface-2:#F2F2F4;
  --l-text:     #0F0F10;
  --l-body:     rgba(15,15,16,0.65);
  --l-muted:    rgba(15,15,16,0.45);
  --l-teal:     #1A9B92;

  /* Buttons */
  --btn-radius: 9999px;
}
```
