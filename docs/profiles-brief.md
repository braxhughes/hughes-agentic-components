# Profiles: planning brief

Status: planned, not started (2026-12-15). Linear project: "Brax Design System: Profiles". Made with `/impeccable shape profiles`. Product context is in `PRODUCT.md`; the current look is in `DESIGN.md`.

## 1. Job and audience

- Agents, developers who build with agents, and later designers who bring their own looks. Each should be able to say "use profile X" and get correct UI with no new API to learn.
- The visible surface is the gallery (Operate mode): people compare components across profiles and switches.

## 2. Outcome and proof

- Changing one attribute (`data-profile`) restyles every core component with nothing broken: no Brax values leaking through, AA contrast kept.
- An agent given a profile's DESIGN.md and tokens builds on-style UI with the same props it already knows.
- Proof: a second profile, deliberately far from Brax, passes in the gallery in every switch combination.

## 3. Direction: the format

| Piece | Decision |
|---|---|
| Profile | A folder `profiles/<name>/` with its source (Figma export or a hand-written token file), its own DESIGN.md and `design.json`, and any extra components |
| Contract | Every profile defines the same token names. The build fails if one is missing |
| Switches | Every profile fills all five switches (theme, accent, density, motion, expression) with its own values, including its own accent list |
| Picking | Apps install only the profiles they use, and switch live with `data-profile` on web or a profile setting in SwiftUI and Compose |
| Components | The core components (38 React components covering the 42 Figma ones) work in every profile through tokens only, with the same props. A profile can add extra components that only it ships |
| Brax | Moves to `profiles/brax/` and stays the default. Today's imports (`css/brax.css` and the rest, and the `@brax/tokens` registry item) keep working, so pinned apps like ade-spike don't break |

## 4. Cards for the first round

1. **STA-175: Profile format and contract.** Spec the folder layout, required tokens, accent fallback and naming. High tier: needs Brax's OK.
2. **STA-176: Multi-profile build.** `build.py` reads every profile and outputs web CSS, Tailwind, TypeScript, Swift and Kotlin. CI checks the contract.
3. **STA-177: Gallery profile switcher.** A Profile control and `?profile=` in the URL. CI screenshots cover each profile.
4. **STA-178: Core components review.** An Impeccable critique of the gallery, plus a review of the component set (gaps, overlaps, what agent apps really need), then fixes. Runs side by side with cards 1 and 2. Starting point: the detect results below.
5. **STA-179: Second profile.** Hand-written, deliberately far from Brax. Its look is chosen when it is built (Impeccable new-work). It stress-tests every component; whatever it breaks gets fixed in the core.
6. **STA-180: Agent docs.** README, `figma-map.json` and per-profile DESIGN.md explain how to pick and use a profile. DESIGN.md gets compacted into a map per profile here (doctor flagged it at 16 KB).

Native components run as their own track, side by side (STA-181). Later cards: STA-182, STA-183, STA-184. Later rounds: Figma import, screenshot or live-site import, going public (after profiles and native components are both done).

## 5. States and edge cases

- An accent a profile doesn't have falls back to that profile's first accent.
- Profiles can nest (a `data-profile` section inside another profile).
- Light, dark, compact density and reduced motion work in every profile.
- A profile missing a contract token fails the build.

## 6. Anti-goals

- No per-profile props or forked core components.
- No breaking change for apps pinned to v1.x.
- The Brax look stays. The core review fixes craft, it does not redesign.

## 7. Open decisions

- Version: 1.5.0 if fully backwards-compatible, 2.0.0 if not.
- Registry naming for profile extras (for example `@brax/<profile>-hero`).
- `CLAUDE.md` says the Figma file is the single source of truth. Rewrite to "each profile names its source"; Figma stays the source for the Brax profile.

## Baseline: Impeccable detect on the gallery (2026-12-15, v1.4.0 gallery)

Run on `npm run gallery` in light (20 findings); dark (18); and dark + canary + compact (18). Not fixed yet; they feed STA-178.

| Finding | Where | Note |
|---|---|---|
| Error text "Goal can't be empty." at 3.6:1 (light), 4.4:1 (dark) | Field error (`registry/brax/ui/field.tsx`) | Real component issue: below AA in both themes |
| Label "Max workers" at 4.0:1 (light) | A field or slider label in the gallery | Real issue: check which token it uses |
| Faded text: 3.0:1 light (#909291 on Mist), 4.1:1 dark (#707272 on Night), 3 spots each | Gallery page | Likely disabled or muted opacity. Disabled controls are exempt from WCAG contrast; check the rest |
| Side bar on a rounded box (x4) | `registry/brax/ui/alert.tsx` (2px left border, 10px radius) | Decide: keep as an intended choice, or use a tint or full border |
| Side stripe on a table row | `registry/brax/ui/table.tsx` (3px inset accent on the selected row) | Same decision as Alert |
| Icon tile above a heading | Empty State ("No tasks yet") | Common AI template shape. Review in the critique |
| Card inside card (about 12) | Gallery layout (`site/main.tsx`) | Gallery chrome, not components: demo cards inside section cards |
| Same 96px gap everywhere (46 of 46) | Gallery sections | Gallery rhythm, not components |
| Lines about 93 characters long | Gallery copy | Aim for under 80 |
| Inter is 58% of text | Brax profile fonts | Brand choice in PRODUCT.md and DESIGN.md; likely intended |
| Advisory: lone last words ("SelectItem.", "EmptyState.") | Gallery descriptions | Minor; `text-wrap: pretty` would fix |

Source-file detect (`npx impeccable detect registry/brax`) exits clean, but it only runs text pattern rules.
