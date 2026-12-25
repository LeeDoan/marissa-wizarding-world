# DESIGN.md — Wizarding World Family Park Tickets PWA

> **Project**: `marissa-wizarding-world` (Christmas 2026 Keepsake PWA)
> **Target Users**: Marissa, Peter & Family (mobile-first on iPhone/Android; also viewable on iPad/desktop)
> **Tech Stack**: Zero-build static HTML5, CSS3 Custom Properties, Vanilla ES6 JS, PWA (`manifest.json`, `sw.js`)
> **Selected Design System Pair**: **Apple HIG + Material Design 3 (M3)**

---

## 1. Layout & Grid Rules
- **Columns**: Single-column centered stack (`max-width: 460px`) on Compact/Medium (`< 840px`); 2-pane **Supporting Pane** grid (`1.15fr 0.85fr`, `max-width: 960px`) on Expanded+ (`≥ 840px`).
- **Gutters**: `16px` (`--space-4`) mobile, `24px` (`--space-6`) desktop.
- **Outer Margins**: `16px` (`--space-4`) compact (safe-area aware via `env(safe-area-inset-*)`), `32px` (`--space-8`) desktop.
- **Canonical Page Pattern**: Guided 3-stage progressive disclosure (Envelope → Hogwarts Letter + Family Portrait Slideshow → 3D Scratch-Off Park Tickets + Supporting Owl Post Pane).

## 2. Responsive Breakpoints (Material Design 3)
| Token | Width | Layout Behavior |
| :--- | :--- | :--- |
| `compact` | `< 600px` | Single-column stack, full-width cards, portrait-first |
| `medium` | `600px – 839px` | Centered `460px` stationery column |
| `expanded` | `≥ 840px` | 2-pane Supporting Pane on Stage 3 (Park Tickets left, Owl Post + Inserts right) |

## 3. Unified Spacing, Typography & Radius Tokens
*Zero arbitrary `px`/`rem` values outside these tokens:*

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--space-1` | `4px` | Tight inline gap, caption padding |
| `--space-2` | `8px` | Related element gap, chip/detail row spacing |
| `--space-3` | `12px` | Inner frame padding, grid gap |
| `--space-4` | `16px` | Standard card padding, mobile outer margin |
| `--space-6` | `24px` | Section gap, parchment padding, desktop gutter |
| `--space-8` | `32px` | Stage vertical rhythm |

- **Type Scale**:
  - `--text-xs`: `0.75rem` (`12px` — labels, captions, metadata)
  - `--text-sm`: `0.875rem` (`14px` — buttons, chips, secondary copy)
  - `--text-base`: `1rem` (`16px` — UI body, notes)
  - `--text-lg`: `1.125rem` (`18px` — parchment letter body)
  - `--text-xl`: `1.5rem` (`24px` — ticket headline)
  - `--text-2xl`: `1.875rem` (`30px` — calligraphic script names & signatures)
- **Border Radii**: `--radius-sm: 8px`, `--radius-md: 12px`, `--radius-lg: 16px`, `--radius-pill: 999px`
- **Minimum Touch Target**: `44 × 44px` (`min-height: 44px`) on all interactive controls (`button`, `a` buttons, close buttons, disclosure links).

## 4. Visual Hierarchy & Aesthetic
- **Unified Material Language**: Deep nocturnal emerald velvet (`#040E0B`), aged cream parchment (`#F4EBD0`), Slytherin emerald ink (`#1A472A`), and antique gold foil (`#BF953F` / `#FCF6BA`). Zero system emojis.
- **Progressive Disclosure**: Secondary details (*Crew Park Guide*, *Family Spellbook*) live in understated stationery insert links opening matching parchment/velvet modals.
