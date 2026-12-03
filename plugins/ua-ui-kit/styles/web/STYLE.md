# Web style

General web controls for LUNA Add Ons and other HTML views: native controls, keyboard and
focus, accessible names and states, portable layouts, overlays, rendering, security and
files. This is the root style: it decides every topic, and a style that extends it (such as
[LUNA](../luna/STYLE.md)) may change the topics it does not lock, but never the locked ones.

<!-- generated:glance (npm run build-docs writes this from style.json; do not edit) -->
**Chain:** web, the root style.

| Topics | Decided by |
| --- | --- |
| look, layout, compatibility | web |
| keyboard, accessibility, security, files, engine, lifecycle, verification | web, locked |

**Features:** the [feature map](compatibility.json); this chain admits nothing beyond it.
<!-- /generated:glance -->

Choose web primitives from the [compatibility policy](COMPATIBILITY.md) and its
[feature map](compatibility.json); unverified features must not become dependencies. No
upstream CLI, network service or UI component library is required.

Each section starts with rules for any HTML view. **In a LUNA Add On** paragraphs add the
LUNA Builder SDK's contracts; they apply whenever the page uses `@uaudio/luna-builder-sdk`,
and they take precedence over generic web advice. The SDK documents named here
(QUICKSTART, MANIFEST, FILES, FILES-GUIDE, CLIPS) are in its `docs/` folder, which the
`ua-luna-builder` plugin also carries.

## Controls

Prefer a labeled native range for a continuous value, a checkbox for a setting, and a
button with `aria-pressed` for a toggle such as mute/solo. Give every icon-only control a
meaningful name; keep that name stable as its pressed state changes. Show units in ordinary
text and use `aria-valuetext` for a range's formatted value. Do not announce high-rate
meters through a live region. A color or tooltip alone is not a state or a label.

Keep native appearance unless there is a concrete need to style it (or a style that
extends this one decides the look). `accent-color` may be ignored with no loss of
operation. Preserve a visible `:focus` outline. The upstream slider's typed `attr()`,
`progress()`, anchors, tick marks and vertical writing-mode do not follow from admission of
a basic range. Start with a horizontal native slider.

**In a LUNA Add On:**

```js
const bindings = new Luna.Bindings();
input.type = 'range';
input.min = '0'; input.max = '1000'; input.step = '1';
input.setAttribute('aria-label', 'Vocal gain');
Luna.bindRange(input, track.gain, { bindings, onError: showError });
const renderValue = () => {
  const value = track.gain.display.value ?? '';
  readout.textContent = value;
  input.setAttribute('aria-valuetext', value);
};
bindings.on(track.gain.display, renderValue);
renderValue();
```

`bindRange` owns normalized writes, pointer/keyboard edits, touch bracketing, external
updates, rejection recovery and default reset. Do not add a second input handler that
writes the same control. Do not set the range value from a parallel subscription during
a drag. Use `bindDrag` for an existing custom knob; add an equivalent keyboard path and
accessible value. Use `bindGesture` only when implementing your own pointer interaction.
Keep one touch/release pair per intended edit, including cancellation, lost capture, blur
and disposal. Reset with `resetToDefault()`, not a guessed numeric default. Click writes
through the SDK control are already bracketed. See QUICKSTART's **Touch** contract.

Collect view subscriptions and bindings in `Luna.Bindings`; defer structural rebuilds via
`bindings.whenIdle(render)`. Check session identity and `bindings.busy` again after awaiting
loads. A fresh session disposes old bindings; never let an old async result rebuild the
new session's page. Prefer updating a node in place when only its value or label changed.
The SDK's `examples/mixer.html` and the scaffold's mute/solo rows show these together.

## Keyboard

Do not install a global preventDefault or stopPropagation handler. Claim a key only after
handling it in the relevant widget, and ignore unrelated modifiers and text-entry fields.
Keep native range keyboard behavior. Keep Enter's native button activation.

For a search/rename field, track `compositionstart`/`compositionend`, and check
`event.isComposing` before treating Enter as submit. A composing Enter must not perform
a search action or any other action. Match the field's native semantics; do not commandeer
every Enter/Space on the window. Test an actual IME, not just synthetic events. Preserve
selection/caret when external values change; do not replace the focused input's DOM node
on every update.

Use ordinary Tab navigation for simple controls. A true toolbar/tablist/menu/listbox needs
its complete scoped keyboard behavior (arrows, Home/End as appropriate, one tab stop for a
composite, selected/expanded states, the active item exposed). Do not add ARIA composite
roles unless that behavior exists. `focusgroup` is not a substitute for implementing and
testing the contract. A pointer-only interaction (dragging a divider, a handle, an item)
needs a keyboard path too.

