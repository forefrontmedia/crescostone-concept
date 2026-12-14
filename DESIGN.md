# Crescostone — DESIGN.md

Direction: **quiet architectural editorial.** The site should feel like an
architecture studio's portfolio that happens to pour concrete: lots of
space, big photographs, few colors, tight Swiss-grotesk headlines. It should
feel premium and calm rather than loud and industrial. The palette is
fully monochrome: no yellow (client feedback).

Why: v1 tried to impress with effects (spinning badge, ticker, mono
labels, uppercase everywhere, ten sections). It read as busy and
templated, and the small cards exposed the phone photos. A restrained
layout with fewer, larger, consistently graded images makes the same
photos look intentional.

## Color

| Token | Value | Role |
|---|---|---|
| `--bg` | `#F4F2EE` | Page background (warm cured concrete) |
| `--surface` | `#FBFAF8` | Raised areas: form, dialog |
| `--stone-200` | `#E3DFD8` | Dividers on light, input borders |
| `--stone-400` | `#A8A398` | Disabled text, quiet meta on dark |
| `--stone-600` | `#6B675F` | Secondary text (5.3:1 on bg) |
| `--ink` | `#1A1917` | Primary text, dark sections, primary buttons |
| `--ink-2` | `#262522` | Cards on dark sections |
| `--error` | `#B3261E` | Form errors |
| `--success` | `#2F6B3A` | Form confirmation |

No accent hue: emphasis comes from contrast (ink vs stone-400), scale and photography. Large dark
sections are used at most twice per page.

## Typography

**Fonts (Adobe Fonts kit `yoi6ajk`, domains caspersplayground-sudo.github.io + localhost):** Display = Neue Haas Grotesk Display (`neue-haas-grotesk-display`) 500, tracking -0.03 to -0.04em. Text/UI = Neue Haas Grotesk Text (`neue-haas-grotesk-text`) 400/500. One phrase per headline may be set in stone-400 for emphasis.

- Scale (px / line height): 88/0.95 · 64/1.0 · 44/1.05 · 28/1.2 · 20/1.5 · 17/1.6 (body) · 14/1.5 · 12/1.4 (labels).
- Labels: Text 500, 12px, letter-spacing .04em, sentence case. No all-caps headlines.
- Body measure: 60–70ch.

## Spacing

- 8px scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Section padding: 128px desktop, 80px mobile.
- Content width 1240px; text column max 640px; side gutter 20px mobile / 40px desktop.

## Shape & depth

- Radius: 2px (inputs, small media), 6px (buttons, images). Full-pill only for small tags.
- No shadows on content. One shadow for the dialog only.
- Hairline borders (1px `--stone-200`, or rgba white .12 on dark).

## Components

- **Primary button**: ink background, white text, 6px radius, 48px tall. Hover: lift to #000 plus arrow nudge. Focus: 2px ink ring (white on dark).
- **Light button**: white on dark sections. **Ghost button**: stone-400 hairline border.
- **Quiet button / link**: text with underline offset 4px; underline thickens on hover.
- **Inputs**: 48px, 2px radius, stone-200 border, ink border plus 1px ink ring on focus.
- **Nav**: light, transparent over bg, hairline on scroll. Phone number always visible on desktop.
- **Project feature**: large image (60% width) + text column with a spec list (label / value rows).
- **Service list**: rows rather than cards. Name in display 28px, one-line description, arrow. Hovering a row previews its photo.
- **Footer**: ink background, large display wordmark.

## Imagery & icons

- Only Crescostone's own job photos. Every photo gets the same grade
  (`filter: contrast(1.05) saturate(.88)`) and is cropped to 4:5, 3:2 or 16:9.
  No photo shows smaller than ~360px wide.
- Icons: inline 1.5px-stroke line icons (arrow, phone, plus), never emoji.
- Logo: the three-diamond mark redrawn as SVG; lower diamond in stone-400.

## Motion

- Fade/slide-up 16px on scroll, 600ms, once. Image hover zoom 1.03.
- Nothing spins, ticks or loops. All motion is disabled under `prefers-reduced-motion`.

## Dark mode

None. It's a single light theme with two intentional dark sections.
