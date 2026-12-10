/**
 * Replaces the browser's native dropdown list (which CSS cannot style) with a themed one.
 *
 * The real <select> stays in the DOM as the source of truth, so form submission, validation,
 * programmatic `select.value = …` (followed by a `change` event) and no-JS fallback all keep
 * working. Applies to every `select.input` that isn't `multiple`.
 */

import { onPage } from './page';

const CHEVRON =
  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const CHECK =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

let uid = 0;
let openInstance: { close: (refocus?: boolean) => void } | null = null;

function enhance(select: HTMLSelectElement, signal: AbortSignal) {
  if (select.dataset.themed || select.multiple) return;
  select.dataset.themed = 'true';
  const id = `tsel-${++uid}`;
  const wrap = select.parentElement!;

  // ---- Trigger (sits where the native select was) ----
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'input select-trigger';
  trigger.setAttribute('role', 'combobox');
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-controls', `${id}-list`);
  const labelText = wrap.querySelector('.visually-hidden')?.textContent?.trim();
  if (labelText) trigger.setAttribute('aria-label', labelText);
  const valueEl = document.createElement('span');
  valueEl.className = 'select-value';
  trigger.append(valueEl);
  trigger.insertAdjacentHTML('beforeend', `<span class="select-chev">${CHEVRON}</span>`);

  // Native select: keep it for forms, hide it from sight and from assistive tech / tab order
  select.classList.add('select-native');
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  select.addEventListener('focus', () => trigger.focus());
  select.after(trigger);

  // ---- Listbox (portalled to <body> so no ancestor can clip it) ----
  const panel = document.createElement('div');
  panel.className = 'select-panel';
  panel.hidden = true;
  panel.dir = document.documentElement.dir;
  panel.lang = document.documentElement.lang;
  const list = document.createElement('ul');
  list.className = 'select-list';
  list.id = `${id}-list`;
  list.setAttribute('role', 'listbox');
  panel.append(list);
  document.body.append(panel);

  const items: { el: HTMLLIElement; opt: HTMLOptionElement }[] = [];

  const addOption = (opt: HTMLOptionElement, parent: HTMLElement) => {
    if (opt.disabled && !opt.value) return; // placeholder is shown in the trigger only
    const li = document.createElement('li');
    li.className = 'select-option';
    li.id = `${id}-o${items.length}`;
    li.setAttribute('role', 'option');
    if (opt.disabled) li.setAttribute('aria-disabled', 'true');
    li.innerHTML = `<span class="select-option-text"></span><span class="select-tick">${CHECK}</span>`;
    li.querySelector('.select-option-text')!.textContent = opt.textContent?.trim() ?? '';
    parent.append(li);
    items.push({ el: li, opt });
  };

  for (const child of Array.from(select.children)) {
    if (child instanceof HTMLOptGroupElement) {
      const g = document.createElement('li');
      g.setAttribute('role', 'presentation');
      const gl = document.createElement('span');
      gl.className = 'select-group-label';
      gl.id = `${id}-g${items.length}`;
      gl.textContent = child.label;
      const gu = document.createElement('ul');
      gu.setAttribute('role', 'group');
      gu.setAttribute('aria-labelledby', gl.id);
      gu.className = 'select-group';
      g.append(gl, gu);
      list.append(g);
      for (const opt of Array.from(child.children) as HTMLOptionElement[]) addOption(opt, gu);
    } else if (child instanceof HTMLOptionElement) {
      addOption(child, list);
    }
  }

  const selectedIndex = () => items.findIndex((i) => i.opt.value === select.value && select.value !== '');
  let active = -1;

  const syncValue = () => {
    const sel = select.selectedOptions[0];
    const idx = selectedIndex();
    const placeholder = !select.value;
    valueEl.textContent = (placeholder ? select.options[0]?.textContent : sel?.textContent)?.trim() ?? '';
    trigger.classList.toggle('is-placeholder', placeholder);
    items.forEach((it, i) => {
      it.el.setAttribute('aria-selected', String(i === idx));
      it.el.classList.toggle('is-selected', i === idx);
    });
  };

  const setActive = (i: number, scroll = true) => {
    active = i;
    items.forEach((it, n) => it.el.classList.toggle('is-active', n === i));
    const el = items[i]?.el;
    if (el) {
      trigger.setAttribute('aria-activedescendant', el.id);
      if (scroll) el.scrollIntoView({ block: 'nearest' });
    } else trigger.removeAttribute('aria-activedescendant');
  };

  const place = () => {
    const r = trigger.getBoundingClientRect();
    const gap = 6;
    const below = window.innerHeight - r.bottom - gap - 12;
    const above = r.top - gap - 12;
    const natural = Math.min(list.scrollHeight + 2, 320);
    const flip = below < Math.min(natural, 200) && above > below;
    const maxH = Math.max(120, Math.min(320, flip ? above : below));
    panel.style.width = `${r.width}px`;
    panel.style.left = `${r.left}px`;
    panel.style.maxHeight = `${maxH}px`;
    if (flip) {
      panel.style.top = 'auto';
      panel.style.bottom = `${window.innerHeight - r.top + gap}px`;
    } else {
      panel.style.bottom = 'auto';
      panel.style.top = `${r.bottom + gap}px`;
    }
    panel.classList.toggle('is-flipped', flip);
  };

  const onDocPointer = (e: Event) => {
    const t = e.target as Node;
    if (!panel.contains(t) && !trigger.contains(t)) close(false);
  };
  const onViewport = (e: Event) => {
    if (e.type === 'scroll' && panel.contains(e.target as Node)) return; // scrolling the list itself
    place();
  };

  function open() {
    if (!panel.hidden || select.disabled) return;
    openInstance?.close(false);
    panel.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    trigger.classList.add('is-open');
    syncValue();
    place();
    const idx = selectedIndex();
    setActive(idx >= 0 ? idx : items.findIndex((i) => !i.opt.disabled));
    document.addEventListener('pointerdown', onDocPointer, true);
    window.addEventListener('resize', onViewport);
    window.addEventListener('scroll', onViewport, true);
    openInstance = { close };
  }

  function close(refocus = true) {
    if (panel.hidden) return;
    panel.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.classList.remove('is-open');
    trigger.removeAttribute('aria-activedescendant');
    document.removeEventListener('pointerdown', onDocPointer, true);
    window.removeEventListener('resize', onViewport);
    window.removeEventListener('scroll', onViewport, true);
    if (openInstance?.close === close) openInstance = null;
    if (refocus) trigger.focus();
  }

  const choose = (i: number) => {
    const it = items[i];
    if (!it || it.opt.disabled) return;
    const changed = select.value !== it.opt.value;
    select.value = it.opt.value;
    syncValue();
    close();
    if (changed) {
      select.dispatchEvent(new Event('input', { bubbles: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  };

  const step = (from: number, dir: 1 | -1) => {
    for (let i = from + dir; i >= 0 && i < items.length; i += dir) if (!items[i].opt.disabled) return i;
    return from;
  };

  trigger.addEventListener('click', () => (panel.hidden ? open() : close()));

  let typed = '';
  let typedTimer = 0;
  trigger.addEventListener('keydown', (e) => {
    const isOpen = !panel.hidden;
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        e.preventDefault();
        if (!isOpen) return open();
        setActive(step(active, e.key === 'ArrowDown' ? 1 : -1));
        break;
      }
      case 'Home':
      case 'End':
        if (!isOpen) return;
        e.preventDefault();
        setActive(e.key === 'Home' ? step(-1, 1) : step(items.length, -1));
        break;
      case 'Enter':
      case ' ':
        if (e.key === ' ' && typed) break; // space inside a typeahead word
        e.preventDefault();
        if (isOpen) choose(active);
        else open();
        break;
      case 'Escape':
        if (isOpen) {
          e.preventDefault();
          close();
        }
        break;
      case 'Tab':
        if (isOpen) close(false);
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          typed += e.key.toLocaleLowerCase();
          window.clearTimeout(typedTimer);
          typedTimer = window.setTimeout(() => (typed = ''), 600);
          const from = typed.length === 1 ? active : active - 1;
          const order = [...items.keys()];
          const hit = [...order.slice(from + 1), ...order.slice(0, from + 1)].find((n) =>
            items[n].el.textContent!.trim().toLocaleLowerCase().startsWith(typed),
          );
          if (hit !== undefined) {
            if (!isOpen) open();
            setActive(hit);
          }
        }
    }
  });

  list.addEventListener('pointermove', (e) => {
    const i = items.findIndex((it) => it.el.contains(e.target as Node));
    if (i >= 0 && i !== active) setActive(i, false);
  });
  list.addEventListener('click', (e) => {
    const i = items.findIndex((it) => it.el.contains(e.target as Node));
    if (i >= 0) choose(i);
  });
  // Keep focus on the trigger while the pointer interacts with the list
  panel.addEventListener('mousedown', (e) => e.preventDefault());

  // Stay in sync with programmatic changes / form resets
  select.addEventListener('change', syncValue);
  select.form?.addEventListener('reset', () => setTimeout(syncValue));
  syncValue();

  // The page is being swapped (language switch): the list lives on <body>, so remove it explicitly
  signal.addEventListener('abort', () => {
    close(false);
    panel.remove();
  });
}

onPage((signal) => {
  document.querySelectorAll<HTMLSelectElement>('select.input').forEach((s) => enhance(s, signal));
});
