# Design Brief

## Direction

Smart Supply Chains Platform — Terminal Industries–inspired brutalist minimalism with stark near-black background, bold white typography, and restrained platinum accents. Premium, architectural editorial feel emphasizing maximum white space and cinematic depth through composition rather than effects.

## Tone

Industrial intelligence platform — serious, refined, restrained. Minimal decoration, maximum clarity. Inspired by terminal-industries.com with clean lines, generous spacing, and deliberate use of typography weight for hierarchy.

## Differentiation

Stark contrast between near-black backgrounds and bold white text creates cinematic sections; muted platinum accents appear only on interactive elements and data highlights; clean borders replace glow effects for premium restraint.

## Color Palette

| Token      | OKLCH            | Role                              |
| ---------- | ---------------- | --------------------------------- |
| background | 0.08 0.02 255    | Near-black #0f0f0f, stark         |
| foreground | 0.95 0.005 255   | Stark white, high contrast        |
| card       | 0.12 0.02 255    | Elevated surface, minimal depth   |
| primary    | 0.88 0.01 255    | Muted platinum accent, restrained |
| accent     | 0.88 0.01 255    | Highlights, active states only    |
| muted      | 0.16 0.02 255    | Secondary backgrounds             |
| destructive| 0.62 0.24 22     | Warning/error states, red         |
| border     | 0.20 0.02 255    | Clean dividers, subtle            |
| chart-1    | 0.88 0.01 255    | Primary data series (platinum)    |
| chart-2    | 0.65 0.22 280    | Secondary data (violet)           |
| chart-3    | 0.6 0.20 350     | Tertiary data (pink)              |

## Typography

- Display: Space Grotesk — bold, geometric, industrial; headers 5xl–7xl with letter-spacing
- Body: Satoshi — clean geometric sans-serif; responsive sizing 14–16px with 1.7–1.8 line-height
- Mono: JetBrains Mono — terminal-style; data, timestamps, technical labels
- Hero: 6xl–7xl font-bold tracking-terminal, Satoshi body at 15–16px line-height 1.8

## Elevation & Depth

Minimal shadows; clean borders create structure. Depth achieved through layering, composition, and generous white space rather than visual effects. Interactive elements signal via border color changes and text weight, not glow.

## Structural Zones

| Zone    | Treatment                                 | Border              | Notes                                              |
| ------- | ----------------------------------------- | ------------------- | -------------------------------------------------- |
| Header  | card bg with subtle underline border      | border-b, neutral   | Sticky, navigation, logo + profile                |
| Content | full-bleed hero, alternating card layers  | —                   | 48px horizontal padding desktop, 32–64px vertical |
| Cards   | bg-card with clean border, no blur        | border subtle       | KPI, data, alerts; subtle border on interaction   |
| Footer  | muted background with top border          | border-t, neutral   | Links, copyright, minimal density                 |

## Spacing & Rhythm

Base 8px: 32–48px horizontal padding (desktop), 20px mobile; sections 64px vertical; cards 24px gap; generous breathing room around KPI metrics; full-bleed hero sections for dramatic impact.

## Component Patterns

- Buttons: platinum primary (on muted bg), sharp corners or minimal radius; secondary outline with border; destructive red
- Cards: clean border, no blur; hover state: subtle border color lift
- Badges: muted bg with dark text, 4px radius, no shadow
- KPI: large number (text-3xl bold), metric label below; card bg subtle
- Table: minimal borders, high contrast text, clean rows

## Motion

- Entrance: fade-in 300ms ease-out, cascade delay for card groups
- Hover: subtle border lift 200ms, no glow
- Decorative: reduced opacity pulse (shimmer 2s) on loading; border pulse (critical alerts)
- Scroll: smooth 300ms transitions, Motion.div for route changes

## Constraints

- Zero glow or neon effects; use clean borders only
- All text semantic tokens (foreground, muted-foreground); no raw hex
- Platinum accent limited to interactive states, highlights, data emphasis
- Card borders use neutral palette, no colors
- Maximum 2 font families; favor bold weights for hierarchy
- No rounded corners >8px except buttons; prefer sharp industrial aesthetic
- White space is design material — sections breathe

## Signature Detail

Stark white text on near-black with platinum accents creates premium, theatrical presence. Cinematic sections achieved through composition and spacing, not decoration — inspired by Terminal Industries' architectural restraint.

