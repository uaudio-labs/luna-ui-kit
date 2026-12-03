# List window with columns

Interface patterns / 01. The default pattern for resizable lists with independently
adjustable columns. Align Name, Value and Detail headers with their row text, and keep the
same insets as the window or columns change size.

Token names below are the CSS custom properties in [tokens.css](tokens.css): link it and use
`var(--luna-list-…)` instead of copying values. Icons are tokens too, as data URIs. A working,
interactive version is the [list window example](../../examples/list-window.html).

## Anatomy

The structure stays the same from window to window: rename the content, not the parts.

1. **Window chrome.** A centered title with the item count, e.g. `ITEMS (2)`, and a close
   control at the top right, 11 × 11 px (`--luna-list-icon-close`). Title band is 34 px
   (`--luna-list-size-title-height`). Tools for the whole list can sit in the band as
   [title band buttons](#title-band-buttons).
2. **Search.** A full-width field with only a magnifying glass, 16 × 16 px
   (`--luna-list-icon-search`). No placeholder or visible prompt. Keep the 4 px outer inset.
   A list with more tools puts search in the [top tools](#top-tools) instead, inside the list
   body.
3. **Column header.** Labels are left-aligned with their row text: Name at 40 px, Value and
   Detail at 12 px. The index header stays centered. 3 px top corners, square bottom corners,
   1 px inside stroke.
4. **Repeated rows.** 26 px rows with a fixed color chip before Name. Value and Detail text is
   left-aligned with 12 px left and 8 px right padding. The selected row is `#3D454B` across
   all columns, 26 px high, with no stroke.
5. **Tools footer** (optional, below the list). See [Tools footer](#tools-footer).

## Surfaces

| Part | Token | Value |
| --- | --- | --- |
| Window chrome | `--luna-list-color-window-chrome` | `#484C4F` |
| Search field | `--luna-list-color-search-field` | `#202224` |
| Column header | `--luna-list-color-column-header` | `#2B2D2F` |
| List body | `--luna-list-color-list-body` | `#1A1B1D` |
| Border / dividers | `--luna-list-color-border` | `#111314` |
| Selected row | `--luna-list-color-selected-row` | `#3D454B` |
| Current position | `--luna-list-color-current` | `#FFBB00` |

Text: title `#E5F5FF`, headers `#CBD3D8`, Name and Value `#F0F5F8`, index `#AEB8C0`,
Detail `#BAC3CA`. The current position, amber, marks where the playhead is: the
[top tools](#top-tools) readout and the Value of the item at the playhead.

## Geometry

| Rule | Value |
| --- | --- |
| Example size | 349 × 260 px (an example, not a fixed size) |
| Window | Resizable in width and height |
| Outer content inset | 4 px |
| Title / search height | 34 / 28 px |
| Search-to-list gap | 5 px |
| Header / data row | 27 / 26 px |
| Field and body radius | 3 px |
| Header corners | top 3 px, bottom 0 |
| Header stroke | 1 px inside |

## Type and columns

- Helvetica Bold (700), 11 px for the title, headers and row values: the face LUNA draws
  its own interface in. It ships with macOS; on Windows, which has no Helvetica, Arial stands
  in (`Helvetica, Arial, sans-serif`). Add Ons need not bundle a font.
- Example widths: index 30, Name 150, Value 80, Detail 81 px.
- The index column is fixed at 30 px; Name fills the remaining width (min 80 px); Value and
  Detail resize independently (min 40 px).
- Single-line text everywhere; truncate with an ellipsis instead of wrapping.

## Color chip

- Fill 14 × 14 px; 1 px outside stroke in `#111314`; 16 × 16 px overall. Square corners.
- Use the item's assigned color, not a fixed hue (the examples are `#5B1F31` and `#1D3517`).
- 12 px visible left inset in the Name column and a 12 px gap to the text, which gives the
  40 px Name text and header inset. Measure from the visible outside border.
- Center it vertically in the 26 px row (5 px clear above and below). Its size stays fixed as
  Name grows.

## Usage

- Use it when every item shares the same attributes.
- Rename the columns for the task: markers, files, cues or assets.
- Keep the order title, search (or top tools), header, rows.
- Left-align data headers; keep the index column centered.

## Resizing and list behavior

- The window resizes in width and height; search fills the width. With
  [top tools](#top-tools), only the add cluster and search grow.
- Value and Detail columns resize wider or narrower. Each column label and its cells always
  share one width.
- Name absorbs the remaining space; metadata stays on the right.
- Height changes the list space, never the 26 px row rhythm.
- Headers stay visible; overflowing rows scroll.

## Title band buttons

Buttons that act on the whole list (step to the previous or next item, add an item, help)
can sit in the title band. The band is the lighter window chrome, so they are dark buttons
drawn like the search field, never the tools footer's blue action fill: that fill marks an
action on the selected item, below the list.

| Rule | Token | Value |
| --- | --- | --- |
| Fill | `--luna-list-title-button-fill` | `#202224` |
| Fill under the pointer | `--luna-list-title-button-fill-hover` | `#2B2D2F` |
| Stroke and cluster dividers | `--luna-list-title-button-border` | `#111314`, 1 px |
| Glyphs and labels | `--luna-list-title-button-text` | `#CBD3D8` |
| Glyphs and labels under the pointer | `--luna-list-title-button-text-hover` | `#F0F5F8` |
| Height | `--luna-list-title-button-height` | 24 px, including the stroke |
| Corner radius | `--luna-list-title-button-radius` | 3 px, outer corners only |
| Label padding | `--luna-list-title-button-padding` | 8 px left and right |
| Glyph size | `--luna-list-title-button-glyph` | 10 px |
| Glyph to label | `--luna-list-title-button-label-gap` | 6 px |
| Between clusters | `--luna-list-title-button-gap` | 4 px |

- **Cluster related buttons.** Previous, add and next form one cluster: the buttons touch,
  share one 1 px divider, and only the cluster's outer corners are rounded. No button in it is
  highlighted; add looks like its neighbors.
- **Icon buttons are square** (24 × 24 px): the previous and next arrows, help (`?`).
- **A labeled button** shows a glyph and an uppercase label (`+ MARKER`). In a narrow window
  the label hides and the glyph stays, so the band never clips.
- Right-align the buttons in the band, 4 px from the window edge, centered vertically. The
  title moves to the left to make room.
- Every button has an accessible name (its label, or `aria-label` for a glyph), a cluster is a
  `group` with a name, and a disabled button is `disabled` and drawn at 40% opacity.

## Top tools

A list with more than search (stepping through items, adding one, a position readout, view
toggles, a menu) puts its tools in two rows at the top of the list body, above the column
header. The tools sit on the dark list body, so they are fields on a dark background, and the
previous / add / next cluster is light: the one primary control.

```
[ ◀ |         + MARKER         | ▶ ]  [ 2|1|000 ]  [ ? ]
[ search                    ]  [BARS|TIME] [POS|A-Z]  [•••]
```

| Rule | Token | Value |
| --- | --- | --- |
| Inset from the list body's edge | `--luna-list-tools-inset` | 9 px left, top and right |
| Second row to the column header | `--luna-list-tools-header-gap` | 8 px |
| Between controls and rows | `--luna-list-tools-gap` | 4 px |
| Control height | `--luna-list-tools-height` | 28 px, including the stroke; icon buttons are square |
| Readout and toggle width | `--luna-list-tools-fixed-width` | 78 px |
| Corner radius | `--luna-list-tools-radius` | 3 px |
| Field fill (search, readout, toggles, icon buttons) | `--luna-list-tools-field` | `#2C2E31` |
| Stroke | `--luna-list-color-border` | `#111314`, 1 px inside |
| Labels and glyphs | `--luna-list-tools-text` | white at 80% |
| Labels and glyphs under the pointer | `--luna-list-tools-text-hover` | `#FFFFFF` |
| Label weight | `--luna-list-tools-font-weight` | Helvetica Bold (700) |
| Chosen toggle segment | `--luna-list-tools-toggle-selected` | `#39475C` |
| Toggle edge to segments | `--luna-list-tools-toggle-inset` | 3 px; segments 22 px high |
| Segment radius | `--luna-list-tools-toggle-radius` | 2 px |
| Toggle label size | `--luna-list-tools-toggle-font-size` | 10 px, all capitals |
| Cluster fill | `--luna-list-tools-primary-fill` | `#C3C4C6` |
| Cluster fill under the pointer | `--luna-list-tools-primary-fill-hover` | `#D5D6D8` |
| Cluster glyphs and label | `--luna-list-tools-primary-text` | black at 80% |
| Disabled cluster glyphs and label | `--luna-list-tools-primary-text-disabled` | black at 40% |
| Plus / arrow glyphs | `--luna-list-tools-plus-glyph` / `--luna-list-tools-arrow-glyph` | 12 / 10 px |
| Plus to label | `--luna-list-tools-label-gap` | 7 px |
| Readout text | `--luna-list-color-current` | `#FFBB00`, Helvetica Bold |

- **Two rows, one grid.** Columns are *grow*, 78, 78 and 28 px. The first row is the cluster
  (spanning the first two columns), the readout and help (`?`); the second is search, two
  toggles and the menu (`•••`). Right edges line up from row to row.
- **Only the cluster and search grow.** As the window widens or narrows, the readout, toggles
  and icon buttons keep their width; the add button and search take the difference, equally.
  Search never gets narrower than it is tall: at its smallest it is a 28 × 28 square with the
  usual rounded corners and the magnifying glass centered.
- **The cluster.** Previous (28 × 28), add (fills the rest, `+` and an uppercase label,
  centered) and next (28 × 28) touch and share 1 px dividers; only the outer corners are
  rounded. In a narrow window the label hides and the `+` stays.
- **One stroke per line.** Draw the outline and both dividers once, from the cluster: give it
  the stroke color as its background, 1 px padding and 1 px gaps between the buttons, and give
  the buttons no borders. Separate strokes that overlap round to different pixels at some
  widths and zoom levels and look doubled, and buttons that must stretch to fill a flex row
  come out short in some engines. Grid cells fill the row in every engine.
- **Disabled cluster buttons** keep the cluster fill; only the glyph and label dim, to black
  at 40%. The button is still `disabled`. Previous and next are disabled when there is no item
  before or after the current position, not only when the list is empty.
- **Search takes the row while you type in a narrow window** (420 px or less). While search
  has focus it spans the whole second row and the toggles and menu step aside; they return
  when focus leaves search.
- **Previous and next select the item they land on**, as clicking its row would, and scroll it
  into view.
- **The readout** shows the playhead position in the list's chosen format (bars or time), in
  the current-position amber. It is not a live region: it changes during playback.
- **Two-way toggles** (Bars / Time, Pos / A-Z) are a field holding two equal segments; the chosen
  one is filled. Each segment is a button with `aria-pressed`, and the toggle is a named group.
- Every button has an accessible name, the tools are a named `group`, a disabled button is
  `disabled` and drawn at 40% opacity, and a panel a button opens (help) sits between the tools
  and the column header, with the button's `aria-expanded` set.
- With top tools, the column header has a stroke above and below and spans the list body.

## Tools footer

An optional panel under the list for editing the selected item. It is a reusable pattern, not
a fixed set of marker-specific fields. Background is the list body (`#1A1B1D`).

1. **Selected-item heading.** A 27 px band in the column-header style, with the heading
   centered in white.
2. **Text fields** (name, location, comment, ...). Label column 73 px; field `#2C2E31`, 28 px
   high, 3 px radius, 1 px `#111314` stroke. Labels are Helvetica Bold 11 px, white at 80%. A
   comment is a 28 px field too; it can grow taller if the person drags it.
3. **Optional custom color selection.** Show it only when color is relevant. 24 px swatches
   with a 1 px black stroke drawn outside the fill (white for the selected one), 30 px apart,
   left-aligned with the fields and wrapping. The 16 palette colors are
   `--luna-list-footer-palette-01`…`16`.
4. **Optional steppers** (a nudge: − / unit / +). A dark cluster, 28 px high, built like the top
   tools' add cluster: one background in the stroke color draws the 1 px outline and dividers,
   and the parts are the field color (`--luna-list-tools-field`). The buttons are square; the
   minus and plus are 10 px bars, 2 px thick, in `--luna-list-footer-stepper-glyph`. The unit
   menu is 60 px wide with its value centered in capitals and no native chrome; a 6 px right
   triangle in its lower-right corner, 2 px from the edges, marks it as a menu. It opens the
   page's own menu, never the system's popup: the column header's surface (`#2B2D2F`), a 1 px
   `#111314` stroke and 3 px radius, 4 px padding, 26 px items, the current unit checked
   (`✓`) and focused, the hovered or focused item in the selected row's color, no dividers.
   The same menu serves the list's other menus, such as a "More" menu. Dark, because it
   adjusts a value; the blue fill is for actions.
5. **Actions on the current selection.** Buttons, 28 px high, `#375468` with a 1 px inside
   `#557083` stroke and 2 px radius, wrapping with 6 px row and 4 px column gaps as the width
   shrinks. Disable them when nothing is selected.

| Spacing | Token | Value |
| --- | --- | --- |
| Body edge to the labels, and fields to the right edge | `--luna-list-footer-inset` | 9 px |
| Label column | `--luna-list-footer-label-column` | 73 px |
| Label column to the field | `--luna-list-footer-label-gap` | 16 px |
| Heading to the first row | `--luna-list-footer-heading-gap` | 8 px |
| Between text field rows | `--luna-list-footer-row-gap` | 4 px |
| Around the colors, steppers and actions: from the fields, between each other, to the bottom | `--luna-list-footer-section-gap` | 8 px |
| Stepper unit menu / glyphs / indicator | `--luna-list-footer-stepper-unit-width` / `-stepper-glyph-size` / `-stepper-indicator` | 60 / 10 / 6 px |
| Swatch fill / pitch | `--luna-list-footer-swatch-size` / `--luna-list-footer-swatch-gap` | 24 px fill / 6 px between fills (30 px pitch) |

The footer hugs its content. Reserve its full height below the list as its rows wrap.

## Reuse

Reuse the pattern and resize the right layer: the window resizes as a whole, the Value and
Detail columns resize individually, and Name fills what is left. Keep headers aligned with
their row text and keep the documented insets.
