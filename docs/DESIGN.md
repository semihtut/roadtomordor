# Design

Dark & gold, like the map. A storybook at night, not a fitness dashboard.

## Tokens (`app/globals.css`)

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#15120e` | page background |
| `--ink2` | `#1f1a14` | inputs, tracks |
| `--card` | `#2a231a` | cards |
| `--line` | `#3a3024` | borders |
| `--gold` / `--gold2` | `#e0bb62` / `#a8843a` | numbers, active, buttons, your marker on the map |
| `--parch` | `#f1e4c6` | main text |
| `--muted` | `#b3a58a` | secondary text |
| `--red` | `#c8432f` | danger |
| `--blue` | `#5b9be0` | Frodo & Sam |
| `--route-walked` | `#e8384f` | the walked road on the map (crimson; the map itself is full of gold lines) |
| `--route-rest` | `#f3ead2` | the road still ahead (dashed) |

Both route lines sit on a dark casing (`.road-casing`, `.walked-casing`) so they stay readable over the map.

## Type

- **Cormorant Garamond** (`--font-serif`): titles, place names, big numbers, italic stories.
- **Inter** (`--font-sans`): everything else.
- Both are loaded with `next/font/google`, latin + cyrillic.

## Layout

- Phone first: 390 × 844 reference. Safe areas via `env(safe-area-inset-*)`.
- Fixed bottom tab bar: Journey / Map / Journal / Settings.
- Cards: 16 px radius, 16 px padding, 16 px side margins.
- Uppercase small labels with letter spacing; numbers big, serif and gold.

## Screens

Reference screenshots: `npm run screens` (and `-- --lang ru`). Check both languages:
Russian strings run about 20–30% longer.
