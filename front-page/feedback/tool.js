// Feedback on a running web page: several marks in one feedback, and one report for a whole task.
// It looks and speaks like the Carrier demo's tool. It takes no pictures and reads no fields, only the names of the parts a person marks.
import { ENDPOINT, FLOWS, FORM_URL, PAGES, SECTIONS } from './site.js';
import { createSender } from './send.js';
import { STYLE } from './style.js';
import {
  FLAG_MAX, MARKS_MAX, REASONS, REFUSED, RESULTS, WORDS, composeNote, composeReport, localeOf, missedSteps, nameOfMark, nextNumber, refusal, reportFile, safeName, safePath, visit,
} from './core.js';

const BASE = new URL('..', import.meta.url).pathname;
const KEY = `sgn-feedback-2:${BASE}`;
const PART = 'a,button,h1,h2,h3,h4,p,li,dt,dd,img,video,input,textarea,select,label,summary,figcaption,[role=button],[role=tab],[data-testid]';
const doc = document;
const root = doc.createElement('div');

const h = (tag, props = {}, ...children) => {
  const node = doc.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
    else if (name in node && name !== 'list') node[name] = value;
    else node.setAttribute(name, value);
  }
  node.append(...children.filter(child => child !== null && child !== undefined && child !== false));
  return node;
};
const button = (text, click, props = {}) => h('button', { type: 'button', className: 'sgn-btn', textContent: text, onclick: click, ...props });
const uuid = () => crypto.randomUUID();
const locale = () => localeOf(new URLSearchParams(location.search).get('lang') || doc.documentElement.lang);
const W = () => WORDS[locale()];
const theme = () => (doc.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

// ---------------------------------------------------------------- what is kept, in this browser only

const fresh = () => ({ text: '', marks: [], between: false, reason: '' });
let state = { draft: fresh(), flow: null };
let stores = true;
try {
  const kept = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (kept?.draft) state = kept;
} catch { stores = false; }
const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(state)); stores = true; } catch { stores = false; }
};

// ---------------------------------------------------------------- where the reader is