**In a LUNA Add On:** after connecting, call `await luna.sessions.ready()` and then bind
shortcuts once with `Luna.bindShortcuts(luna)`. Session discovery is needed even for a
global preset/catalog UI: the browser fallback resolves `luna.sessions.current()` when a
key is pressed. Binding listeners alone does not load that list. An empty list leaves
session shortcuts inactive without opening a session. Keep the subscription so shortcuts
follow session changes. Inside LUNA, keys not claimed by the page go to the host; outside it
the SDK supplies standard transport/undo shortcuts. Escape and Space are LUNA shortcuts,
and so is Space with Shift or Cmd/Ctrl. A browser activates a focused button on Space
whatever the modifiers, so on a focused button claim Space with any modifier (keydown and
keyup) and activate the button once on release; then one press cannot also trigger LUNA's
transport. Leave Space elsewhere unclaimed, and clear a pending button activation on blur.
A composing Enter must not perform a musical action either. Test IME in a native host.

## Layouts

Use a viewport meta tag, relative font sizes, wrapping flex containers, `min-width: 0`
and `min-height: 0` on flexible children, and `overflow: auto` on the intended content area.
Long names must not push controls offscreen. Avoid a fixed minimum page width, clipped
focus rings and fixed-height text boxes. Essential controls remain reachable at 200% text
or page zoom. Use a real browser/native host for layout evidence; jsdom has no layout.

Grid and container-query enhancements are unverified in the feature map. Begin with the
stacked or wrapping layout that works without them. If a later map admits them, keep the
default usable and test the forced fallback, including long text and short panels. (A style
that decides layout may admit a feature for its own patterns; see its `style.json`.)

**In a LUNA Add On**, each manifest target has its own obligations:

| Target | Layout obligation |
| --- | --- |
| window | Resize both axes; constrain essential controls and provide scroll regions. Window size is an initial hint. |
| browser | Expect a narrow panel; stack search/actions and wrap long names. This is still a native host. |
| editor | Expect a short panel; keep navigation/actions reachable while the timeline scrolls. |
| app | Handle a large page as well as resized content; preserve tabs, focus and selection. |

## Overlays

Prefer an in-flow disclosure of ordinary buttons for a short actions list and an inline
settings panel when modality is unnecessary. The trigger has `aria-expanded` and
`aria-controls`; hidden content cannot retain keyboard focus. On dismissal return focus
to the still-connected trigger (or a sensible surviving neighbor). Escape is owned only
while the disclosure is open; other keys continue to the host.

A required modal needs a real dialog contract: accessible title, intentional initial
focus, Tab/Shift+Tab containment, inaccessible background, Escape/cancel behavior, an
explicit close action and focus restoration. Native `dialog.showModal()` is unverified
here; do not assume method presence establishes the contract. Do not simulate modality
with only a backdrop or `aria-modal`. When a supported modal solution is unavailable,
use a complete inline workflow instead of a broken modal.

A floating menu must be positioned relative to its trigger, clamped/flipped at viewport
edges, and remain reachable after resize/zoom. A native popover without anchors may appear
in the viewport center. `popover`, anchor positioning, invoker commands and focusgroup are
separate unverified dependencies. Do not import the upstream menu example wholesale.
Test keyboard opening, item activation, outside dismissal, Escape, nested focus (if used)
and all fallback branches.

**In a LUNA Add On:** on a session change, dismiss stale UI and release its handlers.

## Navigation and dragging

Preserve keyed DOM nodes, focus, caret, selection and scroll when their contents update.
If reordering must move a focused node, remember its semantic identity, move only when
idle, then restore focus if the item still exists. DOM order must match reading/keyboard
order; CSS visual reordering alone is insufficient. `moveBefore()` is unverified.

Provide explicit Move up/Move down actions for reorderable items, including a boundary
disabled state and a textual result. Pointer reordering is an additional path, not the
only way to operate it. In two-dimensional editors provide keyboard navigation and
equivalent edit actions; scope arrow handling to the active editor, and keep zoom/pan
controls reachable. Avoid rebuilding a canvas's surrounding controls during a gesture.
A drag ends on release, cancel or lost pointer capture, whichever comes first.

Upstream drag-and-drop means **item reordering**. File drops are a different contract;
never route one as the other.

