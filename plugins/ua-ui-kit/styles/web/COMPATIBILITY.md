# Web compatibility

The web style's policy for which web features a LUNA Add On or other HTML view in LUNA may
depend on. Use the [web style](STYLE.md) to build the page and the
[feature map](compatibility.json) to choose its web primitives. A style that extends the web
style and decides layout or compatibility may admit a feature for its own patterns (its
`style.json` `admits`, with a reason); everything else follows this map. This revision is a
**candidate**: native floor/current-profile verification and the complete agent comparison
remain release gates. It does not change the existing minimum LUNA version, **3.1.1**.

## Host profiles

| Environment | What determines behavior | What a browser check cannot establish |
| --- | --- | --- |
| Native macOS LUNA | System WKWebView/WebKit, OS release, LUNA build and host configuration | Installed Chrome/Safari version does not identify the embedded WebKit behavior. |
| Native Windows LUNA | Installed WebView2 runtime, LUNA build, origin/scheme and host configuration | The Microsoft.Web.WebView2 SDK package version is not the installed browser runtime. |
| Browser-to-LUNA development | The particular browser/build and localhost connection | Success here does not certify either native host or an Add On target. |

The published [LUNA system requirements](https://help.uaudio.com/hc/en-us/articles/360041532932-LUNA-System-Requirements)
(retrieved 2026-11-12; updated 2026-07-21) list macOS 11, 12, 13, 14, 15 and 26,
and Windows 10 64-bit or Windows 11. These product boundaries are preserved. They do not
identify exact webview runtimes or native profiles tested for this guidance.

The approved test OS/runtime floors and current native profiles have not yet been established
by release evidence in this map. They remain `null`, not inferred from the development
machine. Preserve the existing product support policy; do not raise it to accommodate a
feature. The `browser` Add On target means a **panel inside LUNA**, not standalone Chrome.
All four targets (window, browser, editor and app) require their own interaction checks.

Engine family, observed runtime version, supported product baseline and measured capability
are different facts. User-agent tokens are identity hints, sometimes reduced or overridden.
Presence of a property or `CSS.supports()` is not evidence of layout, focus, keyboard,
assistive technology or host integration behavior. MDN's
[Baseline definition](https://developer.mozilla.org/en-US/docs/Glossary/Baseline/Compatibility)
does not include OS webviews; Microsoft's
[versioning guidance](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/versioning)
distinguishes the SDK from the runtime.

## Policy decisions

The JSON map is authoritative for this curated set. Each row records upstream feature id,
required subfeatures, pinned compatibility evidence, restrictions, fallback and native
verification state. An unlisted feature is **unverified**; do not infer permission from
a related feature's name or broad browser support.

| Policy | Default authoring decision |
| --- | --- |
| baseline | Use the listed conservative primitive already used by Builder. This is an authoring decision, not a new host-support promise. Only the specified subfeatures are included. |
| optional with verified fallback | Use only as a nonessential enhancement; exercise the usable default with it unavailable. Current entries are cosmetic `accent-color` and `:focus-visible` with a retained `:focus` outline. |
| excluded/unverified | Do not require it. Keep the documented portable path until feature-specific native and fallback evidence supports a reviewed map update. |
| admitted by style | Never set in this map. A style that decides layout or compatibility may admit an entry for its own patterns, with a reason (`admits` in its `style.json`); outside those patterns the entry's own policy still applies. |

Defaults are labeled native ranges, checkboxes/buttons, ordinary focus, scoped keyboard
handlers, pointer bindings, text insertion, wrapping flex layouts, presentation frames and
visibility notifications. A range's vertical orientation/tick marks are separate subfeatures,
not implied by `input-range`. Avoid relying on new slider styling to convey values.

Grid/container queries, native dialog/popover, anchor positioning, invoker commands,
focusgroup, switch attribute, moveBefore, scheduler APIs, content-visibility, Sanitizer and
Trusted Types are not admitted by this candidate. Their portable alternatives are in
the [web style](STYLE.md). A probe reporting `present` does not change that decision.
Browser Web MIDI is excluded: use the SDK MIDI facilities. Draft/empty guides, volatile
features, origin trials, WebMCP, browser AI, and PWA adoption are outside this guidance.

## Loading and network behavior

Retain the scaffold's classic scripts (including TypeScript's IIFE build). Older Windows
Add On environments use `file://` with module-loading restrictions. Newer native source
uses `ua-content://` and enforced web security; the shipped-build transition has not been
verified here. Neither scheme nor a `?port=` parameter proves a particular runtime version.
Inspect the actual page rather than assuming all Windows hosts use the same origin.

Do not disable web security, rewrite host origins, fetch private filesystem paths, or add
an arbitrary CSP that blocks the required SDK localhost WebSocket. A change to network
policy must be checked under the actual host scheme and browser-to-LUNA connection.
See the SDK's FILES and the [security guidance](STYLE.md#security-and-files).

## Run the diagnostic

Open [web-compatibility.html](examples/web-compatibility.html) in a browser through any
local static server (`ua-builder serve` in an Add On project, or `python3 -m http.server`).
It is not packaged as an Add On: running it inside LUNA is not verified yet, so a browser report says nothing about a native target.
It starts without connecting to an engine or opening a session. It never requests
hardware access. Export JSON with the button, or select/copy the report if downloads are
unavailable in the host. No clipboard permission is required.

The report contains:

- SDK version, separately supplied LUNA/OS/runtime versions (unknown by default);
- host signals, scheme and secure-context state, without URL, query values or paths;
- reduced, allowlisted browser token evidence, never the raw user agent;
- per-feature presence/unknown results, a few bounded DOM behavior checks, and manual
  checks explicitly marked not run.

Enter independently obtained numeric versions, not guesses from the user agent. The
diagnostic deliberately does not read session contents, credentials, storage, directory
names, device lists or file data. Do not add such fields when sharing it. A local report
supplements the support map; it cannot promote an excluded feature or widen the audience.
Standalone Chrome and a simulated native bridge remain browser evidence.

## Admission and refresh

A maintainer proposing a feature must identify every subfeature the code actually uses,
pin the compatibility data, provide the working fallback, and test both branches on the
approved floor/current native profiles and all affected targets. Include layout, keyboard,
focus restoration, assistive technology, lifecycle and LUNA-contract checks as applicable.
Record failures/unknowns and get a scope decision for API, dependency or platform-floor
changes. Publish conclusions here; keep raw builds, traces and evaluation records internal.

Refresh after changes to supported LUNA/OS versions, WebView2/WebKit behavior, origin or
security configuration, upstream guidance, MDN data or a reproduced compatibility defect.
Keep the previous ui-kit plugin for rollback; reverting these docs, skills and examples
requires no session migration or SDK API change.

## Provenance

Adapted from [GoogleChrome Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance-src/tree/0de95f41c0cb075ef5da691fdf0fa973e6c637f6),
revision `0de95f41c0cb075ef5da691fdf0fa973e6c637f6`. Upstream documentation and guides
use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); upstream software code
uses Apache-2.0. Builder selects and adapts the guidance for LUNA's contracts and
compatibility policy.
Feature IDs use `web-features` **3.45.0**; compatibility evidence is a curated snapshot of
MDN `@mdn/browser-compat-data` **8.1.7**. Only authored relevant guidance was adapted;
upstream macros, default experimental-feature admission and runtime dependencies are not
included. Builder consumers need neither the upstream repository nor a network lookup.
See [NOTICE](../../NOTICE) for attribution.