const pageHeight = () => Math.max(1, doc.documentElement.scrollHeight - innerHeight);
function place() {
  const rest = location.pathname.startsWith(BASE) ? location.pathname.slice(BASE.length).replace(/\/$/, '') : location.pathname;
  const path = safePath(location.pathname);
  if (rest) return { path, screen: PAGES[rest] ?? safeName(rest.split('/').pop()) ?? 'Page' };
  let screen = SECTIONS[0][1];
  let nearest = -Infinity;
  for (const [selector, name] of SECTIONS) {
    const node = doc.querySelector(selector);
    // The footer waits unseen behind the whole page, so only what can be seen counts.
    if (!node?.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const { top } = node.getBoundingClientRect();
    if (top <= innerHeight / 2 && top >= nearest) { nearest = top; screen = name; }
  }
  // The end of the page belongs to the last section, however short it is.
  if (scrollY >= pageHeight() - 4) screen = SECTIONS.at(-1)[1];
  return { path, screen };
}
const browserName = () => {
  const ua = navigator.userAgent;
  for (const [name, pattern] of [['Edge', /Edg\/(\d+)/], ['Firefox', /(?:Firefox|FxiOS)\/(\d+)/], ['Chrome', /(?:Chrome|CriOS)\/(\d+)/], ['Safari', /Version\/(\d+).*Safari/]]) {
    const found = pattern.exec(ua);
    if (found) return `${name} ${found[1]}`;
  }
  return 'unknown browser';
};
const context = () => {
  const { path, screen } = place();
  const bundle = [...doc.querySelectorAll('script[src]')].map(script => /assets\/(index-[\w-]+)\.js/.exec(script.src)?.[1]).find(Boolean);
  return {
    page: path, section: screen, language: locale(), theme: theme(), width: innerWidth, height: innerHeight, release: bundle ?? 'unknown', time: `${new Date().toISOString().slice(0, 16)}Z`,
    system: browserName(), device: !matchMedia('(pointer:coarse)').matches ? 'desktop' : Math.min(screen_.width, screen_.height) < 600 ? 'phone' : 'tablet',
  };
};
const screen_ = window.screen;

// ---------------------------------------------------------------- the part under a point

const opacity = (node) => {
  let all = 1;
  for (let at = node; at && at !== doc.body; at = at.parentElement) all *= +getComputedStyle(at).opacity;
  return all;
};
const solid = (node) => {
  if (node.matches('video,img')) return true;
  const alpha = /rgba\(.*,\s*([\d.]+)\)$/.exec(getComputedStyle(node).backgroundColor);
  return getComputedStyle(node).backgroundColor !== 'transparent' && (!alpha || +alpha[1] > 0.9);
};
/** Walks down from the top, as the eye does: the first visible part, or else the plain spot and the film behind it. */
function partAt(x, y) {
  let film = null;
  for (const node of doc.elementsFromPoint(x, y)) {
    if (root.contains(node) || node.matches('canvas,html,body')) continue;
    if (opacity(node) < 0.2) continue;
    const part = node.closest(PART);
    if (part) {
      const box = part.getBoundingClientRect();
      if (box.width * box.height < innerWidth * innerHeight * 0.55 && box.width > 5 && box.height > 5) return { part };
    }
    if (node.matches('video')) film = node;
    if (solid(node)) break;
  }
  return { film };
}
function selectorOf(node) {
  const steps = [];
  for (let at = node; at && at !== doc.body && steps.length < 9; at = at.parentElement) {
    if (at.id && !/\d{4,}|^:/.test(at.id)) { steps.unshift(`#${CSS.escape(at.id)}`); break; }
    const same = [...at.parentElement.children].filter(other => other.tagName === at.tagName);
    steps.unshift(at.tagName.toLowerCase() + (same.length > 1 ? `:nth-of-type(${same.indexOf(at) + 1})` : ''));
  }
  return steps.join(' > ');
}
const kindOf = node => (node.matches('h1,h2,h3,h4') ? 'heading' : node.matches('button,summary,[role=button],[role=tab]') ? 'button' : node.matches('a') ? 'link'
  : node.matches('input,textarea,select,label') ? 'field' : node.matches('video') ? 'film' : node.matches('img') ? 'picture' : node.matches('p,li,dt,dd,figcaption') ? 'text' : 'part');
/** A part's own words, never those of a form. */
const nameOf = node => (node.closest('form,[contenteditable],input,textarea,select') ? '' : safeName(node.getAttribute('aria-label') || node.getAttribute('alt') || (node.matches('video') ? '' : node.innerText)));
const filmOf = node => (node?.currentSrc ? `${node.currentSrc.split('/').pop().split('?')[0]} at ${node.currentTime.toFixed(1)} s` : '');

/** The element each mark belongs to: marks move with it, and hide when it is gone. */
const owners = new WeakMap();
function ownerOf(mark) {
  let node = owners.get(mark);
  if (!node?.isConnected && mark.anchor) {
    try { node = doc.querySelector(mark.anchor); } catch { node = null; }
    if (node) owners.set(mark, node);
  }
  return node?.isConnected ? node : null;
}
function makeMark(kind, box, node, film) {
  const { path, screen } = place();
  const owner = node ?? doc.elementsFromPoint(box.x + (box.w ?? 0) / 2, box.y + (box.h ?? 0) / 2).find(at => !root.contains(at) && !at.matches('canvas,html,body') && opacity(at) >= 0.2) ?? null;
  const from = owner?.getBoundingClientRect();
  const mark = {
    n: nextNumber(state.draft.marks), kind, text: node ? nameOf(node) : '', path, section: screen, at: Math.round(Math.min(1, scrollY / pageHeight()) * 1000) / 10, scroll: Math.round(scrollY), tall: Math.round(pageHeight()),
    x: Math.round(box.x), y: Math.round(box.y), ...(box.w ? { w: Math.round(box.w), h: Math.round(box.h) } : {}), window: `${innerWidth} x ${innerHeight}`,
    selector: node ? selectorOf(node) : '', anchor: owner ? selectorOf(owner) : '', dx: from ? box.x - from.left : box.x, dy: from ? box.y - from.top : box.y, film: filmOf(film ?? (node?.matches('video') ? node : null)),
  };
  if (owner) owners.set(mark, owner);
  return mark;
}

// ---------------------------------------------------------------- the pieces

root.className = 'sgn-root';
root.translate = false;
const bar = h('div', { className: 'sgn-bar' });
const tab = button('', () => (panel.hidden ? open() : shut()), { 'aria-expanded': 'false', 'aria-controls': 'sgn-panel' });
bar.append(tab);
const panel = h('div', { className: 'sgn-panel', id: 'sgn-panel', hidden: true, role: 'dialog', 'aria-labelledby': 'sgn-title', 'data-lenis-prevent': '' });
const note = h('textarea', { id: 'sgn-note', rows: 3, autocomplete: 'off', oninput: () => { state.draft.text = note.value; reset(); save(); } });
const status = h('p', { className: 'sgn-status', role: 'status' });
const formLink = h('a', { className: 'sgn-form', href: FORM_URL, target: '_blank', rel: 'noopener noreferrer', hidden: true });
const fallback = h('textarea', { readOnly: true, hidden: true, autocomplete: 'off' });
const pins = h('div', { 'aria-hidden': 'true' });
const outline = h('div', { className: 'sgn-box', hidden: true });
const cross = h('div', { className: 'sgn-cross', hidden: true });
const live = h('p', { className: 'sgn-live', 'aria-live': 'polite' });
const count = h('b');
const hint = h('span', { className: 'sgn-hint' });
const keys = h('span', { className: 'sgn-live', id: 'sgn-keys' });
const undoButton = button('', undo);
const doneButton = button('', () => stopMarking(), { className: 'sgn-btn sgn-btn--solid' });
const tool = h('div', { className: 'sgn-tool' }, count, hint, undoButton, doneButton);
const layer = h('div', { className: 'sgn-layer', hidden: true, tabIndex: 0, role: 'application', 'aria-describedby': 'sgn-keys' }, keys, outline, cross, tool);
root.append(h('style', { textContent: STYLE }), pins, bar, panel, layer, live);

let view = 'single'; // single, choose, walk, report
let step = -1; // the step the reader stands at, in a running flow
let visitNumber = 0;
let brief = false; // at the start on a window without room beside the text: only the first choices
let sure = false;
let retry = false;
let busy = false;
let attempt = 0;
const send = ENDPOINT ? createSender(window) : null;

function say(key, ...args) {
  const word = key ? W()[key] : '';
  status.textContent = typeof word === 'function' ? word(...args) : word;
  if (key) status.scrollIntoView({ block: 'nearest' });
}
function reset() {
  attempt += 1;
  retry = false;
  sure = false;
  formLink.hidden = true;
  fallback.hidden = true;
  say('');
}

// ---------------------------------------------------------------- the panel

function open(focus = true) {
  panel.hidden = false;
  state.closed = false;
  save();
  if (focus) brief = false;
  tab.setAttribute('aria-expanded', 'true');
  view = state.flow ? (view === 'report' ? 'report' : 'walk') : view === 'choose' ? 'choose' : 'single';
  if (state.flow && step < 0) step = state.flow.steps.length - 1;
  render();
  if (focus) (panel.querySelector('#sgn-note') ?? panel.querySelector('button'))?.focus({ preventScroll: true });
}
/** The reader closed it, so it stays closed on the next page and the next visit. */
function shut() {
  state.closed = true;
  save();
  close();
}
function close(focus = true) {
  panel.hidden = true;
  tab.setAttribute('aria-expanded', 'false');
  if (view === 'report') view = 'walk';
  position();
  if (focus) tab.focus({ preventScroll: true });
  render();
}

const marksList = () => {
  const { marks } = state.draft;
  const w = W();
  if (!marks.length) return h('p', { className: 'sgn-q', textContent: w.markedWhole });
  return h('ol', { className: 'sgn-list' }, ...marks.map(mark => h('li', {},
    h('span', { className: 'sgn-num', textContent: mark.n }),
    button(nameOfMark(mark, w), () => goTo(mark), { className: 'sgn-btn sgn-go', 'aria-label': `${w.goTo(mark.n)}: ${nameOfMark(mark, w)}` }),
    button('×', () => { removeMark(mark); panel.querySelector('#sgn-note')?.focus({ preventScroll: true }); }, { className: 'sgn-btn sgn-x', 'aria-label': w.remove(mark.n) }))));
};
const choices = (label, entries, chosen, pick) => h('div', { className: 'sgn-row', role: 'group', 'aria-label': label },
  ...entries.map(([value, text]) => button(text, () => { pick(value); reset(); save(); render(value); }, { 'aria-pressed': String(value === chosen), 'data-v': String(value) })));

function chooseFlow() {
  brief = false;
  view = 'choose';
  reset();
  render();
  panel.querySelector('.sgn-goal').focus({ preventScroll: true });
}

/** Draws the panel for what is going on now. `focus` is the value of the choice that was just pressed. */
function render(focus) {
  const w = W();
  const { draft, flow } = state;
  root.lang = locale();
  root.dataset.theme = theme();
  tab.textContent = flow && step >= 0 ? w.tabStep(step + 1) : w.tab;
  formLink.textContent = `${w.openForm} ↗`;
  fallback.setAttribute('aria-label', w.fallback);
  note.maxLength = flow ? FLAG_MAX : 1900;
  note.placeholder = w.placeholder;
  if (note.value !== draft.text) note.value = draft.text;
  if (panel.hidden) return;
  const title = text => h('h2', { id: 'sgn-title', textContent: text });
  const writing = () => [
    h('div', { className: 'sgn-row', role: 'group', 'aria-label': w.modes },
      button(w.spot, () => mark('spot')), button(w.area, () => mark('area')), button(w.whole, () => { addMark(makeMark('screen', { x: 0, y: 0 })); render(); })),
    marksList(),
    h('label', { htmlFor: 'sgn-note', textContent: w.note }), note,
    h('p', { className: 'sgn-q', textContent: w.privacy }),
  ];
  const messages = [status, formLink, fallback, h('p', { className: 'sgn-q', textContent: stores ? w.kept : w.noStore })];
  const delivery = (text, whole) => [
    button(retry ? w.retry : w.submit, () => submit(text, whole), { className: 'sgn-btn sgn-btn--solid', disabled: busy }),
    button(w.copy, () => { const all = ready(text, whole, false); if (all) copy(all, ok => say(ok ? 'copied' : 'blocked')); }),
  ];
  let parts;
  if (brief && view === 'single') {
    parts = [title(w.title),
      h('div', { className: 'sgn-row', role: 'group', 'aria-label': w.modes },
        button(w.spot, () => mark('spot')), button(w.area, () => mark('area')), button(w.whole, () => { brief = false; addMark(makeMark('screen', { x: 0, y: 0 })); open(); })),
      h('div', { className: 'sgn-act' }, button(w.note, () => open()), button(w.flow, chooseFlow), button(w.close, shut))];
  } else if (view === 'choose') {
    parts = [title(w.flow), h('p', { className: 'sgn-q', style: 'margin:0 0 10px', textContent: w.flowAbout }),
      ...FLOWS.map(item => button('', () => start(item), { className: 'sgn-btn sgn-goal' })), button('', () => start(null), { className: 'sgn-btn sgn-goal' }),
      h('div', { className: 'sgn-act' }, button(w.back, () => { view = 'single'; render(); panel.querySelector('#sgn-note').focus({ preventScroll: true }); }))];
    const zh = locale() === 'zh-TW' ? 1 : 0;
    parts.filter(node => node.classList.contains('sgn-goal')).forEach((node, index) => {
      const item = FLOWS[index];
      node.append(item ? item.name[zh] : w.free, h('span', { textContent: item ? item.goal[zh] : w.freeGoal }));
    });
  } else if (view === 'walk' && flow) {
    const at = flow.steps[step];
    parts = [title(w.walk(step + 1, at.screen)),
      h('p', { className: 'sgn-lab', textContent: w.result, style: 'margin-top:0' }), choices(w.result, RESULTS.map(value => [value, w.results[value]]), at.result, value => setResult(at, value)),
      ...(step ? [h('p', { className: 'sgn-lab', textContent: w.about }), choices(w.about, [[false, w.here], [true, w.between(step, step + 1)]], draft.between, value => { draft.between = value; })] : []),
      ...(draft.between && step ? [h('p', { className: 'sgn-lab', textContent: w.reason }), choices(w.reason, Object.keys(REASONS).map(value => [value, w.reasons[value]]), draft.reason, value => { draft.reason = value; })] : []),
      ...writing(),
      h('div', { className: 'sgn-act' }, button(w.add, () => addFlag(), { className: 'sgn-btn sgn-btn--solid' }), button(w.keep, () => close()), button(w.finish, finish)),
      status, h('div', { className: 'sgn-foot' }, h('div', { className: 'sgn-row' }, button(w.step, () => { record(true); render(); }))), messages.at(-1)];
  } else if (view === 'report' && flow) {
    const missed = missedSteps(flow, FLOWS);
    parts = [title(`${w.report} · ${flow.name}`), h('p', { className: 'sgn-q', style: 'margin:0 0 8px', textContent: w.steps(flow.steps.length, flow.flags.length) }),
      h('ol', { className: 'sgn-list' }, ...flow.steps.flatMap((item, index) => [
        h('li', {}, h('span', { className: 'sgn-num', textContent: index + 1 }), h('span', { textContent: item.screen, style: 'flex:1' }),
          h('select', { 'aria-label': `${w.walk(index + 1, item.screen)}. ${w.result}`, onchange: (event) => { setResult(item, event.target.value); reset(); save(); } },
            ...RESULTS.map(value => h('option', { value, textContent: w.results[value], selected: value === item.result }))),
          flow.steps.length > 1 && !flow.flags.some(flag => flag.stepId === item.id || flag.toStepId === item.id) && button('×', () => removeStep(index), { className: 'sgn-btn sgn-x', 'aria-label': w.removeStep(index + 1) })),
        ...flow.flags.filter(flag => flag.stepId === item.id).map(flag => h('li', { className: 'sgn-flag' }, h('span', { textContent: `F${flag.number}`, style: 'font-weight:700' }),
          h('span', { textContent: `${flag.toStepId ? `${w.reasons[flag.reason]}: ` : ''}${flag.note}${flag.marks.length ? ` (${w.count(flag.marks.length)})` : ''}` }),
          button('×', () => removeFlag(flag), { className: 'sgn-btn sgn-x', 'aria-label': w.removeFlag(flag.number) }))),
      ])),
      missed.length ? h('p', { className: 'sgn-q', textContent: w.missed(missed.join(', ')) }) : null,
      h('div', { className: 'sgn-act' }, ...delivery('report', () => composeReport(flow, context(), FLOWS)), button(w.file, saveFile)),
      ...messages.slice(0, 3),
      h('div', { className: 'sgn-foot' }, h('div', { className: 'sgn-row' }, button(w.keep, () => close()), button(sure ? w.sure : w.drop, dropFlow))), messages[3]];
  } else {
    parts = [title(w.title), ...writing(),
      h('div', { className: 'sgn-act' }, ...delivery('single', () => composeNote(context(), draft.marks, note.value)),
        (draft.text || draft.marks.length) ? button(w.clear, () => { state.draft = fresh(); reset(); save(); render(); note.focus({ preventScroll: true }); }) : null, button(w.close, shut)),
      ...messages.slice(0, 3), h('p', { className: 'sgn-q', textContent: ENDPOINT ? w.quietDirect : w.quiet }), messages[3],
      h('div', { className: 'sgn-foot' }, h('div', { className: 'sgn-row' }, button(w.flow, chooseFlow)))];
  }
  const kept = panel.scrollTop;
  const typing = doc.activeElement === note;
  panel.replaceChildren(...parts.filter(Boolean));
  panel.scrollTop = kept;
  if (typing) note.focus({ preventScroll: true });
  if (focus !== undefined) panel.querySelector(`[data-v="${focus}"]`)?.focus({ preventScroll: true });
  position();
}
/** Clear of whatever is fixed to the bottom of the page, such as the cookie notice. */
function position() {
  let taken = 0;
  for (const node of doc.elementsFromPoint(6, innerHeight - 6)) {
    if (root.contains(node)) continue;
    let at = node;
    while (at && at !== doc.body && getComputedStyle(at).position !== 'fixed') at = at.parentElement;
    const box = at && at !== doc.body ? at.getBoundingClientRect() : null;
    if (box && box.top > innerHeight * 0.5) { taken = innerHeight - box.top; break; }
  }
  const small = innerWidth <= 560 || matchMedia('(pointer:coarse)').matches;
  bar.hidden = small && (!panel.hidden || !layer.hidden);
  bar.style.bottom = `${Math.max(64, taken + 12)}px`;
  const low = small ? taken + 12 : Math.max(64, taken + 12);
  panel.style.bottom = `${low}px`;
  panel.style.maxHeight = `${innerHeight - low - 64}px`;
  tool.style.bottom = `${taken + (small ? 12 : 20)}px`;
}

// ---------------------------------------------------------------- marks

function addMark(mark) {
  if (state.draft.marks.length >= MARKS_MAX) { live.textContent = hint.textContent = W().limit; say('limit'); return false; }
  state.draft.marks.push(mark);
  attempt += 1;
  save();
  live.textContent = W().added(mark.n, nameOfMark(mark, W()));
  drawPins();
  return true;
}
function removeMark(mark) {
  state.draft.marks = state.draft.marks.filter(item => item !== mark);
  reset();
  save();
  live.textContent = W().removed(mark.n);
  drawPins();
  render();
}
function undo() {
  const last = state.draft.marks.at(-1);
  if (corner) { corner = null; paint(); setHint(); } else if (last) { removeMark(last); setHint(); }
  layer.focus({ preventScroll: true });
}
/** Back to the moment a mark was made. On another page the browser goes there; the feedback is kept. */
function goTo(mark) {
  if (mark.path !== safePath(location.pathname)) { if (!mark.path.includes('withheld')) location.assign(mark.path); return; }
  const target = Math.round(mark.scroll / mark.tall * pageHeight());
  // Smoothed scrolling that is still settling would pull the page back: let it end first.
  let waits = 0;
  const jump = () => {
    if (doc.documentElement.classList.contains('lenis-smooth') && waits++ < 60) return setTimeout(jump, 60);
    window.scrollTo({ top: target, behavior: 'instant' });
  };
  jump();
}
let pinned = [];
function drawPins() {
  pinned = state.draft.marks.filter(mark => mark.kind !== 'screen').map((mark) => {
    const node = h('div', { className: `sgn-box${mark.w ? '' : ' sgn-box--spot'}`, hidden: true }, h('span', { className: 'sgn-num', textContent: mark.n }));
    return { mark, node };
  });
  pins.replaceChildren(...pinned.map(pin => pin.node));
  followPins();
}
let following = 0;
function followPins() {
  cancelAnimationFrame(following);
  const showing = pinned.length && (!panel.hidden || !layer.hidden);
  pins.hidden = !showing;
  if (!showing) return;
  const here = safePath(location.pathname);
  for (const { mark, node } of pinned) {
    const owner = mark.path === here ? ownerOf(mark) : null;
    const box = owner?.getBoundingClientRect() ?? (mark.path === here && !mark.anchor ? { left: 0, top: 0, width: 1 } : null);
    // A held section shows other things in the same place later on: a mark belongs to its own moment of the page.
    const near = Math.abs(scrollY - mark.scroll / mark.tall * pageHeight()) < innerHeight * (mark.selector ? 1.2 : 0.35);
    const seen = box && near && box.width > 0 && (!owner || opacity(owner) > 0.15);
    node.hidden = !seen;
    if (!seen) continue;
    node.style.left = `${mark.selector ? box.left : box.left + mark.dx}px`;
    node.style.top = `${mark.selector ? box.top : box.top + mark.dy}px`;
    if (mark.w) {
      node.style.width = `${mark.selector ? box.width : mark.w}px`;
      node.style.height = `${mark.selector ? box.height : mark.h}px`;
    }
  }
  following = requestAnimationFrame(followPins);
}

let mode = '';
let corner = null;
let pointer = null;
let at = { x: 0, y: 0 };
let coarse = false;
const boxOf = (a, b) => ({ x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) });
const put = (node, box) => {
  node.hidden = !box;
  if (!box) return;
  for (const [side, value] of [['left', box.x], ['top', box.y], ['width', box.w], ['height', box.h]]) node.style[side] = `${value}px`;
};
function setHint(key) {
  const w = W();
  hint.textContent = w[key ?? (corner ? 'hintCorner' : `${mode === 'area' ? 'hintArea' : 'hintSpot'}${coarse ? 'Touch' : ''}`)];
  count.textContent = w.count(state.draft.marks.length);
  undoButton.textContent = w.undo;
  undoButton.disabled = !state.draft.marks.length && !corner;
  doneButton.textContent = w.done;
}
function paint(part) {
  if (corner) put(outline, boxOf(corner, at));
  else if (part) { const box = part.getBoundingClientRect(); put(outline, { x: box.left, y: box.top, w: box.width, h: box.height }); } else put(outline, null);
  cross.style.left = `${at.x}px`;
  cross.style.top = `${at.y}px`;
}
function mark(kind) {
  mode = kind;
  corner = pointer = null;
  coarse = matchMedia('(pointer:coarse)').matches;
  at = { x: innerWidth / 2, y: innerHeight / 2 };
  layer.setAttribute('aria-label', W().layer);
  keys.textContent = W().keys;
  panel.hidden = true;
  bar.inert = true;
  layer.hidden = false;
  cross.hidden = true;
  doc.documentElement.dataset.sgnMarking = '';
  position();
  setHint();
  paint();
  drawPins();
  layer.focus({ preventScroll: true });
}
function stopMarking() {
  delete doc.documentElement.dataset.sgnMarking;
  layer.hidden = true;
  bar.inert = false;
  corner = null;
  open();
}
function pick(point) {
  const { part, film } = partAt(point.x, point.y);
  const same = state.draft.marks.find(item => part && item.selector && ownerOf(item) === part);
  if (same) removeMark(same);
  else if (part) { const box = part.getBoundingClientRect(); addMark(makeMark(kindOf(part), { x: box.left, y: box.top, w: box.width, h: box.height }, part)); }
  else addMark(makeMark('spot', point, null, film));
  if (state.draft.marks.length < MARKS_MAX || same) setHint(); else { setHint(); hint.textContent = W().limit; }
}
function takeArea(box) {
  corner = null;
  if (box.w > 5 && box.h > 5) addMark(makeMark('area', box, null, partAt(box.x + box.w / 2, box.y + box.h / 2).film));
  paint();
  setHint();
}
const setCorner = (point) => {
  if (corner) return takeArea(boxOf(corner, point));
  corner = { ...point };
  paint();
  setHint();
};
const pointOf = event => ({ x: Math.min(innerWidth - 1, Math.max(0, event.clientX)), y: Math.min(innerHeight - 1, Math.max(0, event.clientY)) });
const onTool = event => tool.contains(event.target);
let drag = null;
let looking = 0;
layer.addEventListener('pointerdown', (event) => {
  if (onTool(event) || event.button || !event.isPrimary) return;
  coarse = event.pointerType === 'touch';
  if (!coarse) { event.preventDefault(); layer.setPointerCapture(event.pointerId); }
  layer.focus({ preventScroll: true });
  cross.hidden = true;
  pointer = event.pointerId;
  drag = { from: pointOf(event), moved: false };
});
layer.addEventListener('pointermove', (event) => {
  if (!event.isPrimary || (onTool(event) && !drag)) return void paint();
  at = pointOf(event);
  if (drag && Math.hypot(at.x - drag.from.x, at.y - drag.from.y) > (coarse ? 10 : 4)) drag.moved = true;
  if (drag?.moved && !coarse) return put(outline, boxOf(drag.from, at));
  if (coarse || drag) return;
  cancelAnimationFrame(looking);
  looking = requestAnimationFrame(() => { if (!layer.hidden && !drag) paint(mode === 'spot' ? partAt(at.x, at.y).part : null); });
});
layer.addEventListener('pointerup', (event) => {
  if (!drag || event.pointerId !== pointer) return;
  const { from, moved } = drag;
  const end = pointOf(event);
  drag = null;
  at = end;
  if (moved && !coarse) { corner = null; takeArea(boxOf(from, end)); } else if (!moved && mode === 'area') setCorner(end);
  else if (!moved) { pick(end); paint(); }
});
for (const name of ['pointercancel', 'lostpointercapture']) layer.addEventListener(name, () => { if (drag) { drag = null; paint(); } });
addEventListener('scroll', () => { if (!layer.hidden && !drag) { corner = null; paint(); setHint(); } }, { passive: true });

