# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page static marketing site for Aspheric.ai (pre-seed photonics company). The entire site lives in `index.html` — HTML, CSS, and JS are all inline in that one file. There is no build step, no package manager, no framework, no tests.

## Deployment

GitHub Pages, driven by `.github/workflows/deploy.yml`. Pushing to `main` uploads the repo root as the Pages artifact and deploys it. There is no preview/staging environment — `main` is production. To preview locally, open `index.html` directly or serve the directory (e.g. `python3 -m http.server`).

## Working in `index.html`

The file is ~1000 lines and structured as a hero followed by sectioned content (`#problem`, `#approach`, `#where`, `#next`, `#why-now`, `#company`, `#contact`). When editing:

- Brand color tokens and the full palette live in the `:root` CSS custom properties block near the top — change values there rather than hardcoding hex codes in section styles.
- Aspheric brand blue is `#2E75B6` (`--blue`). The favicon is an inline SVG data URI in `<head>`; if the brand mark changes, update that SVG too.
- Fonts are Space Grotesk + JetBrains Mono, loaded from Google Fonts. No icon font / no JS dependency.

## Copy & positioning

Site copy is deliberate pre-seed positioning ("programmable photonic computers", lithium niobate, computing at the speed of light). Treat marketing copy edits as content decisions — confirm with the user before rewriting headlines, taglines, or section framing rather than improving them unilaterally.

## Publishing rules (Seb, 2026-12-14)

The GitHub repo and the Pages site are public. Everything on `main` is published, including file source and history.

- Remote `forge-k4c` is a private Forgejo repo. Push working branches, drafts, strategy and decks there only.
- Remote `publish` is the only route to the public site. It accepts `main` only: `git push publish main`. Its Forgejo push mirror copies every branch to public GitHub, so never push any other branch to it.
- Never push directly to GitHub (the `github` remote has push disabled). The mirror overwrites GitHub with Forgejo's state.
- Unlisted pages (random URLs) hide nothing: their source is public in this repo. Put internal notes, supplier strategy and anything marked confidential in the private repo, or on the tailnet site, never here.
