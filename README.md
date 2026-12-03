# LUNA ui-kit

The `ua-ui-kit` plugin for Claude Code and Codex: styles that coding agents apply to LUNA
Add Ons and other HTML views. A style is guidance plus design tokens and working examples;
styles layer, so one can take the look of another while keeping its behavior rules.

- **web**: general web controls: native controls, keyboard and focus, accessible names and
  states, portable layouts, overlays, rendering, security and files, and the web features
  LUNA's web views are known to support. The root style.
- **luna**: the standard LUNA look. Extends web and takes over look and layout; the rest
  stays with web.

The plugin's **apply-style** skill picks a style, resolves what it inherits, and applies its
guidance, tokens and patterns. Use it alongside the `ua-luna-builder` plugin from the
[LUNA Builder SDK](https://github.com/uaudio-labs/luna-builder-sdk), which builds and
connects Add Ons; this one styles them.

## Install

```bash
claude plugin marketplace add uaudio-labs/luna-ui-kit
claude plugin install ua-ui-kit@luna-ui-kit

codex plugin marketplace add uaudio-labs/luna-ui-kit
codex plugin add ua-ui-kit@luna-ui-kit
```

With both plugins installed, ask your agent to give an Add On the LUNA look; it uses
apply-style.

## Without an agent

Everything is plain files in [plugins/ua-ui-kit](plugins/ua-ui-kit):

- [styles/luna/STYLE.md](plugins/ua-ui-kit/styles/luna/STYLE.md): the LUNA look, and which
  rules it takes from the web style.
- [styles/web/STYLE.md](plugins/ua-ui-kit/styles/web/STYLE.md): the web style's rules for
  controls, keyboard, accessibility, layout and security.
- Each pattern folder, for example
  [styles/luna/patterns/list-window](plugins/ua-ui-kit/styles/luna/patterns/list-window),
  has a `GUIDE.md` and a self-contained `tokens.css`: copy the `tokens.css` next to your page
  and link it.
- [styles/luna/examples](plugins/ua-ui-kit/styles/luna/examples): working pages. They open
  from disk; [index.html](plugins/ua-ui-kit/index.html) lists every example (serve the
  folder, for example `python3 -m http.server 8765 --bind 127.0.0.1`, and open
  `http://127.0.0.1:8765/`).

## About this repository

This repository is published from Universal Audio's source and is overwritten on each
update, so pull requests can't be merged here. Please report problems as issues.

Licensed under the Apache License, Version 2.0 (see [LICENSE](LICENSE)); third-party
material is listed in [NOTICE](NOTICE).