let stop = -1;
/** Every part a person can see now, in reading order: what the arrow keys go through. */
const visibleParts = () => [...doc.querySelectorAll(PART)].filter((node) => {
  if (root.contains(node) || node.parentElement?.closest(PART)) return false;
  const box = node.getBoundingClientRect();
  if (box.bottom < 0 || box.top > innerHeight || box.width < 6 || box.height < 6) return false;
  return partAt(Math.min(innerWidth - 2, Math.max(1, box.left + box.width / 2)), Math.min(innerHeight - 2, Math.max(1, box.top + box.height / 2))).part === node;
}).map(node => [node, node.getBoundingClientRect()]).sort(([, a], [, b]) => (Math.abs(a.top - b.top) > 12 ? a.top - b.top : a.left - b.left)).map(([node]) => node);
layer.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    if (corner) { corner = null; paint(); setHint(); } else stopMarking();
    return;
  }
  if (onTool(event)) return;
  const move = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
  if (event.key === 'Enter') {
    event.preventDefault();
    if (event.repeat) return;
    if (mode === 'area') setCorner(at); else pick(at);
  } else if (move) {
    event.preventDefault();
    cross.hidden = false;
    if (mode === 'spot' && !event.shiftKey) {
      const parts = visibleParts();
      const now = parts.indexOf(partAt(at.x, at.y).part);
      stop = parts.length ? ((now < 0 ? (move[0] + move[1] > 0 ? -1 : 0) : now) + move[0] + move[1] + parts.length) % parts.length : -1;
      if (stop < 0) return;
      const box = parts[stop].getBoundingClientRect();
      at = { x: Math.min(innerWidth - 2, Math.max(1, box.left + box.width / 2)), y: Math.min(innerHeight - 2, Math.max(1, box.top + box.height / 2)) };
      paint(parts[stop]);
      live.textContent = nameOfMark({ kind: kindOf(parts[stop]), text: nameOf(parts[stop]) }, W());
    } else {
      const by = event.shiftKey ? 10 : 1;
      at = { x: Math.min(innerWidth - 1, Math.max(0, at.x + move[0] * by)), y: Math.min(innerHeight - 1, Math.max(0, at.y + move[1] * by)) };
      paint(mode === 'spot' ? partAt(at.x, at.y).part : null);
    }
  }
});

