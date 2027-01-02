/* The phone controller: see-through controls floating over a game that fills the whole screen. Produced by Jack Orville Rose Jr.
   <script src="../shared/phonepad.js" data-game="my-game"></script>   First script in <head>, before screen.js and everything else.

   On a phone the page becomes a frame holding the game, with the controls drawn over it: D-pad, a diamond of four buttons,
   L, R, L2 and R2, and a few small keys between the thumbs. The game hears them as an ordinary controller.
   On a computer or a tablet it does nothing, and neither does it for a game with no layout in the list below.
   data-inject: for a game whose own page does not load this file. The library's picks/play.html uses it.
   The list (PADS) is the same kind as the library's mobile/decks.js, which explains every setting. */
(() => {
  'use strict';
  if (window.__phonepad) return; window.__phonepad = 1;
  const me = document.currentScript, id = me && me.dataset.game || (location.pathname.match(/\/games\/([^/]+)/) || [])[1] || '', MARK = 'phonepad=1';
  const UA = navigator.userAgent, phone = matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) <= 500 || /iPhone|iPod|Android.*Mobile/.test(UA);
  const PADS = {
    "hollow-woods-4k": { move: 'stick', hide: '#touch,.touch,.touch-controls,#touch-controls,#touchControls,.mm-root,.mm-pad,.mm-chip,.mm-toast,.mm-panel,#touch-hint', keys: [['A', 'Jump'], ['X', 'Hand'], ['Y', 'Flare']] },
    "liberty-95-remastered": { move: 'stick', hide: '#touch,.touch,.touch-controls,#touch-controls,#touchControls,.mm-root,.mm-pad,.mm-chip,.mm-toast,.mm-panel,#touch-hint', look: 'stick', view: ['R3'], keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Run, slide'], ['Y', 'Car'], ['X', 'Talk'], ['A', 'Use']] },
    "liberty-95-remastered-beta": { move: 'stick', hide: '#touch,.touch,.touch-controls,#touch-controls,#touchControls,.mm-root,.mm-pad,.mm-chip,.mm-toast,.mm-panel,#touch-hint', look: 'stick', view: ['R3'], keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Run, slide'], ['Y', 'Car'], ['X', 'Talk'], ['A', 'Use']] },
    "lodgepole": { move: 'stick', look: 'stick', look2: true, keys: [['A', 'Use'], ['RT', 'Swing'], ['X', 'Other'], ['LT', 'Look closer', true], ['B', 'Crouch']], more: [['RB', 'Tool'], ['Y', 'Pack'], ['R3', 'Lamp'], ['UP', 'Whistle'], ['RIGHT', 'Track'], ['DOWN', 'Throw stick']], play: '#hud', menu: '#panel.on,#load', safe: true, hide: '#touch', css: '#compass{top:calc(var(--phone-top) + 8px)!important;width:190px!important}#when{top:calc(var(--phone-top) + 8px)!important;right:calc(var(--phone-right) + 14px)!important}#notes{top:calc(var(--phone-top) + 8px)!important;left:calc(var(--phone-left) + 14px)!important}@media(orientation:portrait){#compass{display:none!important}#notes{top:calc(var(--phone-top) + 112px)!important;width:70vw!important}#stats{left:14px!important;right:14px!important;top:calc(var(--phone-top) + 58px)!important;bottom:auto!important;grid-template-columns:repeat(4,1fr)!important;grid-template-rows:repeat(2,auto)!important;grid-auto-flow:row!important}#tool{bottom:calc(var(--phone-b) + 112px)!important;right:14px!important}}@media(orientation:landscape){#notes{top:calc(var(--phone-top) + 44px)!important;width:210px!important}#stats{left:calc(var(--phone-l) + 14px)!important;right:calc(var(--phone-r) + 6px)!important;bottom:10px!important;grid-template-columns:repeat(4,1fr)!important;grid-template-rows:repeat(2,auto)!important;grid-auto-flow:row!important}#tool{top:calc(var(--phone-top) + 62px)!important;bottom:auto!important;right:calc(var(--phone-right) + 14px)!important}}' },
    "neon-borough-remastered": { move: 'stick', hide: '#touch,.touch,.touch-controls,#touch-controls,#touchControls,.mm-root,.mm-pad,.mm-chip,.mm-toast,.mm-panel,#touch-hint', look: 'stick', view: ['R3'], keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Run, slide'], ['Y', 'Car'], ['A', 'Use']], more: [['LB', 'City board']] },
    "neon-borough-remastered-beta": { move: 'stick', hide: '#touch,.touch,.touch-controls,#touch-controls,#touchControls,.mm-root,.mm-pad,.mm-chip,.mm-toast,.mm-panel,#touch-hint', look: 'stick', view: ['R3'], keys: [['RT', 'Gas'], ['LT', 'Brake'], ['B', 'Run, slide'], ['Y', 'Car'], ['A', 'Use']], more: [['LB', 'City board']] },
    "time-served-remastered": { move: 'stick', hide: '#touch,.touch,.touch-controls,#touch-controls,#touchControls,.mm-root,.mm-pad,.mm-chip,.mm-toast,.mm-panel,#touch-hint,#rotate', look: 'stick', view: ['RB', 'LB'], keys: [['A', 'Use'], ['RT', 'Run', true], ['LT', 'Crouch', true]], play: '#hud', menu: '#modal,#title,#daycard,#court,#splash' },
    "time-served-remastered-beta": { move: 'stick', hide: '#touch,.touch,.touch-controls,#touch-controls,#touchControls,.mm-root,.mm-pad,.mm-chip,.mm-toast,.mm-panel,#touch-hint,#rotate', look: 'stick', view: ['RB', 'LB'], keys: [['A', 'Use'], ['RT', 'Run', true], ['LT', 'Crouch', true]], play: '#hud', menu: '#modal,#title,#daycard,#court,#splash' }
  };
  const CSS = `@font-face{font-family:"Pad Glyph";font-weight:400;src:url(data:font/woff2;base64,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)}
@font-face{font-family:"Pad Label";font-weight:600;src:url(data:font/woff2;base64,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)}
html,body{margin:0;height:100%;overflow:hidden;background:#000;overscroll-behavior:none}body{position:fixed;inset:0}
body>:not(#pp){display:none!important}
#pp{--st:0px;--sr:0px;--sb:0px;--sl:0px;--ink:#1f2d2b;--cream:#fff6df;--sun:#ffc91f;--edge:0 0 2px #1f2d2b,0 0 3px #1f2d2b,0 1px 4px #1f2d2bb3;--lift:var(--up,0px);
position:fixed;inset:0;overflow:hidden;background:#000;color:var(--cream);font:600 13px/1 "Pad Label","Arial Narrow",system-ui,sans-serif;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;touch-action:none}
#pp *{box-sizing:border-box;min-width:0}#pp [hidden]{display:none!important}
#pp iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#000}
#pv{position:absolute;inset:0}#veil{position:absolute;inset:0;display:none;touch-action:none}.play #veil{display:block}
#wait{position:absolute;inset:0;margin:0;display:grid;place-items:center;font-size:20px;background:#000;pointer-events:none}
/* the controls: clear shapes with only an outline, over the picture */
#deck{position:absolute;inset:0;pointer-events:none;visibility:hidden;opacity:0;transition:opacity .2s}.play #deck{visibility:visible;opacity:1}
#dp,#fc,.tabs,#mid{position:absolute}
#dp{--s:min(35.5vw,21vh,176px);left:calc(var(--sl) + 11px);bottom:calc(max(var(--sb) - 8px,8px) + 2px + var(--lift));width:var(--s);height:var(--s)}
#dp svg{width:100%;height:100%;display:block;overflow:visible}
#dp .key{fill:none;stroke:#1f2d2b;stroke-opacity:.15;stroke-width:4}#dp .top{fill:none;stroke:#fff6df;stroke-opacity:.4;stroke-width:1.3}
#dp .ar{fill:#fff6df;fill-opacity:.68;stroke:#1f2d2b;stroke-opacity:.55;stroke-width:1}#dp .ar.on{fill:var(--sun);fill-opacity:1}
#cross{transform-origin:50px 50px;transition:transform .05s}
#fc{--k4:min(38vw,22.5vh,190px);--d:calc(var(--k4)/2.6);right:calc(var(--sr) + 12px);bottom:calc(max(var(--sb) - 8px,8px) + var(--lift));width:var(--k4);height:var(--k4)}
.bt{position:absolute;width:var(--d);height:var(--d);border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;color:#ffffffc7;border:1.5px solid #fff6df61;box-shadow:0 0 0 1px #1f2d2b26;text-shadow:var(--edge);text-align:center}
.bt b{font:400 calc(var(--d)*.33)/1 "Pad Glyph","Arial Black",sans-serif;display:block}.bt s,.tb s,.pl s{text-decoration:none;display:block}
.bt s{font-size:clamp(9.5px,calc(var(--d)*.19),13px);line-height:.95;max-width:calc(var(--d) - 8px);text-wrap:balance}
.gl{width:1em;height:1em;display:block;fill:none;stroke:currentColor;stroke-width:3;stroke-linejoin:round;stroke-linecap:round;overflow:visible;filter:drop-shadow(0 0 1px #1f2d2b) drop-shadow(0 0 2px #1f2d2bb3)}.bt .gl{width:.9em;height:.9em;margin:.05em}
.aY{--k:186,118,12;top:0;left:calc(50% - var(--d)/2)}.aA{--k:217,58,43;bottom:0;left:calc(50% - var(--d)/2)}.aX{--k:138,62,104;left:0;top:calc(50% - var(--d)/2)}.aB{--k:23,105,107;right:0;top:calc(50% - var(--d)/2)}
.bt.on{transform:scale(.93);background:rgba(var(--k),.9);color:#fff}
.tabs{display:flex;flex-direction:column;gap:6px}
#tl{left:0;bottom:calc(max(var(--sb) - 8px,8px) + min(35.5vw,21vh,176px) + 12px + var(--lift))}#tr{right:0;bottom:calc(max(var(--sb) - 8px,8px) + min(38vw,22.5vh,190px) + 8px + var(--lift))}
.tb{width:min(46px,11.8vw);height:clamp(42px,6.2vh,54px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:#ffffffc7;border:1.5px solid #fff6df52;text-shadow:var(--edge);font-size:10.3px;line-height:.95;text-align:center;overflow:hidden}.tb .lg{font-size:9px}.bt .lg{font-size:clamp(8.5px,calc(var(--d)*.16),11px)}
.tb b{font:400 14px/1 "Pad Glyph","Arial Black",sans-serif}.tb s{max-width:100%;padding:0 1px}
#tl .tb{border-left:0;border-radius:0 13px 13px 0}#tr .tb{border-right:0;border-radius:13px 0 0 13px}
.tb.on,.pl.on{background:#1f2d2be6;color:#fff}.lit:not(.on){background:#ffc91f2e!important;color:#ffd84f!important;border-color:var(--sun)!important}
/* the small keys, between the thumbs */
#mid{left:calc(50vw + (var(--sl) - var(--sr) - 1px + min(35.5vw,21vh,176px) - min(38vw,22.5vh,190px))/2);bottom:calc(max(var(--sb) - 8px,8px) + 4px + var(--lift));transform:translateX(-50%);width:calc(100vw - min(35.5vw,21vh,176px) - min(38vw,22.5vh,190px) - 27px);min-width:76px;max-width:170px;display:flex;flex-wrap:wrap-reverse;justify-content:center;gap:8px 6px}
.pl,.ic{height:30px;min-width:34px;display:grid;place-items:center;color:#ffffffc7;text-shadow:var(--edge);border-radius:15px}.pl{border:1.5px solid #fff6df52;padding:0 9px;font-size:12px;height:27px;border-radius:14px;white-space:nowrap}
.ic svg{width:15px;height:15px;fill:var(--sun);filter:drop-shadow(0 0 1px #1f2d2b) drop-shadow(0 0 1.5px #1f2d2b99)}.ic.on{background:#1f2d2be6}
/* steady play: whatever is not pressed drops back */
.bt,.tb,.pl,.ic,#dp path{transition:opacity .6s,transform .05s,background .08s}
.faded :is(.bt,.pl):not(.on),.faded .tb:not(.on):not(.lit),.faded #dp path:not(.on){opacity:.3}.faded .lit:not(.on){opacity:.6}.faded .ic{opacity:.5}
.s1 .bt,.s1 .tb,.s1 .pl{color:#ffffffa8}.s1 .bt,.s1 .tb,.s1 .pl{border-color:#fff6df40}.s1 #dp .top{stroke-opacity:.27}.s1 #dp .ar{fill-opacity:.5}.s1.faded :is(.bt,.pl):not(.on),.s1.faded .tb:not(.on):not(.lit),.s1.faded #dp path:not(.on){opacity:.16}
.s0 .bt,.s0 .tb,.s0 .pl{color:#fff;border-color:#fff6dfa6;background-color:#1f2d2b40}.s0 #dp .top{stroke-opacity:.7;fill:#1f2d2b;fill-opacity:.25}.s0 #dp .ar{fill-opacity:.9}.s0.faded :is(.bt,.pl):not(.on),.s0.faded .tb:not(.on):not(.lit),.s0.faded #dp path:not(.on){opacity:.65}
.s0 .bt.on{background:rgba(var(--k),.9)}
@media(orientation:portrait){.play.floor #pv{bottom:var(--floor,0px)}.shy #pv{top:var(--st)}}
@media(orientation:landscape){
#mid{left:50%}
#pp{--lift:var(--upl,0px);--c:clamp(112px,17.6vw,160px);--ds:min(calc(var(--c) - 4px),43vh);--fs:min(var(--c),50vh);--bb:max(calc(var(--sb) - 8px),6px)}
#dp{--s:var(--ds);left:max(calc(var(--sl) - 9px),8px);bottom:calc(var(--bb) + 2px + var(--lift))}#fc{--k4:var(--fs);right:max(calc(var(--sr) - 9px),8px);bottom:calc(var(--bb) + var(--lift))}
.tabs{flex-direction:row}#tl{left:max(calc(var(--sl) - 9px),8px);width:var(--c);bottom:calc(var(--bb) + var(--ds) + 10px + var(--lift))}#tr{right:max(calc(var(--sr) - 9px),8px);width:var(--c);flex-direction:row-reverse;bottom:calc(var(--bb) + var(--fs) + 8px + var(--lift))}
.tb{flex:1;width:auto;height:clamp(32px,10.5vh,40px);gap:1px}.tb b{font-size:13px}#tl .tb,#tr .tb{border:1.5px solid #fff6df52;border-radius:11px}
#mid{bottom:calc(var(--bb) - 2px + var(--lift));width:auto;max-width:calc(100vw - 2*var(--c) - 40px - var(--sl) - var(--sr));flex-wrap:nowrap;gap:8px}
}
@media(orientation:landscape){.shy #pv{left:max(0px,calc(var(--sl) - 11px));right:max(0px,calc(var(--sr) - 11px))}}
@media(orientation:portrait) and (max-width:375px){#mid{min-width:66px;gap:7px 3px}.ic{min-width:31px}.pl{padding:0 7px;font-size:11.5px}}
/* in menus only this small tab stays, on the edge */
#edge{position:absolute;left:0;top:64%;width:20px;height:46px;border-radius:0 12px 12px 0;background:#1f2d2bd9;border:1.5px solid #fff6df80;border-left:0;display:grid;place-items:center}#edge::after{content:"";position:absolute;inset:-10px -18px -10px 0}#edge svg{width:10px;height:12px;fill:var(--sun)}#edge.right{left:auto;right:0;border-radius:12px 0 0 12px;border:1.5px solid #fff6df80;border-right:0}#edge.right::after{inset:-10px 0 -10px -18px}.play #edge{display:none}
/* the sheet */
#sheet{position:absolute;inset:0;background:#0009;display:grid;place-items:center;padding:12px;touch-action:auto}
#sheet>div{width:min(330px,100%);max-height:100%;overflow:auto;background:var(--cream);color:var(--ink);border-radius:18px;padding:16px;display:grid;gap:12px;font-size:16px}
#sheet h2{margin:0;font-size:20px;font-weight:600;line-height:1.1}#sheet p{margin:0 0 5px;font-size:15px}
#sheet button{appearance:none;border:0;font:inherit;color:inherit;background:none;min-height:44px;padding:0 14px;border-radius:22px;touch-action:manipulation}
#sheet .go{background:var(--ink);color:var(--cream)}#sheet .two{display:grid;gap:8px}#sheet .out{background:#1f2d2b1a}
.seg{display:flex;padding:3px;border-radius:22px;background:var(--ink);color:var(--cream)}.seg button{flex:1;min-height:38px!important;padding:0 6px!important;display:flex;align-items:center;justify-content:center;gap:7px;font-size:15px!important}#sheet .seg button[aria-pressed=true]{background:var(--sun);color:var(--ink)}.seg .gl{width:12px;height:12px;filter:none}
@media(orientation:landscape){#sheet>div{width:min(560px,100%);grid-template-columns:1fr 1fr;gap:10px 16px;padding:14px 16px}#sheet h2,#sheet .two{grid-column:1/-1}#sheet .two{grid-template-columns:1fr 1fr}#sheet .full{grid-column:1/-1}#sheet button{padding:0 8px}}
@media(prefers-reduced-motion:reduce){#pp *{transition:none!important}}`;
  const DEF = PADS[id], KEEP = 'phonepad';
  const store = () => { try { return JSON.parse(localStorage.getItem(KEEP)) || {}; } catch (e) { return {}; } }, keep = o => { try { localStorage.setItem(KEEP, JSON.stringify(o)); } catch (e) { /* not kept */ } };
  if (!phone || !DEF || DEF.noDeck || !/^(https?|file):/.test(location.protocol)) return;
  let host = null; try { for (let w = window, n = 0; n < 5 && w !== w.parent; n++) { w = w.parent; if (w.PhonePad) { host = w.PhonePad; break; } } } catch (e) { /* somebody else's page */ }
  // The controller is a choice: on, off in this game, or off in every game. While it is off a small tab on the edge turns it back on.
  const chosen = () => { const s = store(); return s.none ? (s.on || []).includes(id) : !(s.off || []).includes(id); };
  const choose = v => { const s = store(), drop = k => { s[k] = (s[k] || []).filter(x => x !== id); }; drop('on'); drop('off'); if (v === 'none') { s.none = true; s.on = []; } else if (v === 'all') { s.none = false; s.off = []; } else if (v) { if (s.none) s.on.push(id); } else if (!s.none) s.off.push(id); keep(s); };
  const TAB = me && 'tab' in me.dataset;   // put in by picks/play.html, for a game whose own page does not load this file
  if (!host && (TAB || !chosen())) { if (!chosen()) offer(); return; }
  if (!host) { shell(); return; }
  if (host.id !== id) return;

  /* ================= inside the game: the pad arrives as a controller ================= */
  const conf = DEF;
  // the browser's own clocks, kept from before the game kit's pause stops them
  const clock = performance.now.bind(performance), wait = window.setTimeout.bind(window), raf = window.requestAnimationFrame.bind(window);
  document.documentElement.classList.add('phone-view');

  /* ---------- the picture ---------- */
  // Phones report three dots to the pixel. Two look the same at arm's length and cost less than half as much to draw.
  const cap = conf.dpr || 2;
  if (devicePixelRatio > cap) try { Object.defineProperty(window, 'devicePixelRatio', { configurable: true, get: () => cap }); } catch (e) { /* stays as it is */ }

  // Some engines put their own buttons on the picture as soon as they see a touch screen.
  if (conf.mouse) for (let o = window; o; o = Object.getPrototypeOf(o)) for (const k of ['ontouchstart', 'ontouchend', 'ontouchmove', 'ontouchcancel']) try { delete o[k]; } catch (e) { /* cannot be hidden */ }

  // Games with the shared "Mobile mode" shrink their picture to make room for buttons of their own. Here the picture has the whole screen.
  try { const get = Storage.prototype.getItem; Storage.prototype.getItem = function (k) { return k === 'mm:v1' ? '{"on":false}' : get.apply(this, arguments); }; } catch (e) { /* as it was */ }

  // And some draw them as soon as the screen says it is used with a finger.
  if (conf.fine) { const ask = window.matchMedia.bind(window), none = () => { }; window.matchMedia = q => /pointer:\s*coarse/.test(q) ? { matches: false, media: q, onchange: null, addListener: none, removeListener: none, addEventListener: none, removeEventListener: none, dispatchEvent: () => false } : ask(q); }

  /* ---------- the look ---------- */
  const css = document.createElement('style');
  css.textContent = `html.phone-view,html.phone-view body{-webkit-text-size-adjust:100%;text-size-adjust:100%;-webkit-tap-highlight-color:transparent;overscroll-behavior:none}
/* --phone-b, --phone-l and --phone-r say how far the controls reach in from the bottom and the sides; they are set below */
html.phone-view .phone-hud{left:var(--phone-left,0px)!important;right:var(--phone-right,0px)!important;top:var(--phone-top,0px)!important;width:auto!important}
html.phone-view .phone-hush{visibility:hidden!important}screen-full,#tk{display:none!important}html.phone-play :is([id^=fb-][id$=-b],.rk-open){visibility:hidden!important}html.phone-view .phone-gone{display:none!important}
html.phone-view canvas,html.phone-view button{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
html.phone-view button,html.phone-view a,html.phone-view select,html.phone-view label{touch-action:manipulation}
${conf.zoomInputs === false ? '' : 'html.phone-view input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=color]),html.phone-view textarea,html.phone-view select{font-size:max(16px,1em)}'}
${conf.hide ? `html.phone-view :is(${conf.hide}){display:none!important}` : ''}
${conf.touch ? `html.phone-view :is(${conf.touch}),html.phone-view :is(${conf.touch}) *{visibility:hidden!important;pointer-events:none!important}` : ''}
${conf.hidePlay ? `html.phone-play :is(${conf.hidePlay}){display:none!important}` : ''}
${conf.css || ''}`;
  const addCss = () => { (document.head || document.documentElement).appendChild(css); };
  addCss(); addEventListener('DOMContentLoaded', addCss);   // last in line, so it wins

  // The frame measures the notch and the home bar and passes them on, so they are right in every browser.
  const ENV = /(?:env|constant)\(\s*safe-area-inset-(top|right|bottom|left)\s*(?:,[^()]*)?\)/g, done = new WeakSet();
  let knows = !!conf.safe;
  // Lettering keeps clear of the notch and of the small keys down the two edges. A game that never thought about either has its
  // display drawn in; if that cannot be done, the whole picture is kept just clear of the notch.
  let told = '', hud = null;
  const tell = () => {
    const v = host.insets(), q = host.reach(), s = v.join() + q.b + ',' + q.l + ',' + q.r; if (s !== told) { told = s; const S = document.documentElement.style; ['top', 'right', 'bottom', 'left'].forEach((k, n) => S.setProperty('--phone-' + k, v[n] + 'px')); for (const k in q) S.setProperty('--phone-' + k, q[k] + 'px'); }
    if (!knows && !hud && typeof conf.play === 'string') for (const e of document.querySelectorAll(conf.play)) { const c = getComputedStyle(e), r = e.getBoundingClientRect(); if (/fixed|absolute/.test(c.position) && r.width >= innerWidth * .97 && r.height >= innerHeight * .9 && ![...e.children].some(x => getComputedStyle(x).position === 'fixed')) { hud = e; e.classList.add('phone-hud'); } }
    host.shy(!knows && !hud);
  };
  const flat = rules => { for (const r of rules) { if (r.style && r.style.cssText.includes('safe-area-inset')) { if (!conf.shy && !/#sd|\.phone/.test(r.selectorText || '')) knows = true; r.style.cssText = r.style.cssText.replace(ENV, 'var(--phone-$1,0px)'); } if (r.cssRules && r.cssRules.length) flat(r.cssRules); } };
  const sweep = () => { for (const s of document.styleSheets) { if (done.has(s)) continue; try { const r = s.cssRules; if (!r.length) continue; done.add(s); flat(r); } catch (e) { done.add(s); } } };
  let due = 0; const later = () => { if (!due) due = wait(() => { due = 0; sweep(); }, 30); };
  new MutationObserver(m => { for (const x of m) for (const n of x.addedNodes) if (n.nodeName === 'STYLE' || n.nodeName === 'LINK') { later(); n.addEventListener('load', later); return; } }).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('DOMContentLoaded', () => { sweep(); tell(); }); addEventListener('load', () => { sweep(); tell(); }); addEventListener('resize', () => { tell(); wait(tell, 350); }); setInterval(() => { if (!document.hidden && document.body) tell(); }, 900);

  // Games greet a controller with a message. On a phone there is none to greet, so for a moment that message stays unseen.
  const GREET = /^\W*(xbox-style buttons|controller (ready|connected|found|on\b)|gamepad (ready|connected)|WASD\b)/i, quiet = new Set();
  const hushOne = n => { const e = n && (n.nodeType === 3 ? n.parentElement : n.nodeType === 1 ? n : null); if (!e || e === document.body || quiet.has(e)) return; const t = (e.textContent || '').trim(); if (t.length < 260 && GREET.test(t)) { quiet.add(e); e.classList.add('phone-hush'); const w = setInterval(() => { if (!e.isConnected || !GREET.test((e.textContent || '').trim())) { clearInterval(w); quiet.delete(e); e.classList.remove('phone-hush'); } }, 150); } };
  let ears = null, earsOff = 0;
  const hush = () => { if (!ears && document.body) { for (const e of document.querySelectorAll('div,p,span,small,li')) if (e.children.length < 4) hushOne(e); ears = new MutationObserver(m => { for (const x of m) { hushOne(x.target); for (const n of x.addedNodes) hushOne(n); } }); ears.observe(document.body, { childList: true, subtree: true, characterData: true }); } clearTimeout(earsOff); earsOff = wait(() => { if (ears) ears.disconnect(); ears = null; }, 5000); };

  // An iPhone has no full screen for pages, and an Android phone is in it already, so a button for it would do nothing.
  const FULL = /^[^a-z]*(go |enter )?full[ -]?screen[^a-z]*(on|off)?[^a-z]*(f|f11)?$/i;
  const noFull = () => { for (const b of document.querySelectorAll('button,a,[role=button]')) if (!b.classList.contains('phone-gone') && b.textContent.length < 40 && (FULL.test(b.textContent.trim()) || !/[a-z]{3}/i.test(b.textContent) && FULL.test((b.getAttribute('aria-label') || b.title || '').trim()))) b.classList.add('phone-gone'); };
  addEventListener('load', noFull); setInterval(() => { if (!document.hidden) noFull(); }, 1500);

  /* ---------- the controller ---------- */
  const real = navigator.getGamepads ? navigator.getGamepads.bind(navigator) : () => [], seen = () => { try { return [...real()].filter(p => p && p.connected); } catch (e) { return []; } };
  const pad = () => { const s = host.state, now = clock(); return { id: 'Phone controls (STANDARD GAMEPAD)', index: 0, connected: true, mapping: 'standard', timestamp: now, axes: s.axes.slice(), buttons: s.buttons.map(v => ({ pressed: v > .1, touched: v > 0, value: v })), vibrationActuator: null, hapticActuators: [] }; };
  if (!conf.noPad) {
    // A real controller always comes first.
    const get = () => { host.reads++; const r = seen(); return r.length ? [...r, null, null, null].slice(0, 4) : host.padOn ? [pad(), null, null, null] : [null, null, null, null]; };
    try { Object.defineProperty(navigator, 'getGamepads', { configurable: true, value: get }); } catch (e) { navigator.getGamepads = get; }
    host.onPad = on => { const e = new Event(on ? 'gamepadconnected' : 'gamepaddisconnected'); e.gamepad = pad(); hush(); dispatchEvent(e); };
  }
  // The game keeps running while a thumb is on the controls outside its frame.
  Document.prototype.hasFocus = () => !document.hidden;
  addEventListener('blur', e => { if (e.target === window && !document.hidden) e.stopImmediatePropagation(); }, true);

  /* ---------- touches on the picture, passed in by the frame ---------- */
  const caps = new Map(), P = Element.prototype, set = P.setPointerCapture, rel = P.releasePointerCapture, has = P.hasPointerCapture;
  P.setPointerCapture = function (n) { if (n >= 9000) { caps.set(n, this); return; } try { set.call(this, n); } catch (e) { /* the finger has already gone */ } };
  P.releasePointerCapture = function (n) { if (n >= 9000) { caps.delete(n); return; } try { rel.call(this, n); } catch (e) { /* same */ } };
  P.hasPointerCapture = function (n) { return n >= 9000 ? caps.get(n) === this : has.call(this, n); };
  const live = new Map(), at = (x, y) => document.elementFromPoint(x, y) || document.body;
  const ptr = (type, t, el, up) => (caps.get(t.pid) || el).dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, view: window, pointerId: t.pid, pointerType: 'touch', isPrimary: t.first, clientX: t.x, clientY: t.y, screenX: t.x, screenY: t.y, movementX: t.x - t.lx, movementY: t.y - t.ly, button: type === 'pointermove' ? -1 : 0, buttons: up ? 0 : 1, pressure: up ? 0 : .5, width: 20, height: 20 }));
  const tch = (type, t, end) => { if (typeof Touch !== 'function' || typeof TouchEvent !== 'function') return true; try { const mk = q => new Touch({ identifier: q.pid, target: q.el, clientX: q.x, clientY: q.y, pageX: q.x + scrollX, pageY: q.y + scrollY, screenX: q.x, screenY: q.y, radiusX: 10, radiusY: 10, force: .5 }), all = [...live.values()].filter(q => !(end && q === t)).map(mk); return t.el.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, composed: true, view: window, touches: all, targetTouches: all.filter(q => q.target === t.el), changedTouches: [mk(t)] })); } catch (e) { return true; } };
  const mse = (type, t, el, b) => el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, composed: true, view: window, clientX: t.x, clientY: t.y, screenX: t.x, screenY: t.y, button: 0, buttons: b, detail: 1 }));
  // The one finger that is the mouse. A real mouse sends each move twice, as a pointer event and as a mouse event, and engines
  // differ in which they follow: Godot takes its buttons from one and its moves from the other. iPhones leave out how far it moved.
  let held = null, hand = null;
  const act = (what, t, el, b) => {
    const dx = t.x - t.lx, dy = t.y - t.ly, e = new PointerEvent('pointer' + what, { bubbles: true, cancelable: true, composed: true, view: window, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: t.x, clientY: t.y, screenX: t.x, screenY: t.y, movementX: dx, movementY: dy, button: what === 'down' || what === 'up' ? 0 : -1, buttons: b, pressure: b ? .5 : 0 });
    if (e.movementX !== dx || e.movementY !== dy) try { Object.defineProperty(e, 'movementX', { value: dx }); Object.defineProperty(e, 'movementY', { value: dy }); } catch (x) { /* cannot be told */ }
    el.dispatchEvent(e); mse('mouse' + what, t, el, b);
  };
  const rolls = el => { for (; el && el !== document.body; el = el.parentElement) if (el.scrollHeight > el.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return el; return null; };
  host.touch = (kind, n, x, y) => {
    if (conf.mouse) {
      if (kind === 'down') { if (held !== null) return; held = n; const t = hand = { x, y, lx: x, ly: y }, el = at(x, y); act('over', t, el, 0); act('move', t, el, 0); act('down', t, el, 1); return; }
      if (n !== held) return; const t = hand, el = at(x, y); t.lx = t.x; t.ly = t.y; t.x = x; t.y = y;
      if (kind === 'move') { act('move', t, el, 1); return; }
      held = null; act('up', t, el, 0); if (kind === 'up') mse('click', t, el, 0); return;
    }
    if (kind === 'down') {
      const el = at(x, y), t = { pid: 9000 + n, el, x, y, lx: x, ly: y, x0: x, y0: y, t0: clock(), first: !live.size, roll: rolls(el) }; live.set(n, t);
      ptr('pointerover', t, el); ptr('pointerdown', t, el); t.ok = tch('touchstart', t); return;
    }
    const t = live.get(n); if (!t) return;
    if (kind === 'move') { t.lx = t.x; t.ly = t.y; t.x = x; t.y = y; if (Math.hypot(x - t.x0, y - t.y0) > 10) t.moved = true; if (t.roll && t.moved) t.roll.scrollTop -= t.y - t.ly; ptr('pointermove', t, t.el); tch('touchmove', t); return; }
    t.lx = t.x; t.ly = t.y; ptr(kind === 'up' ? 'pointerup' : 'pointercancel', t, t.el, true); const ok = tch(kind === 'up' ? 'touchend' : 'touchcancel', t, true); live.delete(n); caps.delete(t.pid);
    if (kind === 'up' && !t.moved && t.ok && ok && clock() - t.t0 < 700) { const el = at(t.x, t.y); mse('mousemove', t, el, 0); mse('mousedown', t, el, 1); mse('mouseup', t, el, 0); mse('click', t, el, 0); }
  };
  // A key on the deck can stand in for a button the game draws on its picture.
  host.click = sel => { for (const e of document.querySelectorAll(sel)) if (e.click) { e.click(); return; } };
  host.say = name => dispatchEvent(new Event(name));
  host.wheel = by => { const c = at(innerWidth / 2, innerHeight / 2); c.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, view: window, deltaY: by, clientX: innerWidth / 2, clientY: innerHeight / 2 })); };
  host.key = (code, down) => {
    let doc = document, win = window; if (conf.frame) try { const f = document.querySelector(conf.frame); if (f && f.contentDocument && f.contentDocument.body) { doc = f.contentDocument; win = f.contentWindow; } } catch (e) { /* not ours to reach */ }
    const k = /^Key/.test(code) ? code.slice(3).toLowerCase() : /^Digit/.test(code) ? code.slice(5) : { Space: ' ', ShiftLeft: 'Shift', ControlLeft: 'Control', BracketLeft: '[', BracketRight: ']', Slash: '/', Semicolon: ';', Minus: '-', Equal: '=' }[code] || code;
    const n = /^Key/.test(code) ? code.charCodeAt(3) : /^Digit/.test(code) ? code.charCodeAt(5) : { Space: 32, ShiftLeft: 16, ControlLeft: 17, Escape: 27, Enter: 13, Tab: 9, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }[code] || 0;
    const e = new win.KeyboardEvent(down ? 'keydown' : 'keyup', { bubbles: true, cancelable: true, composed: true, view: win, code, key: k, shiftKey: code === 'ShiftLeft' && down }); for (const p of ['keyCode', 'which']) Object.defineProperty(e, p, { get: () => n });
    (doc.activeElement || doc.body || doc).dispatchEvent(e);
  };

  /* ---------- menus scroll under a finger ---------- */
  // Many games swallow every touch, which also stops their own lists from scrolling. When a finger has gone 30 pixels and the list
  // under it has not moved by itself, it is moved from here, and the button under the finger is not pressed.
  let drag = null; const room = e => { for (; e && e.nodeType === 1; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 4 && (e === document.scrollingElement ? !/hidden|clip/.test(getComputedStyle(e).overflowY + getComputedStyle(document.body).overflowY) : /auto|scroll/.test(getComputedStyle(e).overflowY))) return e; return null; };
  addEventListener('touchstart', e => { const t = e.touches[0], S = e.isTrusted && e.touches.length === 1 && e.target.tagName !== 'INPUT' && room(e.target); drag = S ? { S, y: t.clientY, x: t.clientX, top: S.scrollTop, on: false } : null; }, { capture: true, passive: true });
  addEventListener('touchmove', e => {
    if (!drag || !e.isTrusted) return; const t = e.touches[0], dy = drag.y - t.clientY;
    if (!drag.on) { if (Math.abs(dy) < 30 || Math.abs(t.clientX - drag.x) > Math.abs(dy)) return; if (Math.abs(drag.S.scrollTop - drag.top) > 2 || (dy < 0 ? drag.top <= 0 : drag.top >= drag.S.scrollHeight - drag.S.clientHeight - 1)) { drag = null; return; } drag.on = true; drag.y = t.clientY; }
    drag.v = (drag.v || 0) * .6 + (drag.y + drag.top - t.clientY - drag.S.scrollTop) * .4; drag.S.scrollTop = drag.top + drag.y - t.clientY; e.stopImmediatePropagation();
  }, { capture: true, passive: true });
  addEventListener('touchend', e => {
    const d = drag; drag = null; if (!d || !d.on) return; e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault();
    let v = d.v || 0; const glide = () => { if (Math.abs(v) < .5 || drag) return; d.S.scrollTop += v; v *= .94; raf(glide); }; glide();
  }, { capture: true, passive: false });

  /* ---------- playing, or in a menu? ---------- */
  // Games that came with the shared "Mobile mode" say for themselves whether they are being played. Their menus are painted on the picture, so nothing else can tell.
  let says = null; try { let M; Object.defineProperty(window, 'MobileMode', { configurable: true, get: () => M, set: v => { M = v; if (v && typeof v.init === 'function') { const f = v.init; v.init = function (c) { if (c && typeof c.playing === 'function') says = c.playing; return f.apply(this, arguments); }; } } }); } catch (e) { /* as it was */ }
  const seenEl = e => { if (!e.isConnected) return false; const r = e.getBoundingClientRect(); if ((r.width < 2 || r.height < 2) && getComputedStyle(e).display !== 'none') return [...e.children].some(seenEl); if (r.width < 2 || r.height < 2 || r.right <= 0 || r.bottom <= 0 || r.left >= innerWidth || r.top >= innerHeight) return false; for (let q = e; q && q !== document; q = q.parentElement) { const s = getComputedStyle(q); if (s.display === 'none' || s.opacity < .05) return false; if (q === e && s.visibility === 'hidden') return false; } return true; };
  const laid = e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).display !== 'none'; };
  const any = sel => { for (const e of document.querySelectorAll(sel)) if (seenEl(e)) return true; return false; };
  const stage = e => { if (!e) return false; if (e === document.body || e === document.documentElement || e.nodeName === 'CANVAS') return true; const r = e.getBoundingClientRect(); if (r.width * r.height < innerWidth * innerHeight * .8) return false; if (e.querySelector('canvas')) return true; const s = getComputedStyle(e); return s.backgroundImage === 'none' && /^rgba\(.*, 0(\.0\d*)?\)$|^transparent$/.test(s.backgroundColor) && ![...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()); };
  // two wide buttons in sight make a menu
  const wide = () => { let n = 0; for (const b of document.querySelectorAll('button,a[href],[role=button]')) { const r = b.getBoundingClientRect(); if (r.width >= 120 && r.height >= 30 && r.width < innerWidth * .97 && r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0 && seenEl(b) && ++n > 1) return true; } return false; };
  const guess = () => { let n = 0; if (wide()) return false;
    for (const [x, y] of [[.5, .5], [.5, .34], [.3, .6], [.7, .6], [.5, .75]]) { const e = document.elementFromPoint(innerWidth * x, innerHeight * y); if (stage(e) || [...shifts.keys()].some(g => g.contains(e))) n++; } return n >= 4; };
  // a sheet of buttons over the whole picture, like a pause menu or the settings, is a menu in every game
  const ACTS = 'button,a[href],input,select,[role=button],[tabindex]:not([tabindex="-1"])', sheet = () => { if (window.GameKit && window.GameKit.open) return true; let n = 0, top = null, kit = 0; for (const [x, y] of [[.5, .5], [.5, .3], [.28, .6], [.72, .6]]) { const hit = document.elementFromPoint(innerWidth * x, innerHeight * y); if (hit && hit.tagName.includes('-') && ++kit > 2) return true;   // the shared menus live in parts of their own
      for (let q = hit; q && q !== document.body && q !== document.documentElement; q = q.parentElement) { const r = q.getBoundingClientRect(); if (r.width < innerWidth * .9 || r.height < innerHeight * .8 || !/fixed|absolute/.test(getComputedStyle(q).position)) continue; if (![...q.querySelectorAll('canvas')].some(c => c.clientWidth * c.clientHeight > innerWidth * innerHeight * .4)) { n++; top = q; } break; } } return n > 2 && [...top.querySelectorAll(ACTS)].filter(seenEl).length > 1; };
  const playing = () => { try { if (any('dialog[open],.rk-sheet')) return false; if (sheet()) return false; if (says && !conf.always) return !!says(); if (typeof conf.play === 'function') return !!conf.play(window, document, any); if (conf.play && !document.querySelector(conf.play)) return !(conf.menu && any(conf.menu)) && guess(); if (conf.play && !any(conf.play)) return false; if (conf.menu && any(conf.menu)) return false; if (conf.touch && ![...document.querySelectorAll(conf.touch)].some(laid)) return false; if (conf.play) return true; if (conf.menu || conf.touch) return !wide(); return guess(); } catch (e) { return false; } };
  host.probe = { any, seenEl, playing, window };
  host.ready(window);
  // The first tap also puts an Android phone in full screen. iPhones have none for pages.
  addEventListener('touchend', () => host.full(), { capture: true, passive: true });
  // The game kit has thumb controls of its own, drawn where no style sheet reaches.
  const kit = () => { const k = document.querySelector('game-kit'), r = k && k.shadowRoot; if (!r || r.querySelector('[data-pad]')) return; const c = document.createElement('style'); c.dataset.pad = ''; c.textContent = '#p{display:none!important}' + (conf.pause === null ? '' : ':host([data-playing]) #tab{display:none!important}'); r.append(c); }; addEventListener('load', kit); wait(kit, 1500);
  const credit = p => { const e = document.getElementById('jorj-made-by'); if (e) e.style.setProperty('visibility', p ? 'hidden' : 'visible', 'important'); };   // the credit line makes room while playing

  /* ---------- the game's own display keeps clear of the controls ---------- */
  // While playing, anything of the game's that sits under a control (a score, a map, a text box, a button) is moved by the shortest way that is
  // free. Labels that follow something in the world are left alone. In a menu everything goes back, and the small tab on the edge looks for a free spot.
  const SOLID = /^(IMG|SVG|BUTTON|INPUT|SELECT|METER|PROGRESS|CANVAS)$/i, SKIP = /^(SCRIPT|STYLE|LINK|TEMPLATE|VIDEO|IFRAME|GAME-KIT|SCREEN-FULL|NOSCRIPT)$/, shifts = new Map(), roams = new WeakMap();
  const seenParts = () => {
    const out = [], W = innerWidth, H = innerHeight; let n = 0;
    const walk = (e, dim) => { for (const c of e.children) { if (++n > 1600) return; if (SKIP.test(c.tagName) || c.id === 'jorj-made-by') continue; const s = getComputedStyle(c); if (s.display === 'none') continue; const o = dim * s.opacity; if (o < .08) continue; const r = c.getBoundingClientRect(), big = r.width * r.height > W * H * .4 || r.height > H * .6, on = s.visibility !== 'hidden' && r.width > 3 && r.height > 3 && r.right > 0 && r.bottom > 0 && r.left < W && r.top < H;
      const back = s.backgroundImage !== 'none' || !/^(transparent|rgba\(.*, 0(\.0\d*)?\))$/.test(s.backgroundColor) || parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none' && !/, 0\)$/.test(s.borderTopColor), words = [...c.childNodes].some(q => q.nodeType === 3 && q.data.trim());
      if (on && !big && (SOLID.test(c.tagName) || words || back && !(r.width > W * .96 && (r.top < 2 || r.bottom > H - 2)))) out.push({ e: c, r }); if (!/^(SVG|BUTTON|CANVAS)$/i.test(c.tagName)) walk(c, o); } };
    if (document.body) walk(document.body, 1); return out;
  };
  const meets = (a, b, g = 0) => a.left < b.right + g && a.right > b.left - g && a.top < b.bottom + g && a.bottom > b.top - g, by = (r, x, y) => ({ left: r.left + x, right: r.right + x, top: r.top + y, bottom: r.bottom + y, width: r.width, height: r.height });
  const size = (r, x, y, k) => ({ left: x + (r.left - x) * k, right: x + (r.right - x) * k, top: y + (r.top - y) * k, bottom: y + (r.bottom - y) * k, width: r.width * k, height: r.height * k });
  // the biggest group a part belongs to that is still a small thing on the screen
  const groupOf = e => { const W = innerWidth, H = innerHeight; let m = e; for (let q = e.parentElement; q && q !== document.body && q !== document.documentElement; q = q.parentElement) { const r = q.getBoundingClientRect(); if (r.width * r.height > W * H * .36 || r.height > H * .5) break; m = q; } return m; };
  const undo = (e, s) => { if (s.was) e.style.translate = s.was; else e.style.removeProperty('translate'); if (s.k !== 1) e.style.removeProperty('scale'); shifts.delete(e); }, putBack = () => { for (const [e, s] of [...shifts]) undo(e, s); };
  const clear = () => {
    const boxes = host.boxes(); if (!boxes.length) return; const W = innerWidth, H = innerHeight, key = W + 'x' + H; if (clear.key !== key) { putBack(); clear.key = key; return; }
    for (const e of shifts.keys()) if (!e.isConnected) shifts.delete(e);
    const parts = seenParts(), groups = new Map(); for (const p of parts) { const g = groupOf(p.e); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(p); }
    for (const [g, ps] of [...groups]) { const t = Math.min(...ps.map(p => p.r.top)), b = Math.max(...ps.map(p => p.r.bottom)), l = Math.min(...ps.map(p => p.r.left)), q = Math.max(...ps.map(p => p.r.right)); if (ps.length > 1 && (b - t > H * .5 || (b - t) * (q - l) > W * H * .36)) { groups.delete(g); for (const p of ps) { const k = ps.find(o => o !== p && o.e.contains(p.e)); if (!k) groups.set(p.e, ps.filter(o => p.e.contains(o.e)).map(o => o.r)); } } else groups.set(g, ps.map(p => p.r)); }
    const all = [], put = (c, v) => { for (const o of c) { if (v) { const k = v.k || 1, was = o.s ? o.s.was : o.g.style.translate || ''; if (o.s && o.s.k !== k) undo(o.g, o.s); shifts.set(o.g, { x: v.x, y: v.y, k, was }); o.g.style.setProperty('translate', `${Math.round(v.x)}px ${Math.round(v.y)}px`, 'important'); if (k !== 1) o.g.style.setProperty('scale', k.toFixed(3), 'important'); } else if (o.s) undo(o.g, o.s); } };
    for (const [g, rs] of groups) {
      const s = shifts.get(g), gr = g.getBoundingClientRect(), mx = (gr.left + gr.right) / 2 - (s ? s.x : 0), my = (gr.top + gr.bottom) / 2 - (s ? s.y : 0), home = !s ? rs : s.k === 1 ? rs.map(r => by(r, -s.x, -s.y)) : rs.map(r => size(by(r, -s.x, -s.y), mx, my, 1 / s.k)), U = home.reduce((a, r) => ({ left: Math.min(a.left, r.left), top: Math.min(a.top, r.top), right: Math.max(a.right, r.right), bottom: Math.max(a.bottom, r.bottom) }), { left: 1e9, top: 1e9, right: -1e9, bottom: -1e9 });
      const m = roams.get(g) || { x: U.left, y: U.bottom, n: 0, t: 0 }; roams.set(g, m); const gone = Math.hypot(U.left - m.x, U.bottom - m.y); m.x = U.left; m.y = U.bottom; if (gone > 3) { m.n = Math.min(9, m.n + 1); m.t = 0; } else if (++m.t > 2 && m.n) m.n--;
      if (m.n > 6) put([{ g, s }]); else all.push({ g, s, home, U, mx, my, still: m.t > 0, now: rs });   // the ones that keep moving follow something
    }
    // things that touch each other, like a face and its frame, go together
    const sets = []; for (const o of all) { const mine = sets.filter(c => c.some(q => meets(q.U, o.U, 3))); const c = [o].concat(...mine); for (const q of mine) sets.splice(sets.indexOf(q), 1); sets.push(c); }
    for (const c of sets) {
      const home = [].concat(...c.map(o => o.home)), under = rs => rs.some(r => boxes.some(b => meets(r, b, -3)));
      if (!under(home)) { put(c); continue; } if (c.some(o => !o.still)) continue; if (c.every(o => o.s) && !under([].concat(...c.map(o => o.now)))) continue;
      const U = c.reduce((a, o) => ({ left: Math.min(a.left, o.U.left), top: Math.min(a.top, o.U.top), right: Math.max(a.right, o.U.right), bottom: Math.max(a.bottom, o.U.bottom) }), c[0].U), top = host.insets()[0] + 2;
      const xs = [0], ys = [0]; for (const b of boxes) { ys.push(b.top - U.bottom - 7); xs.push(b.right - U.left + 7, b.left - U.right - 7); } const others = [].concat(...sets.filter(q => q !== c).map(q => [].concat(...q.map(o => o.now))));
      let best = null, cost = 1e9; for (const y of ys) for (const x of xs) { if (y > 0 || !x && !y) continue; let k = Math.abs(x) * 1.15 + Math.abs(y); if (k >= cost || x && (U.left + x < 2 || U.right + x > W - 2) || U.top + y < top) continue; const at = home.map(r => by(r, x, y)); if (at.some(r => boxes.some(b => meets(r, b, 1)))) continue; if (at.some(r => others.some(o => meets(r, o)))) k += 900; if (k < cost) { cost = k; best = { x, y }; } }
      // on its side, something wide can also be drawn smaller, to fit between the two thumbs
      if (W > H && c.length === 1) { const mid = (U.left + U.right) / 2, near = boxes.filter(b => b.top < U.bottom + 4 && b.bottom > U.top - 60 && b.right - b.left < W * .4), L = Math.max(0, ...near.filter(b => (b.left + b.right) / 2 < W * .36).map(b => b.right)) + 8, R = Math.min(W, ...near.filter(b => (b.left + b.right) / 2 > W * .64).map(b => b.left)) - 8, k = (R - L) / (U.right - U.left); if (k >= .58 && k < 1 && Math.abs(mid - W / 2) < W * .2) { const o = c[0], V = size(U, o.mx, o.my, k), low = Math.min(H, ...boxes.filter(b => b.left < R && b.right > L && b.top > V.top).map(b => b.top)) - 6, x = L - V.left, y = Math.min(0, low - V.bottom), d = 70 + (1 - k) * 300 + Math.abs(y); if (d < cost && !home.map(r => by(size(r, o.mx, o.my, k), x, y)).some(r => boxes.some(b => meets(r, b, 1)))) { cost = d; best = { x, y, k }; } } }
      if (best) put(c, best);
    }
  };
  const edge = () => { if (window.GameKit && window.GameKit.open) return host.edge(false, null); const parts = seenParts().map(p => p.r), W = innerWidth, H = innerHeight, tap = [...document.querySelectorAll('button,a[href],input,select,textarea,[role=button],[onclick]')].map(e => e.getBoundingClientRect()).filter(r => r.width > 4 && r.height > 4 && r.right > 0 && r.left < W && r.bottom > 0 && r.top < H && r.width * r.height < W * H * .5), k = document.querySelector('game-kit'), t = k && k.shadowRoot && k.shadowRoot.querySelector('#tab'), q = t && t.getBoundingClientRect(); if (q && q.width) { parts.push(q); tap.push(q); }
    for (const list of [parts, tap]) for (const right of [false, true]) for (const y of [.64, .54, .74, .44, .34, .84, .24, .14, .92]) { const r = { left: right ? W - 23 : 0, right: right ? W : 23, top: y * H - 2, bottom: y * H + 50 }; if (r.bottom < H && !list.some(o => meets(o, r))) return host.edge(right, y); } };
  let calm = 0; setInterval(() => { if (document.hidden || !document.body) return; if (last) { if (since && clock() - since > 700) clear(); } else { if (shifts.size) putBack(); if (++calm % 2) edge(); } }, 450);

  // A game with a small window of its own fills the screen instead.
  const whole = () => { const B = window.Box; try { if (!B || typeof B.set !== 'function') return; if ('third' in B) { if (B.third) B.set(false); } else if (typeof B.mode === 'string' && B.mode !== 'full') B.set('full'); } catch (e) { /* as it was */ } }; addEventListener('load', () => { wait(whole, 300); wait(whole, 3000); });
  let last = null, since = 0;
  setInterval(() => { if (document.hidden) return; const p = document.body && document.readyState !== 'loading' ? playing() : false, now = clock(); if (p !== last) { last = p; since = now; } if (now - since >= (p ? 220 : 90)) { document.documentElement.classList.toggle('phone-play', p); const k = document.querySelector('game-kit'); if (k) k.toggleAttribute('data-playing', p); credit(p); host.playing(p); } }, 80);

  /* ================= switched off: the way back ================= */
  function offer() {
    const put = () => {
      const h = document.createElement('phone-controller'), q = h.attachShadow({ mode: 'open' }); h.style.cssText = 'position:fixed;left:0;top:64%;z-index:2147483000;display:block';
      q.innerHTML = '<style>div{display:flex;align-items:center;font:600 15px/1.1 system-ui,sans-serif;color:#fff6df;background:#1f2d2bd9;border:1.5px solid #fff6df80;border-left:0;border-radius:0 13px 13px 0;opacity:.6;touch-action:manipulation;-webkit-tap-highlight-color:transparent}:host([right]) div{border:1.5px solid #fff6df80;border-right:0;border-radius:13px 0 0 13px}div.open{opacity:1}button{font:inherit;color:inherit;background:none;border:0;min-height:46px;padding:0 12px 0 0}button:first-child{width:26px;padding:0;display:grid;place-items:center}svg{width:17px;height:17px;fill:#ffc91f}button+button{display:none}.open button+button{display:block}b{display:block;font-weight:600}i{display:block;font:500 12px/1.2 system-ui,sans-serif;opacity:.75}</style><div><button aria-label="Phone controller" aria-expanded="false"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 4h6a4 4 0 0 1 4 4.600l-.4 2.800a1.700 1.700 0 0 1-3 .8L10.300 10.500H5.700L4.400 12.200a1.700 1.700 0 0 1-3-.8L1 8.600A4 4 0 0 1 5 4zM4.400 6v1.100H3.300v1.200h1.100v1.100h1.200V8.300h1.100V7.100H5.600V6zM10.700 6.100a.9.900 0 1 0 0 1.800.9.900 0 0 0 0-1.800zm1.500 1.900a.9.900 0 1 0 0 1.800.9.900 0 0 0 0-1.800z"/></svg></button><button><b>Turn the phone controller on</b><i>The game starts again</i></button></div>';
      const box = q.querySelector('div'), [a, b] = q.querySelectorAll('button'); let t = 0;
      a.addEventListener('click', () => { const on = box.classList.toggle('open'); a.setAttribute('aria-expanded', on); clearTimeout(t); if (on) t = setTimeout(() => box.classList.remove('open'), 6000); });
      b.addEventListener('click', () => { choose(true); if (TAB) parent.location.reload(); else location.reload(); });
      for (const n of ['touchstart', 'touchend', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click']) h.addEventListener(n, e => e.stopPropagation());
      document.body.append(h);
      // never on top of something that can be tapped
      const settle = () => { if (document.hidden || box.classList.contains('open')) return; if (!h.isConnected) document.body.append(h); const W = innerWidth, H = innerHeight, k = document.querySelector('game-kit'), g = k && k.shadowRoot && k.shadowRoot.querySelector('#tab'), L = [...document.querySelectorAll('button,a[href],input,select,textarea,[role=button],[onclick]'), ...(g ? [g] : [])].map(e => e.getBoundingClientRect()).filter(r => r.width > 4 && r.height > 4 && r.width * r.height < W * H * .5);
        for (const right of [false, true]) for (const y of [.64, .5, .4, .3, .2, .76, .86, .1]) { const l = right ? W - 30 : 0, c = y * H; if (c + 50 > H || L.some(r => r.left < l + 30 && r.right > l && r.top < c + 50 && r.bottom > c - 2)) continue; h.toggleAttribute('right', right); h.style.left = right ? 'auto' : '0'; h.style.right = right ? '0' : 'auto'; h.style.top = y * 100 + '%'; return; } };
      settle(); setInterval(settle, 1500);
    };
    if (document.body) put(); else addEventListener('DOMContentLoaded', put);
  }

  /* ================= round the game: the controls ================= */
  function shell() {
    const conf = DEF, file = location.pathname, here = file.replace(/[^/]*$/, ''), src = file + location.search + (location.search ? '&' : '?') + MARK + location.hash;
    // the rest of this page is put away as plain text; the frame loads it again as the game
    document.write('<plaintext style="display:none">');
    const root = document.documentElement;
    const head = document.head || root.appendChild(document.createElement('head')), tag = (n, a) => { const e = document.createElement(n); for (const k in a) e[k] = a[k]; head.appendChild(e); return e; };
    for (const m of document.querySelectorAll('meta[name=viewport]')) m.remove();
    tag('meta', { name: 'viewport', content: 'width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no' });
    tag('style', { textContent: CSS });

    const BTN = { A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, SELECT: 8, START: 9, L3: 10, R3: 11, UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };
    const state = { axes: [0, 0, 0, 0], buttons: Array(17).fill(0) }, FACE = ['A', 'X', 'B', 'Y'], BUMP = ['LT', 'LB', 'RT', 'RB'], SHOW = { LT: 'L2', LB: 'L', RT: 'R2', RB: 'R' };
    const SHAPE = { Y: '<path d="M8 1.800 14.800 14H1.200z"/>', B: '<circle cx="8" cy="8" r="6.300"/>', A: '<path d="M2 2l12 12M14 2 2 14"/>', X: '<path d="M2 2h12v12H2z"/>' }, shape = k => `<svg class="gl" viewBox="0 0 16 16" aria-hidden="true">${SHAPE[k]}</svg>`;
    const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const set = Object.assign({ shape: false, see: 2 }, store());
    const box = document.createElement('div'); box.id = 'pp'; box.setAttribute('role', 'group');
    const PAUSE = conf.pause === null ? '' : conf.pause || 'START';

    /* ---------- which button goes where ---------- */
    // Every action sits where a controller has it. One with no place of its own takes the next free face button, then a shoulder.
    const at = {}, pills = [];
    (() => {
      const late = [], race = conf.move === 'steer', list = (conf.keys || []).map(([b, name, stay]) => ({ b, name, stay })), rest = (conf.more || []).map(([b, name, stay]) => ({ b, name, stay }));
      if (race) for (const k of [...list]) { const s = { RT: 'A', LT: 'X' }[k.b]; if (s && !at[s]) { at[k.b] = k; at[s] = k; list.splice(list.indexOf(k), 1); } }   // in a race the gas and the brake are under the thumb as well
      for (const k of list) if ((FACE.includes(k.b) || BUMP.includes(k.b)) && !at[k.b]) at[k.b] = k; else late.push(k);
      for (const k of rest) if ((FACE.includes(k.b) || BUMP.includes(k.b)) && !at[k.b]) at[k.b] = k; else pills.push(k);
      for (const k of late) { const s = FACE.find(f => !at[f]) || ['RB', 'LB', 'RT', 'LT'].find(f => !at[f]); if (s) at[s] = k; else pills.unshift(k); }
      if (conf.noPad) for (const k of pills.splice(0)) { const s = ['RB', 'LB', 'RT', 'LT', 'Y', 'B', 'X'].find(f => !at[f]); if (s) at[s] = k; else pills.push(k); }
      const v = conf.view; if (v && v[0]) for (const [b, name] of v[1] ? [[v[1], (v[2] || 'View') + (v[2] ? ' \u2212' : ' \u2039')], [v[0], (v[2] || 'View') + (v[2] ? ' +' : ' \u203a')]] : [[v[0], v[2] || 'View']]) if ((FACE.includes(b) || BUMP.includes(b)) && !at[b]) at[b] = { b, name }; else if (!Object.values(at).some(k => k.b === b) && !pills.some(k => k.b === b)) pills.push({ b, name });
      // the rest of the eight are still there, and still press what they say
      for (const s of [...FACE, ...BUMP]) if (!at[s] && !conf.noPad) at[s] = { b: s, name: '' };
    })();
    const attr = k => `data-b="${esc(k.b)}"${k.stay ? ' data-stay' : ''} aria-label="${esc(k.name || k.b)}"`;
    const label = n => n ? `<s${/[^\s-]{9}/.test(n) ? ' class="lg"' : ''}>${esc(n)}</s>` : '';
    const bt = s => at[s] ? `<div class="bt k a${s}" ${attr(at[s])}><b data-g="${s}"></b>${label(at[s].name)}</div>` : '';
    const tb = s => at[s] ? `<div class="tb k" ${attr(at[s])}><b>${SHOW[s]}</b>${label(at[s].name)}</div>` : '';
    const CROSS = 'd="M37 9a6 6 0 0 1 6-6h14a6 6 0 0 1 6 6v28h28a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H63v28a6 6 0 0 1-6 6H43a6 6 0 0 1-6-6V63H9a6 6 0 0 1-6-6V43a6 6 0 0 1 6-6h28z"';
    const four = conf.move !== 'arrows' && conf.move !== 'steer';
    const LINES = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 2h12v2H1zM1 6h12v2H1zM1 10h12v2H1z"/></svg>';
    box.innerHTML = `<div id="pv"><p id="wait">Starting</p><div id="veil"></div></div>
<div id="deck">${conf.move ? `<div id="dp" aria-label="Move"><svg viewBox="0 0 100 100" aria-hidden="true"><g id="cross"><path class="key" ${CROSS}/><path class="top" ${CROSS}/>${four ? '<path class="ar" data-d="u" d="M50 13l6.500 9h-13z"/><path class="ar" data-d="d" d="M50 87l6.500-9h-13z"/>' : ''}<path class="ar" data-d="l" d="M13 50l9-6.500v13z"/><path class="ar" data-d="r" d="M87 50l-9-6.500v13z"/></g></svg></div>` : ''}
<div class="tabs" id="tl">${tb('LT')}${tb('LB')}</div><div class="tabs" id="tr">${tb('RT')}${tb('RB')}</div><div id="fc">${FACE.map(bt).join('')}</div>
<div id="mid"><div class="ic k" data-menu aria-label="Controls and way out">${LINES}</div>${PAUSE ? `<div class="ic k" data-b="${esc(PAUSE)}" aria-label="Pause"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1h3.500v12H2zM8.500 1H12v12H8.500z"/></svg></div>` : ''}${pills.map(k => `<div class="pl k" ${attr(k)}>${esc(k.name || k.b)}</div>`).join('')}</div></div>
<div id="edge" role="button" aria-label="Controls and way out">${LINES}</div>
<div id="sheet" hidden><div role="dialog" aria-label="Controls"><h2></h2><div class="full"><p>Phone controller</p><div class="seg" data-do="use"><button aria-pressed="true" data-on="1">On</button><button data-on="0">Off in this game</button><button data-on="none">Off in all</button></div></div><div><p>Button names</p><div class="seg" data-set="shape"><button data-v="0">A B X Y</button><button data-v="1" aria-label="Triangle, circle, cross, square">${['Y', 'B', 'A', 'X'].map(shape).join('')}</button></div></div><div><p>See-through</p><div class="seg" data-set="see"><button data-v="0">Less</button><button data-v="2">Normal</button><button data-v="1">More</button></div></div><div class="two"><button class="go" data-do="stay">Keep playing</button><button class="out" data-do="leave">Leave the game</button></div></div></div>`;
    const $ = s => box.querySelector(s), deck = $('#deck'), sheet = $('#sheet'), veil = $('#veil');
    const names = () => { for (const e of box.querySelectorAll('[data-g]')) e.innerHTML = set.shape ? shape(e.dataset.g) : e.dataset.g; box.classList.toggle('s0', +set.see === 0); box.classList.toggle('s1', +set.see === 1); for (const s of box.querySelectorAll('.seg[data-set]')) for (const b of s.children) b.setAttribute('aria-pressed', +b.dataset.v === +set[s.dataset.set]); };
    names(); const lift = [].concat(conf.lift || 0); box.style.setProperty('--up', Math.min(60, lift[0]) + 'px'); box.style.setProperty('--upl', Math.min(48, lift[1] ?? lift[0]) + 'px'); if (conf.floor) { box.classList.add('floor'); box.style.setProperty('--floor', conf.floor + 'px'); }

    /* ---------- the notch, measured in the outermost page because a frame cannot always see it ---------- */
    let T = window; try { while (T.parent !== T && T.parent.document.body) T = T.parent; } catch (e) { /* as far out as we may look */ }
    const ruler = T.document.createElement('div'); ruler.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';
    let inset = [0, 0, 0, 0];
    const measure = () => { if (!ruler.isConnected) (T.document.body || T.document.documentElement).appendChild(ruler); const s = T.getComputedStyle(ruler); inset = ['Top', 'Right', 'Bottom', 'Left'].map(k => parseFloat(s['padding' + k]) || 0); ['--st', '--sr', '--sb', '--sl'].forEach((k, i) => box.style.setProperty(k, inset[i] + 'px')); };

    /* ---------- what the game can ask ---------- */
    let frame = null, shown = null, told = 0, toldAt = 0;
    const view = window.PhonePad = { id, conf, state, padOn: false, reads: 0, onPad: null, touch: null, key: null, click: null, say: null, wheel: null, probe: null,
      insets: () => inset.slice(),
      // how far the controls reach in from the bottom, the left and the right, with the notch counted in
      reach() { const W = innerWidth, H = innerHeight, tall = H >= W, r = e => e && e.getBoundingClientRect(), a = r($('#fc')), d = r($('#dp')), t = r($('#tr')), l = r($('#tl')); return tall ? { b: Math.round(H - Math.min(a ? a.top : H, d ? d.top : H)) + 6, l: Math.round(l ? l.right : 0) + 6, r: Math.round(t && t.width ? W - t.left : 0) + 6 } : { b: inset[2] + 34, l: Math.round(Math.max(d ? d.right : 0, l ? l.right : 0)) + 8, r: Math.round(W - Math.min(a ? a.left : W, t && t.width ? t.left : W)) + 8 }; },
      // where the controls are, as the game counts, so that it can keep its own display clear of them
      boxes() { if (!shown) return []; const v = $('#pv').getBoundingClientRect(), L = [...keys]; if (cross) L.push($('#dp')); return L.map(e => { const r = e.getBoundingClientRect(); return { left: r.left - v.left, right: r.right - v.left, top: r.top - v.top, bottom: r.bottom - v.top }; }); },
      edge(right, y) { const e = $('#edge'); e.hidden = y === null; if (e.hidden) return; e.classList.toggle('right', right); e.style.top = y * 100 + '%'; },
      shy(v) { box.classList.toggle('shy', v); },   // a game that never thought about a notch is kept just clear of it
      playing(p) { const real = pads(), s = p && !real; if (s === shown) return; shown = s; if (!s) letGo(); else { measure(); still = 0; vis = 4; } box.classList.toggle('play', s); if (s && !view.padOn && !conf.noPad) { view.padOn = true; if (view.onPad) view.onPad(true); } else if (real && view.padOn) { view.padOn = false; if (view.onPad) view.onPad(false); } },
      ready() { shown = null; box.classList.remove('play'); $('#wait').hidden = true; try { document.title = frame.contentWindow.document.title || document.title; } catch (e) { /* later */ } },
      full() { const e = document.documentElement; if (!e.requestFullscreen || document.fullscreenElement || view.wide) return; view.wide = 1; try { const q = e.requestFullscreen({ navigationUI: 'hide' }); if (q && q.catch) q.catch(() => { }); } catch (x) { /* not allowed here */ } } };
    const pads = () => { try { return [...navigator.getGamepads()].some(p => p && p.connected); } catch (e) { return false; } };

    /* ---------- pressing ---------- */
    const press = (b, v) => { for (const n of /^[cew]:/.test(b) ? [b] : b.split('+')) { if (n[1] === ':' && n[0] !== 'k') { if (v) ({ c: view.click, e: view.say, w: view.wheel }[n[0]] || (() => { }))(n[0] === 'w' ? +n.slice(2) : n.slice(2)); } else if (n.startsWith('k:')) { if (view.key) view.key(n.slice(2), !!v); } else if (n in BTN) state.buttons[BTN[n]] = v; } };
    const clamp = v => Math.max(-1, Math.min(1, v)), held = new Map();
    const others = (o, el) => [...held.values()].some(q => q !== o && q.el === el);
    function keyOn(o, el) {
      if (o.el === el) return; if (o.el) keyOff(o); o.el = el; o.near = null; if (!el) return;
      if ('menu' in el.dataset) { el.classList.add('on'); return; }
      if ('stay' in el.dataset) { const v = !el.classList.contains('lit'); el.classList.toggle('lit', v); press(el.dataset.b, v ? 1 : 0); return; }
      el.classList.add('on'); el.at = performance.now(); press(el.dataset.b, 1);
    }
    function keyOff(o) { const el = o.el; o.el = null; if (!el || 'stay' in el.dataset || others(o, el)) return; el.classList.remove('on'); if (!el.dataset.b) return; const left = 90 - performance.now() + el.at; if (left > 0) setTimeout(() => { if (!el.classList.contains('on')) press(el.dataset.b, 0); }, left); else press(el.dataset.b, 0); }   // the quickest tap still lasts a few frames, or a game could miss it
    const MOVE = conf.moveKeys === true ? ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'] : conf.moveKeys, down4 = [0, 0, 0, 0];
    const cross = $('#cross'), arrows = [...box.querySelectorAll('.ar')];
    // The D-pad is a stick as well: how far the thumb is from the middle is how far the stick is pushed.
    function moved(x, y, h, v) {
      state.axes[0] = x; state.axes[1] = y;
      for (const a of arrows) a.classList.toggle('on', { l: h < 0, r: h > 0, u: v < 0, d: v > 0 }[a.dataset.d]);
      if (cross) cross.style.transform = h || v ? `translate(${h * 1.5}px,${v * 1.5}px)` : '';
      if (conf.dpad) { state.buttons[14] = h < 0 ? 1 : 0; state.buttons[15] = h > 0 ? 1 : 0; state.buttons[12] = v < 0 ? 1 : 0; state.buttons[13] = v > 0 ? 1 : 0; }
      if (MOVE) [h < 0, h > 0, v < 0, v > 0].forEach((on, i) => { if (on === !!down4[i]) return; down4[i] = on; if (MOVE[i] && view.key) view.key(MOVE[i], on); });
    }
    function steer(o) {
      const q = o.r, R = q.width * .4, dx = (o.x - q.x - q.width / 2) / R, dy = (o.y - q.y - q.height / 2) / R, a = Math.abs(dx), b = Math.abs(dy);
      if (conf.move === 'arrows' || conf.move === 'four') { const side = conf.move === 'arrows', h = a > .24 && (side || a > b * .42) ? Math.sign(dx) : 0, v = side ? (b > .36 && b > a * 1.2 ? Math.sign(dy) : 0) : b > .24 && b > a * .42 ? Math.sign(dy) : 0; return moved(h, v, h, v); }
      const one = conf.move === 'steer', n = one ? a : Math.hypot(dx, dy); if (n < .13) return moved(0, 0, 0, 0);
      const f = Math.min(1, (n - .13) / .8) / n, x = clamp(dx * f), y = one ? 0 : clamp(dy * f); moved(x, y, Math.abs(x) > .3 ? Math.sign(x) : 0, Math.abs(y) > .36 ? Math.sign(y) : 0);
    }

    /* ---------- fingers ---------- */
    const keys = [...deck.querySelectorAll('.k')];
    const near = (x, y, reach) => { let best = null, bd = reach; for (const k of keys) { const r = k.getBoundingClientRect(), round = k.classList.contains('bt'), d = round ? Math.hypot(x - r.x - r.width / 2, y - r.y - r.height / 2) - r.width / 2 : Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); if (d < bd) { bd = d; best = k; } } return best; };
    let swipe = null, n9 = 0;
    const hello = () => { const n = performance.now(); if (!view.padOn || !view.onPad || told >= (conf.engine ? 6 : 1) || n - toldAt < 3000) return; told++; toldAt = n; view.onPad(true); };   // some engines only listen for a controller once they are up
    function down(t) {
      const o = { x: t.clientX, y: t.clientY }; held.set(t.identifier, o); hello();
      const dp = $('#dp'); if (dp && !pads.stick) { const r = dp.getBoundingClientRect(); if (o.x < r.right + 12 && o.y > r.top - 4 && o.x > r.left - 40 && !near(o.x, o.y, 1)) { o.kind = 'stick'; o.r = r; pads.stick = o; return steer(o); } }
      const k = near(o.x, o.y, 11); if (k) { o.kind = 'key'; return keyOn(o, k); }
      const r = veil.getBoundingClientRect(); o.ox = r.left; o.oy = r.top; o.n = n9 = n9 % 500 + 1; o.x0 = o.lx = o.x; o.y0 = o.ly = o.y; o.t0 = performance.now();
      if (conf.look === 'stick' || conf.aim) { o.kind = 'look'; if (!swipe) swipe = o; } else { o.kind = 'view'; if (!conf.look) vis = Math.max(vis, 2.5); if (view.touch) view.touch('down', o.n, o.x - o.ox, o.y - o.oy); }
    }
    function move(t) {
      const o = held.get(t.identifier); if (!o) return; o.x = t.clientX; o.y = t.clientY;
      if (o.kind === 'stick') steer(o);
      else if (o.kind === 'key') { const k = near(o.x, o.y, 9); if (k === o.el) { o.near = null; return; } if (k && !('menu' in k.dataset)) { if (o.near !== k) { o.near = k; o.since = performance.now(); } } else { o.near = null; if (o.el && !near(o.x, o.y, 30)) keyOn(o, null); } }
      else if (o.kind === 'view' && view.touch) view.touch('move', o.n, o.x - o.ox, o.y - o.oy);
    }
    function up(t, kind) {
      const o = held.get(t.identifier); if (!o) return; held.delete(t.identifier);
      if (o.kind === 'stick') { pads.stick = null; moved(0, 0, 0, 0); }
      else if (o.kind === 'key') { const open = o.el && 'menu' in o.el.dataset && kind === 'up'; keyOff(o); if (open) show(); }
      else if (o.kind === 'view') { if (view.touch) view.touch(kind, o.n, o.x - o.ox, o.y - o.oy); }
      else if (o.kind === 'look') { if (swipe === o) { swipe = null; state.axes[2] = state.axes[3] = 0; if (conf.aim) press(conf.aim[0], 0); } if (kind === 'up' && view.touch && Math.hypot(o.x - o.x0, o.y - o.y0) < 10 && performance.now() - o.t0 < 500) { view.touch('down', o.n, o.x - o.ox, o.y - o.oy); view.touch('up', o.n, o.x - o.ox, o.y - o.oy); } }
    }
    function letGo() { for (const k of [...held.keys()]) up({ identifier: k }, 'cancel'); pads.stick = null; swipe = null; moved(0, 0, 0, 0); state.axes.fill(0); for (const e of box.querySelectorAll('.lit')) { e.classList.remove('lit'); press(e.dataset.b, 0); } state.buttons.fill(0); }

    /* ---------- every frame: a thumb that came to rest on another button, the camera under a swipe, and the fading ---------- */
    let last = 0, vis = 4, still = 0;
    function tick(now) {
      requestAnimationFrame(tick); const dt = Math.min(.1, (now - last) / 1000 || 0); last = now;
      for (const o of held.values()) if (o.near && performance.now() - o.since > 60) keyOn(o, o.near);
      if (swipe) {
        if (conf.aim) { const R = 46, x = (swipe.x - swipe.x0) / R, y = (swipe.y - swipe.y0) / R, n = Math.hypot(x, y); if (n > .2) { const m = Math.max(1, n); state.axes[2] = x / m; state.axes[3] = y / m; press(conf.aim[0], 1); } }
        else { const g = (conf.sens || 1) / 11, f = v => { const a = clamp(v * g); return Math.abs(a) < .02 ? 0 : Math.sign(a) * (.16 + Math.abs(a) * .84); }; swipe.vx = ((swipe.vx || 0) + swipe.x - swipe.lx) * .5; swipe.vy = ((swipe.vy || 0) + swipe.y - swipe.ly) * .5; swipe.lx = swipe.x; swipe.ly = swipe.y; state.axes[2] = f(swipe.vx); state.axes[3] = f(swipe.vy); }
      }
      if (!shown) return; still = held.size ? 0 : still + dt; vis = still > 1.2 ? 4 : vis - dt; const f = vis <= 0; if (f !== box.classList.contains('faded')) box.classList.toggle('faded', f);
    }
    const opt = { passive: false }, off = e => !sheet.hidden && sheet.contains(e.target);
    box.addEventListener('touchstart', e => { if (off(e)) return; e.preventDefault(); if (e.target.closest('#edge')) { show(true); return; } for (const t of e.changedTouches) down(t); }, opt);
    box.addEventListener('touchmove', e => { if (off(e)) return; e.preventDefault(); for (const t of e.changedTouches) move(t); }, opt);
    box.addEventListener('touchend', e => { if (off(e)) return; e.preventDefault(); view.full(); for (const t of e.changedTouches) up(t, 'up'); }, opt);
    box.addEventListener('touchcancel', e => { for (const t of e.changedTouches) up(t, 'cancel'); }, opt);
    for (const n of ['contextmenu', 'selectstart', 'gesturestart', 'dblclick']) document.addEventListener(n, e => e.preventDefault());
    const turned = () => { letGo(); measure(); setTimeout(measure, 350); };
    addEventListener('resize', turned); addEventListener('orientationchange', turned); document.addEventListener('visibilitychange', () => { if (document.hidden) letGo(); });

    /* ---------- the sheet, and the way out ---------- */
    function show() { const was = shown; letGo(); if (was && PAUSE) { press(PAUSE, 1); setTimeout(() => press(PAUSE, 0), 120); } $('#sheet h2').textContent = document.title; sheet.hidden = false; }
    const leave = () => { if (parent !== window) { try { parent.postMessage({ type: 'library:exit' }, location.origin); return; } catch (e) { /* alone after all */ } } location.href = new URL('../../index.html', new URL(here, location.href)).href; };
    sheet.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) { if (e.target === sheet) sheet.hidden = true; return; }
      if (b.dataset.v) { set[b.parentElement.dataset.set] = +b.dataset.v; keep(Object.assign(store(), { shape: set.shape, see: set.see })); names(); still = 0; vis = 4; return; }
      if (b.dataset.on === '1') return; if (b.dataset.on) { choose(b.dataset.on === 'none' ? 'none' : false); location.reload(); return; }   // the game starts again with its own buttons
      sheet.hidden = true; if (b.dataset.do === 'leave') leave(); else try { frame.contentWindow.focus(); } catch (x) { /* no matter */ }
    });
    addEventListener('message', e => { if (!frame || e.source !== frame.contentWindow || !e.data) return; if (e.data.type === 'library:exit') leave(); else if (parent !== window && e.data.type !== 'library:back') parent.postMessage(e.data, '*'); });

    /* ---------- and the game itself ---------- */
    frame = document.createElement('iframe'); frame.allow = 'gamepad *; fullscreen *; autoplay *; microphone; camera; midi; accelerometer; gyroscope; screen-wake-lock; clipboard-write; clipboard-read; web-share'; frame.title = 'The game';
    // A page that does not load this file is fetched and written out again with this file in front of everything else in it.
    const INJECT = me && 'inject' in me.dataset, mine = me && me.src, write = async () => {
      let t = ''; try { t = await (await fetch(file + location.search)).text(); } catch (e) { frame.src = src; return; }
      const first = '<script>history.replaceState(null, "", ' + JSON.stringify(src).replace(/</g, '\\u003c') + ')<\/script><script src="' + esc(mine) + '" data-game="' + esc(id) + '"><\/script>', h = /<head[^>]*>/i.exec(t), i = h ? h.index + h[0].length : 0, d = frame.contentDocument; d.open(); d.write(t.slice(0, i) + first + t.slice(i)); d.close();
    };
    if (!INJECT) frame.src = src;
    frame.addEventListener('load', () => { $('#wait').hidden = true; try { const w = frame.contentWindow, p = w.location.pathname; if (INJECT && p === file && !w.__phonepad) { write(); return; } if (w.document.title) document.title = w.document.title; if (!p.startsWith(here) && p !== 'blank') { if (parent !== window) leave(); else location.replace(w.location.href); return; } frame.focus(); } catch (e) { /* not ours */ } });
    const start = () => { (document.body || root).append(box); $('#pv').prepend(frame); if (INJECT) write(); measure(); requestAnimationFrame(tick); if (parent !== window) try { parent.postMessage({ type: 'library:back', show: false }, location.origin); } catch (e) { /* no library */ }
      try { const old = parent.document.querySelector('#phone .p-pad'); if (old) old.style.display = 'none'; } catch (e) { /* nor its older controls */ } };
    start(); addEventListener('DOMContentLoaded', () => { for (const e of document.querySelectorAll('plaintext')) e.remove(); });
  }
})();