**In a LUNA Add On:** LUNA's native file-path drops and HTML File drops are different
contracts again (see [Security and files](#security-and-files)). For clip manipulation,
draw/hit-test compiled segments, use SDK segment operations, and preserve engine ticks and
transaction semantics. See CLIPS and FILES.

## Rendering and lifecycle

Coalesce presentation invalidations, read state before writing layout, and paint a
complete frame. For expensive lists/waveforms, skip offscreen painting while retaining
logical items and accessibility. Chunk long presentation computations and yield with a
bounded timer when necessary; recheck a generation token after every await and abandon
stale work. Do not use an unbounded microtask loop. `scheduler.yield/postTask` and
`content-visibility` remain unverified; presence does not justify depending on them.

Check `document.hidden` before expensive visual work and redraw current state when shown.
Do not assume `pagehide`, `beforeunload` or `visibilitychange` will be delivered when the
host closes the view. Persist user changes as they occur; cleanup handlers are a best
effort, not a persistence strategy.

**In a LUNA Add On:** subscribe to Props/Collections; do not replace notifications with
polling. Prop notifications already coalesce on a presentation frame (with a hidden-page
timer fallback). Avoid adding another animation-frame queue to each meter callback: it can
add latency without reducing writes. Measure before adding a second batching layer. Keep the
subscriptions that intentional work needs while skipping offscreen painting.

Own high-rate, display-only meter streams separately: attach with
`track.meter.onChange(render)` while the meter is visible; call its returned unsubscribe
function when offscreen, hidden or disposed. On show, reattach and render current values,
including subsequent updates from the subscription. Skipping DOM writes alone still leaves
subscription delivery work. Measure active meter subscriptions and update/render counts as
well as latency.

Keep session discovery, control synchronization and any subscriptions needed for
intentional background processing alive independently of the meter view. Do not close
the client or unsubscribe all engine state when hiding a page. Release all view-owned
subscriptions on disposal/session replacement; do not recreate them on every meter push.
Recheck the session token after every await.

LUNA is authoritative for musical time and transport. Browser frames/timers are for
presentation, never sample timing, MIDI scheduling or transport progression. `bindClock`
interpolates a display from engine state; it does not create a second musical clock.
Keep waveform units, compiled-clip resolution and pending-render behavior from CLIPS.

Keep intentional background engine/MIDI operation distinct from painting. `run_hidden`
keeps applicable background timers running, but **animation frames still stop while
hidden**. `unload_on_close` can destroy the view. See MANIFEST's lifecycle rules.

## Security and files

Use `textContent`, DOM properties and fixed markup for names, filenames, metadata and
service messages. Never concatenate those into `innerHTML`, scripts, URLs or event-handler
attributes. Rich HTML is unnecessary for these fields. Sanitizer and Trusted Types are
unverified; a separate rich-content requirement needs a scoped, reviewed solution, not a
homemade regular-expression sanitizer. Validate link protocols and destinations separately
from displayed text. Never persist credentials in web storage, cookies, session storage,
logs, exported diagnostics or packaged files.

Match network/security advice to the actual scheme of the page. Do not weaken host
restrictions or assume a standalone browser's secure context applies to an embedded page.
Review the [loading policy](COMPATIBILITY.md#loading-and-network-behavior).

**In a LUNA Add On:** credentials belong in `luna.secrets.get/set/delete(name)`. Native
OS-backed storage is scoped to the Add On id; `luna.secrets.storage === 'memory'` means
temporary storage and the UI must say so. A test uses a dummy value and an isolated Add On
identity, and deletes it afterward.

HTML pick/drop produces a `File` the page can read: pass it to `session.uploadFile`.
Native `chooseFiles`/`onPathDrop` produces paths: pass them to `importPath` or `importFile`
as documented; never fetch them. Guard GUI operations with `luna.gui.available()` and
still handle rejection when a particular command or folder permission is unavailable.
Keep an HTML drop path usable. Media paths use the approved `serveMediaFile` route.
Import/upload can add a source without a clip; verify the intended result from the model.
Keep the SDK's localhost WebSocket working; this guide does not redesign its
authentication. See FILES and FILES-GUIDE.

## Verification

| Layer | Required evidence |
| --- | --- |
| Logic | Unit checks of the page's state handling; in an Add On, MockEngine and independent model reads: touch/release, transactions, rejection, synchronization, cleanup and file routes. |
| DOM behavior | Execute the actual page: events, focus, names/states, composition, text safety and forced fallback. No layout claims from jsdom. |
| Browser rendering | Actual browser at 320×480, 1280×720 and a short 900×220 panel, long labels and 200% zoom; keyboard interaction and fallback paths. Record browser identity. |
| Native integration | For an Add On: actual supported macOS/Windows LUNA profiles and relevant targets: shortcut forwarding, focus, undo, file handling, resize, hide/show and close/reopen. Independent second-client reads in disposable sessions. |

Check pointer release, cancel, lost capture, blur, disposal and session switching; test
external changes during a gesture and after release. Deliberately remove enhancement
APIs/CSS in the browser test to prove fallback functionality. Missing a host, skipped tests
or inconclusive probes are **untested**, never passes. Restore only state created by the
test, in `finally`; report any remaining undo entries or files.

When changing a style's instructions, compare generated artifacts from the old and new
guidance under the same agent/model/fixtures/tools (the ui-kit's `evaluation/` harness).
Passing unit tests alone does not establish that guidance is safe. Preserve first-pass
output before a bounded repair phase and use independent evaluators. See the
[compatibility reference](COMPATIBILITY.md) for provenance and refresh policy.
