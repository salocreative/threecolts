# Threecolts — Platform UI

> shadcn/ui token mappings for both dark and light modes, the Lucide icon library, button and badge conventions, and the pill button rule. Load alongside `03-colour-system.md` and `04-typography.md` for any product UI work.

---

## Framework

All new Threecolts product UI uses **shadcn/ui** on top of Tailwind. Products are migrating progressively — new features and UI work should follow these conventions regardless of where each product currently sits in the migration. Confirm the latest migration status with the Threecolts team.

## Icon library

All icons in platform UI use **Lucide** (`https://lucide.dev`). No other icon libraries should be introduced. Do not use emoji as UI icons. Do not use custom SVGs unless there is no Lucide equivalent.

### Icon size conventions

| Context             | Tailwind class | px  | Notes                            |
| ------------------- | -------------- | --- | -------------------------------- |
| Inline / text       | `size-4`       | 16  | Inside buttons, list items, labels |
| Default UI          | `size-5`       | 20  | Toolbars, side nav, controls      |
| Section / heading   | `size-6`       | 24  | Card headers, dialog titles       |
| Large display       | `size-8`       | 32  | Empty states, marketing-style UI  |

### Icon colour rules

- Default UI icons: `text-muted-foreground`
- Active or primary action: `text-primary`
- Destructive actions: `text-destructive`
- On filled dark surfaces: `text-foreground`
- Disabled state: `text-muted-foreground opacity-40`

### Icon usage rules

- Import only the icons you use — no wildcard imports.
- Size icons using Tailwind size classes, not inline styles.
- Do not use any other icon library alongside Lucide.
- Do not use emoji as UI icons.
- Do not use custom SVGs for icons — find the Lucide equivalent.

---

## shadcn CSS variables — dark mode (default app shell)

Add to `globals.css` under `.dark` (or `:root` if the app is dark-by-default):

```css
/* Base */
--background: 0 0% 0%;             /* #000000 */
--foreground: 0 0% 100%;           /* #FFFFFF */

/* Surfaces */
--card: 0 0% 6.7%;                 /* #111111 */
--card-foreground: 0 0% 100%;
--popover: 0 0% 10.2%;             /* #1A1A1A */
--popover-foreground: 0 0% 100%;

/* Primary — teal */
--primary: 177 63% 48%;            /* #2CCAC0 */
--primary-foreground: 0 0% 0%;     /* #000000 */

/* Secondary */
--secondary: 0 0% 10.2%;           /* #1A1A1A */
--secondary-foreground: 0 0% 100%;

/* Muted */
--muted: 0 0% 10.2%;
--muted-foreground: 0 0% 74.9%;    /* #BFBFBF */

/* Accent — use gradient utility class, not this token, for brand accent */
--accent: 0 0% 10.2%;
--accent-foreground: 0 0% 100%;

/* Destructive — Dataspark red */
--destructive: 0 63% 71%;          /* #F97171 */
--destructive-foreground: 0 0% 100%;

/* Borders, inputs, focus */
--border: 0 0% 26.3%;              /* #434343 */
--input: 0 0% 26.3%;
--ring: 177 63% 48%;               /* #2CCAC0 — matches primary */

/* Radius */
--radius: 0.5rem;                   /* 8px — cards, inputs */
--button-radius: 9999px;            /* Override for Button — Threecolts pills */
```

---

## shadcn CSS variables — light mode (product marketing, blog, docs)

Add to `globals.css` under `.light` or `:root`:

```css
/* Base */
--background: 0 0% 100%;           /* #FFFFFF */
--foreground: 240 4% 6%;           /* #0F0F10 */

/* Surfaces */
--card: 0 0% 100%;
--card-foreground: 240 4% 6%;
--popover: 0 0% 100%;
--popover-foreground: 240 4% 6%;

/* Primary — near-black pill button */
--primary: 240 4% 6%;              /* #0F0F10 */
--primary-foreground: 0 0% 100%;

/* Secondary — soft grey fill */
--secondary: 240 7% 95%;           /* #F2F2F4 */
--secondary-foreground: 240 4% 6%;

/* Muted */
--muted: 240 7% 95%;
--muted-foreground: 240 5% 35%;    /* ~#0F0F10 · 65% */

/* Accent — teal darkened for AA contrast on white */
--accent: 175 71% 36%;             /* #1A9B92 */
--accent-foreground: 0 0% 100%;

/* Destructive */
--destructive: 0 63% 60%;
--destructive-foreground: 0 0% 100%;

/* Borders, inputs, focus */
--border: 240 6% 90%;              /* rgba(0,0,0,0.08) */
--input: 240 6% 90%;
--ring: 175 71% 36%;               /* #1A9B92 — matches accent */

/* Radius — same on both modes */
--radius: 0.5rem;
--button-radius: 9999px;
```

---

## The gradient (utility class, not a token)

The brand gradient cannot live in a CSS variable cleanly. Add as a utility class in `globals.css`:

```css
.brand-gradient-text {
  background: linear-gradient(
    90deg,
    #2CCAC0 0%, #0CC2D2 27%, #57A9F7 53%, #C052FF 93%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

Use `.brand-gradient-text` for hero headings and dashboard stats only — never on body copy or more than one element per view. It works on both dark and light modes.

---

## Component conventions

### Button — pill, always

**All Threecolts buttons are pill-shaped** — set the shadcn Button radius to `9999px` (or apply a `rounded-full` utility) globally. The pill applies in both dark and light modes. Override shadcn's default `--radius` for buttons specifically — `--radius` stays at `0.5rem` for cards, inputs, dialogs.

Variants:

| Variant       | Dark fill                  | Light fill                                | Use case                                |
| ------------- | -------------------------- | ----------------------------------------- | --------------------------------------- |
| `default`     | `#2CCAC0` bg, `#000` text  | `#0F0F10` bg, `#FFF` text                 | Primary action — only one per view      |
| `secondary`   | `#1A1A1A` bg, white text   | `#FFF` bg, 1px `#0F0F10·14%` border, dark text | Medium-emphasis CTA — used as the primary on the marketing site |
| `ghost`       | transparent, muted text    | transparent, muted text                   | Tertiary / inline action                |
| `destructive` | `#F97171` bg, white text   | `#E36A6A` bg, white text                  | Delete, remove, cancel-with-consequences|

Labels should be short, verb-led, and action-oriented. "Get started" not "Click here to begin".

### Badge

| Variant   | Use case                                             |
| --------- | ---------------------------------------------------- |
| `primary` | Active status, "Live", "New"                          |
| `outline` | Product labels, category tags                         |
| `secondary` | Draft, pending, neutral states                       |

### Card

Dark card: `bg-card border-border` — `#111111` fill, `#434343` border. Light card: `bg-white border-border` — `#FFFFFF` fill, `rgba(0,0,0,0.08)` border, soft drop shadow (matches the marketing site's product evidence card).

### Marketing vs Platform UI

The brand colours are the same across both contexts. How they're applied is different:

- **Marketing**: high contrast, gradient hero text, generous padding, dark editorial default.
- **Platform UI**: muted backgrounds, single gradient utility, tighter padding, dark or light based on product context.

Do not apply marketing asset conventions (e.g. the gradient on body copy) directly to platform UI.
