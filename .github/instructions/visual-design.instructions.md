---
description: Preserve the site's handcrafted visual design when editing frontend files.
applyTo: '**/*.{html,css,js}'
---

# Visual design

- Treat this as a hand-designed static site, not a generic template. Before changing UI, inspect the relevant page and its existing styles, including the light and dark themes.
- Reuse the site's custom colors, typography, spacing, rounded surfaces, button shapes, and hover/focus states. The current visual language uses dark `#202020`, mint `#2fffa4`, Poppins, Source Code Pro, rounded content cards, and individually styled pill buttons.
- Do not add default-looking controls or change their layout to make implementation easier. Style every new or changed control to match the surrounding page and check it in the browser at desktop and mobile widths, in both themes when relevant.
- Preserve the author's wording, jokes, and detailed policy copy unless the user specifically asks to change them. In particular, keep the cookie notice's single “Mhm, nevermind” action and its centered pill styling; do not replace it with generic multi-button consent UI without asking.
- Example: extend the existing pill-button styles for a new action rather than leaving a browser-default button; keep existing copy intact while making only the smallest necessary factual correction.
