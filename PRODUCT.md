# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

## Users

- **Brax and his AI coding agents.** Brax builds his own apps (agent tools like ade-spike and lanes-app, plus school, personal and game projects) with Claude Code and other agents. The agents read this system to build UI that is consistent without Brax repeating himself.
- **Developers who build with AI agents.** They install the system into their own apps, pick a profile, and let their agents build in that style.
- **Collaborators** on shared projects with Brax.
- **UI designers who do not use AI agents.** They bring an existing UI or style and add it to the system, so coding agents can use their work far better than they could from screenshots or loose files.

## Product Purpose

One design system that agents can read and build from, across web, iOS and Android.

Today it holds one look: tokens for every platform, five mode switches (theme, accent, density, motion, expression) and 38 React components (covering the 42 Figma components) installable with shadcn, plus a `@brax/tokens` item, `llms.txt`, per-component docs and an agent skill. The goal is a system where whole looks can be added as **profiles**, so anyone can turn a large set of styles into something AI agents build from reliably.

Success means:
- An agent given a profile builds UI that matches it, with no raw values and no guessing.
- A designer can bring their UI in and get a working profile out.
- Every profile works the same way on all three platforms.

## Positioning

Most design systems are written for people and read by agents as an afterthought. This one is built for agents first: every token carries its web, SwiftUI and Compose name, every Figma component carries a `[code]` block and a `figma-map.json` entry, and component props mirror Figma properties exactly. The registry is self-contained and ships `llms.txt`, per-component docs and an agent skill. Profiles extend that machine-readable contract to any aesthetic, not just Brax's own.

## Operating Context

- Built and maintained mostly by AI agents under Brax's direction (Claude Code coordinator and workers, other model families as reviewers).
- Figma file `DrhKpTvm61wOCmS26pJDN4` is the source of truth for the current look. `scripts/build.py` turns its export into CSS, Tailwind v4, TypeScript, SwiftUI and Compose.
- Projects pin a release tag (`vX.Y.Z`). CI checks generated files, the packed npm package, Swift (macOS and iOS) and Compose on every push.
- The gallery (`npm run gallery`) shows every component in every mode.
- Agents reach the system through the Figma MCP, the shadcn registry, `figma-map.json` and the repo docs.

## Capabilities and Constraints

**Today**
- Tokens for web (CSS variables, Tailwind v4 theme, Motion timing), SwiftUI (`BraxTokens` Swift package) and Compose (`BraxTheme.kt`).
- Five switches: theme (light, dark), accent (orange, canary, racing-green, baby-blue), density (comfortable, compact), motion (precise, fluid), expression (tactile, expressive). Reduced motion zeroes durations and press scale.
- 38 React components (Tailwind v4, Base UI) as a shadcn registry, covering the 42 Figma components. Each depends on `@brax/tokens`, so installs are self-contained. Classes use Brax tokens only.
- Agent docs: `llms.txt`, `docs/components/`, and the `@brax/agent-skill` item.
- Native components are named in `figma-map.json` but not built yet.

**Terminology**
- **Switch:** one of the five mode axes inside a look.
- **Profile:** a whole look (color, type, radius, motion and more) that swaps in over the system. Some profiles may include components others do not. The current Brax look becomes the first profile.

**Decided (2026-12-15)**
- **Source of truth per profile:** each profile picks its own source, either a Figma file or a token file in the repo. The build turns either into the same outputs. Figma `DrhKpTvm61wOCmS26pJDN4` stays the source for the Brax profile.
- **Bringing a UI in without agents:** two ways, from a Figma file or from screenshots or a live site.
- **Order of work:** profiles and native SwiftUI and Compose components are built side by side, as separate cards.
- **Going public:** the repo stays private until both profiles and native components are done, then goes public. This is an exception to Brax's default that repos stay private.

**Open decisions**
- How a profile is stored and packaged, and how it relates to the five switches. To be settled in planning.

## Brand Commitments

- Name: Brax Design System. Install scope `@brax`.
- Docs use plain language, short sentences and no em dashes.
- Fonts: Geist, Geist Mono and Inter. Icons: Lucide (default) or Phosphor.

## Evidence on Hand

- `docs/Brax-Design-System-Decisions.pdf`: what was chosen and why.
- `figma/figma-map.json`: every component mapped to web, SwiftUI and Compose.
- `site/`: the component gallery, with CI screenshots in several modes.
- Real consumers: ade-spike (vendors the CSS and tokens), lanes-app.
- No outside users, testimonials or adoption numbers yet. Do not invent any.

## Product Principles

1. **Agents first.** Every decision should make the system easier for an agent to read and use correctly.
2. **One contract, many looks.** Components, props and token names stay stable; profiles change the look, not the API agents learn.
3. **Equal on every platform.** A token or profile is not done until it works on web, iOS and Android.
4. **Generated, never hand-edited.** Outputs come from a source through the build, and CI proves they match.
5. **Easy to bring work in.** Adding a profile should not require using AI agents.

## Accessibility & Inclusion

WCAG 2.2 AA in every profile, mode and accent: contrast, visible focus, full keyboard use, and reduced motion respected.
