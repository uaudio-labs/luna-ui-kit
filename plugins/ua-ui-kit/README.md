# ua-ui-kit

Styles for LUNA Add Ons and other HTML views, for coding agents. Use the **apply-style**
skill: it picks a style, resolves what the style inherits, and applies its guidance, design
tokens and patterns.

- `styles/web`: general web controls and LUNA's web compatibility policy (the root style).
- `styles/luna`: the standard LUNA look, layered on web.

Each style's `STYLE.md` opens with which topics it decides and which it inherits.

`styles/README.md` explains how styles layer. Each pattern's `tokens.css` is self-contained
(icons are data URIs): copy it next to the page and link it. The examples open from disk.

Use it alongside the `ua-luna-builder` plugin, which builds and connects Add Ons.