// ---------------------------------------------------------------- a flow

const now = () => new Date().toISOString();
const localTime = () => {
  const date = new Date();
  const zone = -date.getTimezoneOffset();
  const two = value => String(Math.abs(Math.trunc(value))).padStart(2, '0');
  return `${new Date(date.getTime() + zone * 60000).toISOString().slice(0, 16).replace('T', ' ')} ${zone < 0 ? '-' : '+'}${two(zone / 60)}:${two(zone % 60)}`;
};
function start(item) {
  const time = now();
  state.flow = { report: uuid(), run: uuid(), id: item?.id ?? uuid(), name: item ? item.name[0] : 'Free walk', created: time, time, steps: [], flags: [], gone: [], goneFlags: {} };
  state.draft.between = false;
  visitNumber = 0;
  step = -1;
  view = 'walk';
  record();
  reset();
  close();
}
/** Adds the place where the reader is as a step, or goes back to the step it already is. */
function record(force = false) {
  const { flow } = state;
  const result = visit(flow, { ...place(), visit: visitNumber }, FLOWS.find(item => item.id === flow.id)?.steps, uuid(), now(), force);
  if (!result) { live.textContent = W().full; say('full'); return; }
  if (result.index !== step) { state.draft.between = false; state.draft.reason = ''; }
  step = result.index;
  save();
  render();
}
function setResult(item, value) {
  item.result = value;
  item.resultTime = state.flow.time = now();
}
function addFlag(quiet = false) {
  const { flow, draft } = state;
  const between = draft.between && step > 0;
  const why = refusal(draft.text, draft.text, FLAG_MAX);
  if (why) { say(why); note.focus({ preventScroll: true }); return false; }
  if (between && !draft.reason) { say('pick'); return false; }
  const item = flow.steps[between ? step - 1 : step];
  const time = now();
  const number = flow.flags.reduce((most, flag) => Math.max(most, flag.number), 0) + 1;
  flow.flags.push({
    number, id: uuid(), stepId: item.id, ...(between ? { toStepId: flow.steps[step].id, reason: draft.reason } : {}), note: draft.text.trim(), marks: draft.marks,
    size: `${innerWidth} x ${innerHeight}`, scroll: Math.round(scrollY), theme: theme(), local: localTime(), edited: time,
  });
  if (item.result === 'not-tested') setResult(item, 'problem');
  flow.time = time;
  state.draft = fresh();
  save();
  drawPins();
  render();
  if (!quiet) { say('addedFlag', number); note.focus({ preventScroll: true }); }
  return true;
}
function finish() {
  if ((state.draft.text.trim() || state.draft.marks.length) && !addFlag(true)) return;
  view = 'report';
  reset();
  render();
  panel.scrollTop = 0;
  panel.querySelector('select')?.focus({ preventScroll: true });
}
function removeStep(index) {
  const [gone] = state.flow.steps.splice(index, 1);
  state.flow.gone.push(gone.id);
  state.flow.time = now();
  step = Math.min(step, state.flow.steps.length - 1);
  reset();
  save();
  render();
}
function removeFlag(flag) {
  state.flow.flags = state.flow.flags.filter(item => item !== flag);
  state.flow.goneFlags[flag.id] = state.flow.time = now();
  reset();
  save();
  render();
}
function dropFlow() {
  if (!sure) { sure = true; return render(); }
  state = { draft: fresh(), flow: null };
  step = -1;
  view = 'single';
  reset();
  save();
  drawPins();
  render();
  note.focus({ preventScroll: true });
}

