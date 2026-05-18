# Threecolts — Typography

> Inter across all weights, the type scale, hierarchy logic, and mode-aware text colours.

---

## The typeface

**Inter** is used exclusively across the Threecolts brand. No other typefaces — including for display, accent, or monospace UI use (Inter has tabular figures and works well as monospace via its own variant when needed).

Inter is available at `https://fonts.google.com/specimen/Inter`. The weights in active use are:

| Weight | Use case                                       |
| ------ | ---------------------------------------------- |
| 300 Light    | Reserved — not currently used in assets         |
| 400 Regular  | Body copy, long-form, paragraph text             |
| 600 Semi Bold| UI labels, button text, eyebrow / tag text       |
| 700 Bold     | All headlines, titles, hero text, stat numbers   |

## The type scale

The formal scale is being finalised (see `06-brand-gaps.md`). Current usage observed across the system:

| Role             | Size        | Weight | Line height |
| ---------------- | ----------- | ------ | ----------- |
| Hero (display)   | 56–72px      | 600/700 | 1.05         |
| Title            | 36–44px      | 700    | 1.2          |
| Section heading  | 24–28px      | 700    | 1.2          |
| Sub-heading      | 18px         | 600    | 1.3          |
| Body             | 15–18px      | 400    | 1.6–1.7      |
| UI label         | 13–14px      | 600    | 1.4          |
| Eyebrow / tag    | 10.5–11px    | 600    | 1.0          |
| Small / meta     | 11.5–12px    | 400    | 1.5          |

Letter spacing tightens at display sizes (`letter-spacing: -0.02em` at 32px+, `-0.025em` at 48px+) and widens for eyebrows (`letter-spacing: 0.14em` with uppercase).

---

## Hierarchy in practice — three-level structure

Marketing assets follow a consistent three-level hierarchy. The gradient always belongs to the most important line — **not the first**.

1. **Eyebrow** — small, teal (`#2CCAC0` on dark, `#1A9B92` on light), uppercase, wide tracked. Identifies content type or session label. Never the first thing the eye reads.
2. **Supporting title** — full-strength text colour (`#FFFFFF` on dark, `#0F0F10` on light), bold. Frames the topic or series name. Sets context for the headline.
3. **Hero headline** — large, gradient. This is the one element that gets the gradient treatment. One per canvas only.
4. **Body / supporting** — muted (`#BFBFBF` on dark, `#0F0F10 · 65%` on light), regular weight. Never competes with the headline.

---

## Mode-aware text colours

The Inter typeface, weights, and scale are identical in both modes. Only the colours change.

| Role             | Dark mode               | Light mode              |
| ---------------- | ----------------------- | ----------------------- |
| Hero headline    | `var(--gradient)`        | `var(--gradient)`        |
| Headline / Title | `#FFFFFF`                | `#0F0F10`                |
| Body             | `#BFBFBF`                | `#0F0F10 · 65%`          |
| Supporting / meta| `rgba(255,255,255,0.35)` | `#0F0F10 · 45%`          |
| Eyebrow / tag    | `#2CCAC0`                | `#1A9B92`                |
| Inline link      | `#2CCAC0`                | `#1A9B92`                |

Whenever you'd reach for `#FFFFFF` or `#BFBFBF` on dark, switch to `#0F0F10` or `#0F0F10 · 65%` on light. The teal accent darkens to `#1A9B92` on white for AA contrast.

---

## Do

- Use Inter exclusively — no other typefaces.
- Apply the gradient to a single headline only — it works in both modes.
- Use weight 700 for primary headings, 400 for body.
- Body copy is `#BFBFBF` on dark, `#0F0F10 · 65%` on light — never pure black or pure white.
- Use tight tracking (`−0.02em`) at large display sizes.
- Set line height at 1.4 for headings, 1.6–1.7 for body.
- Use uppercase + wide tracking for eyebrow labels only.

## Don't

- Don't introduce other typefaces — including for display or accent use.
- Don't apply the gradient to body copy or subheadings.
- Don't use pure white `#FFFFFF` or pure black `#000000` for body copy — both are too high-contrast and feel harsh.
- Don't use multiple weight variations within a single headline.
- Don't apply uppercase to anything other than eyebrows and tag labels.
- Don't centre body copy. Headlines may be centred in certain templates; body is always left-aligned.
