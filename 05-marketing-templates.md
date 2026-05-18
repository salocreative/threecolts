# Threecolts — Marketing Templates

> Layout patterns for marketing assets in both dark and light modes, badge and CTA conventions, the AI briefing checklist, and example prompts. Load this alongside `03-colour-system.md` and `04-typography.md` for any asset work.

---

## Anatomy — dark editorial canvas (default)

The dark canvas is used for marketing campaigns, social cards, ads, webinar title cards, decks, and final slides. Every dark asset uses this anatomy:

| Element             | Notes                                                                       |
| ------------------- | --------------------------------------------------------------------------- |
| Logo                | Always present. Centred at top for square assets, top-left for landscape.   |
| Supporting title    | White, bold. Frames the topic.                                              |
| Hero headline       | Large, gradient. The primary message. One per canvas only.                  |
| Body text           | Muted grey (`#BFBFBF`), one line maximum on social.                          |
| Badge row           | Outlined category pill + solid teal status pill.                             |
| Metadata            | Date, time, location at base. `rgba(255,255,255,0.35)`.                      |
| CTA (when present)  | Pill button — solid teal `#2CCAC0` primary, translucent outlined secondary. |

Generous padding — keep 80–90px from canvas edge.

## Badge convention

Two pills, never interchanged:

- **Outlined pill** = category / type. Border `#434343` on dark, `#0F0F10 · 14%` on light. Text teal (`#2CCAC0` / `#1A9B92`).
- **Solid teal pill** = status / action. Background `#2CCAC0`. Text black.

---

## Anatomy — light marketing site hero (canonical)

The Threecolts marketing site uses a light hero layout for each product page. This is the canonical light-mode reference — match it whenever you produce a light-mode hero asset.

The pattern pairs a strong dark headline (with the gradient applied to its closing phrase) with a floating product evidence card to the right.

| Element             | Notes                                                                       |
| ------------------- | --------------------------------------------------------------------------- |
| Product mark + name | Small badge top-left to anchor the product context.                          |
| Headline            | Near-black `#0F0F10`, gradient applied to the closing phrase only.           |
| Body                | Soft black at 65% opacity, max 3 lines.                                      |
| Stat row            | Three big numbers in `#0F0F10`, small uppercase labels in `#0F0F10 · 45%`.  |
| Primary CTA         | Outlined dark pill (white fill, 1px `#0F0F10 · 14%` border, dark text).     |
| Secondary CTA       | Text link with arrow — bold, dark text.                                      |
| Evidence card       | Floating white card on the right, soft drop shadow, 16px corner radius.     |
| Card content        | Icon (in mint chip), short title, supporting copy, headline metric.         |

### Example (Margin Pro — actual marketing site)

> **They keep losing your inventory.**
> **We get back what you're owed.** [gradient on the second line]
>
> Marketplaces and shipping carriers owe you money for lost inventory and billing errors. Margin Pro by Threecolts automatically audits your accounts, files the claims, and claws back the cash you're owed.
>
> $1B+ Returned to margins · 45+ Claim scenarios · 24/7 Real-time monitoring
>
> **[ Get My Free Audit ]**  ·  See the gold standard in recovery →

The button is the outlined dark pill — not the solid teal — because on light backgrounds the brand opts for restraint. Use the solid near-black pill (`#0F0F10` bg, white text) only when high-emphasis is needed and the outlined treatment isn't strong enough.

---

## Template categories

The template library covers four content types. Each is available in dark and light variants, with an optional Threecolts branded background.

1. **Title card** — opening slide or primary promotional graphic. Session name, headline, badges, event metadata.
2. **Speakers** — introduces session speakers. Available with 2 or 3 speakers.
3. **Image + text** — content posts and product highlights. Image left, right, or top. Optional bulleted list.
4. **Final slide** — closing card for webinar decks. Optional branded background.

For light-mode product pages, the **hero** pattern above is the primary template; supporting templates (feature cards, stat blocks, testimonial cards) inherit the same surface treatment (white fill, soft shadow, 0.5px border).

---

## CTA convention — all buttons are pills

The pill button (`border-radius: 9999px`) is the **only valid button shape across the entire brand**. This applies to:

- Marketing assets and decks (where buttons appear as visual elements)
- Product UI (shadcn Button override — see `07-platform-ui.md`)
- Email CTAs
- Web body content

The shape never changes. The fill changes by mode (see `03-colour-system.md` for the full token list).

---

## AI briefing checklist — 12 rules

When using Claude or any AI tool to produce Threecolts marketing assets, apply these rules in every brief. Rules 1–2 are the mode/voice anchors; the rest follow regardless of dark or light context.

1. **Pick a mode and stay in it.** Dark mode (`#000000` background) is the default for editorial, social, webinar, and deck assets. Light mode (`#FFFFFF` background) is the default for product marketing pages, blog content, and documentation. Never mix on one canvas.
2. Use Inter throughout — Bold (700) for headlines, Regular (400) for body, Semi Bold (600) for labels.
3. Apply the gradient only to the single most important text element on the canvas — it works in both modes.
4. On dark: use solid teal (`#2CCAC0`) for the primary CTA. On light: switch to outlined dark pill (1px `#0F0F10` border, dark text) for the primary CTA, or solid near-black pill (`#0F0F10`) for high-emphasis.
5. **All buttons are pill-shaped.** Use a fully rounded radius (`border-radius: 9999px`). Never use rectangular or small-radius buttons.
6. Body text colour: muted grey (`#BFBFBF`) on dark, near-black at 65% opacity (`#0F0F10 · 65%`) on light. Never use pure white or pure black for body copy.
7. Include the Threecolts logo — always.
8. Badge convention: outlined pill (border `#434343` on dark, `#0F0F10 · 14%` on light; teal text) for categories; solid teal pill (black text) for status.
9. The teal accent darkens to `#1A9B92` on white backgrounds for AA contrast — never use `#2CCAC0` directly on white.
10. Keep canvas padding generous — 80–90px from edge.
11. Do not introduce colours outside the defined palette without explicit instruction.
12. Do not use the gradient as a background — text treatment only, in either mode.

---

## Example prompts that work well

These produce on-brand results when this context pack is loaded into a Claude Project.

- "Write a title card headline for a webinar session about Amazon inventory management. Use Threecolts brand voice — specific, outcome-focused."
- "Describe the correct badge treatment for a free webinar event card. What colour, what border style, what text colour?"
- "What's the correct colour for a SmartRepricer product label on a dark background? And what shade would I use for the tag background?"
- "Write three LinkedIn post variations promoting an upcoming agency session on profit recovery. Use the Threecolts brand personality."
- "I'm designing a light-mode product hero for Margin Pro. What's the layout, headline treatment, button style, and supporting card pattern?"
- "Give me the exact CSS for a Threecolts primary CTA button — both on a dark background and on a white background."
- "I have a blog article landing page on white. What text colours should I use for headlines, body, and metadata, and what's the correct teal value to use for inline links?"
