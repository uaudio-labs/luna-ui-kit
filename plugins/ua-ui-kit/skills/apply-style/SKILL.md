---
name: apply-style
description: Style a LUNA Add On or any HTML view with a ui-kit style (the LUNA look, general web controls, or any other style in the kit) while keeping keyboard, accessibility, security, file, engine and lifecycle contracts. Use when building or changing a page's UI, when asked to make a page look like LUNA, or for controls, layouts, lists, menus, dialogs, navigation, dragging or rendering work.
---

> **Using this skill from the ua-ui-kit plugin.** The plugin root is two directories above
> this skill's directory; `styles/` and `index.html` are there. Copy a pattern's `tokens.css`
> into the page's folder rather than linking into the plugin.

# Apply a ui-kit style

The styles are in `../../styles/`, relative to this skill's directory; read
[styles/README.md](../../styles/README.md) for how they layer. Each `styles/<id>/style.json`
names the style it `extends`, the topics it `decides` and the topics it `locks`.

1. **Pick the style.** Use the style the user names. Otherwise, a LUNA Add On (a page with a
   `manifest.json` or one that uses `@uaudio/luna-builder-sdk`) gets `luna`, so it looks like
   part of LUNA; any other HTML view gets `web`. A page already styled with a kit style keeps
   it. Read each `style.json` under `styles/` to see what exists; never invent a style.
2. **Resolve the chain.** Open the chosen style's guide, `styles/<id>/STYLE.md`. Its
   summary after the introduction gives the chain, which style decides each topic (and which
   topics are locked), and the features the chain admits; it is generated from the
   `style.json` files. Read every guide in the chain, root first. On each topic the style
   that decides it wins; where styles agree or only one speaks, all of them apply.
3. **Read only what the task needs** from the web guide, [STYLE.md](../../styles/web/STYLE.md):
   - controls/keyboard for ranges, toggles, focus, names and composition;
   - layouts/overlays/navigation-and-dragging for panels, menus, dialogs and reordering;
   - rendering-and-lifecycle for meters, waveforms, hidden pages and async cleanup;
   - security-and-files for untrusted text, secrets, import and host restrictions.
   Its **In a LUNA Add On** paragraphs apply whenever the page uses the SDK.
4. **Choose web features** from [COMPATIBILITY](../../styles/web/COMPATIBILITY.md) and its
   [map](../../styles/web/compatibility.json), plus what the style's summary says the chain
   admits, which holds for that style's patterns only. Unknown is not supported. A diagnostic
   from standalone Chrome is not native-host verification.
5. **Use the style's patterns.** When a part of the page matches a pattern in the chosen
   style (its guide's Patterns table lists them), follow that pattern's `GUIDE.md`, copy its `tokens.css`
   into the page's folder, link it before the page's own CSS, and use its custom properties
   instead of copied values. Start from its example in `styles/<id>/examples/`. Keep the
   example's keyboard and accessibility behavior; it shows the locked topics in that look.
   For parts no pattern covers, follow the style guide's advice for them and say so in your
   hand-back.
6. **In a LUNA Add On**, keep engine actions in the logic layer. Use `bindRange`, `bindDrag`,
   `bindGesture` and `Bindings` for edits and lifecycle. Retain keyed DOM nodes on value
   updates; defer structural work through `whenIdle` and reject stale async work after a
   session change. Never replace subscriptions with polling or LUNA time with browser time.
   The `ua-luna-builder` plugin's skills (create-add-on, test-add-on, verify-add-on) cover the
   SDK side.
7. **Verify.** Exercise the actual page: long labels, narrow/short panels, zoom, keyboard,
   cancellation, external changes, hide/show and (for an Add On) rejected writes and session
   switches, plus a browser check with admitted enhancements removed when a fallback is
   required. Keep pass, fail and untested results separate. Do not claim layout from jsdom or
   native support from a probe.

When a style's look and the web rules seem to conflict, keep both: draw the web behavior
(focus ring, keyboard path, state) in the style's colors and sizes. Never drop a locked
behavior to match a picture.

For diagnosis, open [web-compatibility.html](../../styles/web/examples/web-compatibility.html)
in a browser through a local static server (it is not an Add On, and running it inside LUNA is
not verified) and use the report alongside the map, never as a replacement for policy.
