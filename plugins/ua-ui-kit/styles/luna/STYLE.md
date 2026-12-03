# LUNA style

The standard LUNA look, from the Add On designs: an Add On in this style should feel like part
of LUNA. It extends the [web style](../web/STYLE.md); the table below says which topics it
takes over and which stay with the web style.

<!-- generated:glance (npm run build-docs writes this from style.json; do not edit) -->
**Chain:** [web](../web/STYLE.md) → luna (this guide). Read the guides in that order.

| Topics | Decided by |
| --- | --- |
| look, layout | luna |
| compatibility | web |
| keyboard, accessibility, security, files, engine, lifecycle, verification | web, locked |

**Features:** the [web feature map](../web/compatibility.json), with **grid** (`css.properties.display.grid`, `css.properties.grid-template-columns`) admitted by luna for its patterns.
<!-- /generated:glance -->

## What this style overrides

Where this style and the web style disagree on look or layout, this style wins:

| Web style says | LUNA style does instead |
| --- | --- |
| Keep native control appearance unless there is a concrete need. | Style controls to the pattern: LUNA's surfaces, strokes, radii and colors from the tokens. |
| Relative font sizes. | Pixel type and geometry exactly as the pattern gives them (Helvetica Bold 11 px, 26 px rows, 4 px insets). Page zoom still scales them; do not scale them yourself. |
| Grid is excluded/unverified; start with wrapping flex. | Grid is **admitted** for this style's patterns (see `admits` in [style.json](style.json)): a list's header and rows share one grid so labels line up with their cells. Native verification in LUNA's web views is outstanding; flex still serves everything a pattern does not lay out as a grid. |
| Stack search and actions in a narrow panel. | Keep the pattern's structure (title, search, header, rows, footer); let the window and the pattern's resizable parts absorb the space as the pattern says. |
| An in-page title is the page's own business. | A LUNA window pattern draws its own title band and close control. In a `window` Add On LUNA already frames the page, so draw the band only when the pattern is a panel inside the page, not a second window frame. |

What does **not** change, even when the pattern's picture seems to say otherwise:

- Every control keeps an accessible name, its state (selected, pressed, disabled) and a
  visible focus indicator, drawn with the pattern's colors.
- A pointer-only interaction (a column divider drag) gets a keyboard path: a focusable
  separator with arrow keys. A drag ends on release, cancel or lost capture.
- Claim only the keys a widget handles; Escape and unrelated keys go on to LUNA. A listbox
  supports arrows and Home/End and exposes the selected option (`aria-activedescendant`).
- Untrusted names go in with `textContent`; the Add On rules (bindings, undo, secrets,
  files, musical time) are the web style's, unchanged.

The [list window example](examples/list-window.html) shows each of these in the LUNA look.

## Patterns

<!-- generated:patterns (npm run build-docs writes this from style.json; do not edit) -->
| Pattern | Guide | Tokens | Example |
| --- | --- | --- | --- |
| List window with columns | [GUIDE.md](patterns/list-window/GUIDE.md) | [tokens.css](patterns/list-window/tokens.css) (`--luna-list-*`) | [list-window-title-buttons.html](examples/list-window-title-buttons.html), [list-window-top-tools.html](examples/list-window-top-tools.html), [list-window.html](examples/list-window.html) |
<!-- /generated:patterns -->

When a page has a part a pattern covers, follow that pattern's guide. Copy its `tokens.css`
into the Add On, link it before your own styles, and style with its custom properties instead
of copying values (`background: var(--luna-list-color-list-body)`). Icons are tokens too (data
URIs), so the file needs nothing beside it. When a rule cannot be a token (alignment, resizing,
truncation), follow the rule as written; the example shows it working.

## Parts no pattern covers yet

Only the patterns above exist so far. For other parts of a LUNA-style page, reuse the colors,
type and strokes of the nearest pattern's tokens (the list window's surfaces, text colors,
11 px Helvetica Bold and 1 px `#111314` strokes) rather than inventing new values, and lay them out
with the web style's guidance. Do not present such a part as an official LUNA pattern; say in
your hand-back which parts had no pattern.