// A step is a section somebody rests at for a moment, or another page. Passing by adds nothing.
let lastPath = location.pathname;
let lastY = scrollY;
let still = Date.now();
setInterval(() => {
  if (root.dataset.theme !== theme() || root.lang !== locale()) render();
  position();
  const moved = Math.abs(scrollY - lastY) > 3;
  lastY = scrollY;
  if (moved) still = Date.now();
  if (location.pathname !== lastPath) {
    lastPath = location.pathname;
    visitNumber += 1;
    still = Date.now() - 1000; // another page counts after half a second
    drawPins();
  }
  if (!state.flow || !panel.hidden || !layer.hidden || doc.hidden || Date.now() - still < 1500) return;
  const here = place();
  const current = state.flow.steps[step];
  if (current?.screen !== here.screen || current.path !== here.path || current.visit !== visitNumber) record();
}, 250);

// ---------------------------------------------------------------- sending

function ready(kind, whole, forForm = true) {
  const text = whole();
  if (kind === 'single') {
    const why = refusal(note.value, forForm ? text : '');
    if (why || REFUSED.test(text.replaceAll('\n', ' '))) { say(why || 'refused'); note.focus({ preventScroll: true }); return null; }
  } else if (forForm && text.length > 1900) { say('longReport'); return null; }
  return text;
}
/** Runs inside the click, or the browser refuses. Where it refuses anyway, the text is shown and selected. */
function copy(text, after) {
  const mine = (attempt += 1);
  const refused = () => {
    if (mine !== attempt) return;
    fallback.value = text;
    fallback.hidden = false;
    fallback.focus({ preventScroll: true });
    fallback.select();
    after(false);
  };
  try { navigator.clipboard.writeText(text).then(() => mine === attempt && after(true), refused); } catch { refused(); }
}
function viaForm(text) {
  copy(text, (ok) => {
    formLink.hidden = false;
    if (!ok) return say('blocked');
    window.open(FORM_URL, '_blank', 'noopener,noreferrer');
    say('opened');
  });
}
function submit(kind, whole) {
  const text = ready(kind, whole);
  if (!text || busy) return;
  if (!send) return viaForm(text);
  const mine = (attempt += 1);
  busy = true;
  say('saving');
  const typed = kind === 'single' ? note.value : text;
  send(kind === 'single' ? text : `Page: ${BASE}\nFeedback:\n${text}`, typed, retry).then(({ state: how, receipt }) => {
    busy = false;
    if (mine !== attempt) return;
    if (how === 'refused') viaForm(text); else say(how, receipt);
  }, () => {
    busy = false;
    if (mine !== attempt) return;
    retry = true;
    formLink.hidden = false;
    render();
    say('unconfirmed');
  });
}
function saveFile() {
  const file = new Blob([JSON.stringify(reportFile(state.flow, context(), FLOWS), null, 2)], { type: 'application/json' });
  const link = h('a', { href: URL.createObjectURL(file), download: `web-flow-report-${state.flow.created.slice(0, 10)}.json` });
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 4000);
  say('savedFile');
}

addEventListener('resize', position);
panel.addEventListener('keydown', (event) => { if (event.key === 'Escape') { event.stopPropagation(); shut(); } });
if (state.flow) { step = state.flow.steps.length - 1; visitNumber = Math.max(0, ...state.flow.steps.map(item => item.visit)) + (state.flow.steps.at(-1)?.path === safePath(location.pathname) ? 0 : 1); view = 'walk'; }
doc.body.append(root);
drawPins();
render();
position();
// A review page starts with the panel open, without taking the cursor. A running flow stays out of the way.
if (!state.closed && !state.flow) {
  brief = innerWidth < 1900 && !state.draft.text && !state.draft.marks.length;
  open(false);
  // Further down it would stand on the headlines: whoever scrolls on without using it keeps the first choices only.
  const shrink = () => {
    if (scrollY < innerHeight / 2) return;
    removeEventListener('scroll', shrink);
    if (panel.hidden || brief || view !== 'single' || state.draft.text || state.draft.marks.length || panel.contains(doc.activeElement)) return;
    brief = true;
    render();
  };
  addEventListener('scroll', shrink, { passive: true });
}
