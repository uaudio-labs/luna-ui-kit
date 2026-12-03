/* Session-independent probes. This file deliberately never calls Luna.connect(). */
(function (global) {
  'use strict';
  const read = (fn) => { try { return fn(); } catch { return null; } };
  const css = (property, value) => typeof global.CSS?.supports === 'function'
    ? global.CSS.supports(property, value) : null;
  const api = (name, member) => {
    const type = global[name];
    if (!type) return false;
    return member ? member in type.prototype : true;
  };
  const probes = {
    'input-range': () => { const e = document.createElement('input'); e.type = 'range'; return e.type === 'range'; },
    'input-checkbox': () => { const e = document.createElement('input'); e.type = 'checkbox'; return e.type === 'checkbox'; },
    button: () => api('HTMLButtonElement'),
    label: () => api('HTMLLabelElement', 'control'),
    dom: () => api('Node', 'textContent'),
    'keyboard-events': () => api('KeyboardEvent', 'isComposing'),
    'composition-events': () => api('CompositionEvent'),
    'pointer-events-api': () => api('PointerEvent') && api('Element', 'setPointerCapture'),
    flexbox: () => css('display', 'flex'),
    'request-animation-frame': () => typeof global.requestAnimationFrame === 'function' && typeof global.cancelAnimationFrame === 'function',
    'page-visibility': () => 'hidden' in document && 'visibilityState' in document,
    'accent-color': () => css('accent-color', 'auto'),
    'focus-visible': () => typeof global.CSS?.supports === 'function' ? global.CSS.supports('selector(:focus-visible)') : null,
    grid: () => css('display', 'grid') && css('grid-template-columns', '1fr 1fr'),
    'container-queries': () => css('container-type', 'inline-size'),
    dialog: () => api('HTMLDialogElement', 'showModal') && api('HTMLDialogElement', 'close'),
    popover: () => api('HTMLElement', 'showPopover') && api('HTMLElement', 'hidePopover'),
    'anchor-positioning': () => css('anchor-name', '--test') && css('position-anchor', '--test') && css('position-area', 'bottom'),
    scheduler: () => typeof global.scheduler?.postTask === 'function' && typeof global.scheduler?.yield === 'function',
    'content-visibility': () => css('content-visibility', 'auto'),
    'move-before': () => api('Element', 'moveBefore'),
    'switch-control': () => api('HTMLInputElement', 'switch'),
    focusgroup: () => api('HTMLElement', 'focusGroup'),
    'invoker-commands': () => api('HTMLButtonElement', 'commandForElement'),
    sanitizer: () => api('Sanitizer') && api('Element', 'setHTML'),
    'trusted-types': () => typeof global.trustedTypes?.createPolicy === 'function',
    'web-midi': () => typeof global.navigator?.requestMIDIAccess === 'function',
  };
  // Versions entered by the tester are intentionally numeric-only. Never include arbitrary
  // free text, raw user agents, exception messages, hostnames, query values or filesystem paths.
  const version = (value) => typeof value === 'string' && /^\d{1,6}(?:\.\d{1,6}){1,5}$/.test(value) ? value : null;
  function collect(declared = {}) {
    const tokens = read(() => [...global.navigator.userAgent.matchAll(/\b(AppleWebKit|Chrome|Chromium|Edg|Firefox|Version)\/(\d+(?:\.\d+){0,4})/g)]
      .slice(0, 8).map((m) => ({ token: m[1], version: m[2] }))) ?? [];
    const protocol = read(() => global.location.protocol);
    return {
      schemaVersion: 1,
      mapId: 'modern-web-0de95f41c0cb-v1',
      sdkVersion: version(read(() => global.Luna.VERSION)),
      lunaVersion: version(declared.lunaVersion),
      osVersion: version(declared.osVersion),
      runtimeVersion: version(declared.runtimeVersion),
      versionSource: 'tester-supplied; null means unknown; never inferred from user agent',
      environment: {
        declaredHost: ['native-macos', 'native-windows', 'browser-development'].includes(declared.host) ? declared.host : 'unknown',
        nativeBridgePresent: read(() => typeof global.lunaAPI?.setAcceptsFileDrops === 'function'),
        portHintPresent: read(() => new URLSearchParams(global.location.search).has('port')),
        scheme: ['http:', 'https:', 'file:', 'ua-content:'].includes(protocol) ? protocol : 'unknown',
        secureContext: read(() => typeof global.isSecureContext === 'boolean' ? global.isSecureContext : null),
        browserTokens: tokens,
        identityConclusion: 'unknown; signals and tester declaration are not native verification',
      },
      features: Object.entries(probes).map(([id, check]) => {
        const value = read(check);
        return { id, kind: 'presence', result: value === true ? 'present' : value === false ? 'absent' : 'unknown',
          behavior: 'not-run', native: 'not-run', accessibility: 'not-run' };
      }),
      behavioralChecks: [],
      manualChecks: ['keyboard and IME', 'screen reader names/values/states', 'layout and zoom',
        'focus and dismissal', 'host shortcuts', 'hide/show and close/reopen'].map((name) => ({ name, result: 'not-run' })),
      policyConclusion: 'observations only; does not admit features or certify host support',
    };
  }
  function behavior() {
    // Detached DOM only: no focus theft, session writes, network, hardware or storage.
    const checks = {
      'text-is-literal': () => { const e = document.createElement('div'); e.textContent = '<img src=x>'; return e.childElementCount === 0 && e.textContent === '<img src=x>'; },
      'range-clamps-value': () => { const e = document.createElement('input'); e.type = 'range'; e.min = '0'; e.max = '10'; e.value = '20'; return e.value === '10'; },
      'checkbox-retains-state': () => { const e = document.createElement('input'); e.type = 'checkbox'; e.checked = true; return e.checked === true; },
    };
    return Object.entries(checks).map(([id, check]) => {
      const value = read(check);
      return { id, kind: 'detached-DOM-behavior', result: value === true ? 'pass' : value === false ? 'fail' : 'unknown',
        limitation: 'not a keyboard, layout, accessibility or native integration check' };
    });
  }
  global.WebCompatibility = { collect, behavior };

  const output = document.getElementById('report');
  if (!output) return;
  let behavioralChecks = [];
  const update = () => {
    const report = collect({ host: document.getElementById('host').value,
      lunaVersion: document.getElementById('luna-version').value,
      osVersion: document.getElementById('os-version').value,
      runtimeVersion: document.getElementById('runtime-version').value });
    report.behavioralChecks = behavioralChecks;
    output.value = JSON.stringify(report, null, 2);
  };
  document.getElementById('identity').addEventListener('input', update);
  document.getElementById('check').onclick = () => { behavioralChecks = behavior(); update(); };
  document.getElementById('select').onclick = () => { output.focus(); output.select(); };
  document.getElementById('export').onclick = () => {
    update();
    let url;
    try {
      url = URL.createObjectURL(new Blob([output.value], { type: 'application/json' }));
      const link = document.createElement('a');
      link.href = url; link.download = 'luna-web-compatibility.json';
      document.body.append(link); link.click(); link.remove();
      document.getElementById('export-status').textContent = 'Download requested. If the host did not save it, use Select report and copy.';
    } catch {
      document.getElementById('export-status').textContent = 'Download unavailable. Use Select report and copy.';
    } finally {
      if (url) setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };
  update();
})(globalThis);
