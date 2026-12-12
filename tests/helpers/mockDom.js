function matchSingleSelector(el, selector) {
  if (!el || el.nodeType !== 1) {
    return false;
  }

  let rem = selector.trim();
  const tagMatch = /^([a-zA-Z0-9_-]+)/.exec(rem);
  if (tagMatch) {
    if (el.tagName.toLowerCase() !== tagMatch[1].toLowerCase()) {
      return false;
    }
    rem = rem.slice(tagMatch[0].length);
  }

  while (rem.length > 0) {
    if (rem.startsWith('#')) {
      const m = /^#([a-zA-Z0-9_-]+)/.exec(rem);
      if (!m || el.id !== m[1]) {
        return false;
      }
      rem = rem.slice(m[0].length);
    } else if (rem.startsWith('.')) {
      const m = /^\.([a-zA-Z0-9_-]+)/.exec(rem);
      if (!m) {
        return false;
      }
      const classes = String(el.className || '').split(/\s+/).filter(Boolean);
      if (!classes.includes(m[1])) {
        return false;
      }
      rem = rem.slice(m[0].length);
    } else if (rem.startsWith('[')) {
      const m = /^\[([a-zA-Z0-9_-]+)(?:="([^"]*)")?\]/.exec(rem);
      if (!m) {
        return false;
      }
      const attrVal = el.getAttribute(m[1]);
      if (m[2] !== undefined) {
        if (attrVal !== m[2]) {
          return false;
        }
      } else if (attrVal === null) {
        return false;
      }
      rem = rem.slice(m[0].length);
    } else {
      return false;
    }
  }

  return true;
}

class MockTextNode {
  constructor(text) {
    this.nodeType = 3;
    this.textContent = String(text);
    this.parentNode = null;
  }
}

class MockElement {
  constructor(tagName, ownerDocument, namespaceURI = null) {
    this.nodeType = 1;
    this.tagName = String(tagName);
    this.namespaceURI = namespaceURI;
    this.ownerDocument = ownerDocument;
    this.attributes = new Map();
    this.childNodes = [];
    this.parentNode = null;
    this.listeners = new Map();
    this.style = {
      props: new Map(),
      setProperty: (k, v) => this.style.props.set(k, v),
      removeProperty: (k) => this.style.props.delete(k)
    };
    this.dataset = new Proxy(
      {},
      {
        set: (_target, prop, value) => {
          const kebab = String(prop).replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
          this.setAttribute(`data-${kebab}`, String(value));
          return true;
        },
        get: (_target, prop) => {
          const kebab = String(prop).replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
          return this.getAttribute(`data-${kebab}`) ?? undefined;
        }
      }
    );
    this._value = '';
    this.selected = false;
  }

  get id() {
    return this.getAttribute('id') ?? '';
  }

  set id(val) {
    this.setAttribute('id', String(val));
  }

  get className() {
    return this.getAttribute('class') ?? '';
  }

  set className(val) {
    this.setAttribute('class', String(val));
  }

  get value() {
    return this._value;
  }

  set value(val) {
    this._value = String(val ?? '');
  }

  get textContent() {
    return this.childNodes.map((c) => c.textContent).join('');
  }

  set textContent(val) {
    this.childNodes = [];
    if (val !== null && val !== undefined && String(val) !== '') {
      const txt = new MockTextNode(String(val));
      txt.parentNode = this;
      this.childNodes.push(txt);
    }
  }

  set innerHTML(_val) {
    throw new Error('Forbidden DOM injection API: innerHTML is blocked in MockElement');
  }

  get innerHTML() {
    throw new Error('Forbidden DOM injection API: innerHTML is blocked in MockElement');
  }

  set outerHTML(_val) {
    throw new Error('Forbidden DOM injection API: outerHTML is blocked in MockElement');
  }

  insertAdjacentHTML() {
    throw new Error('Forbidden DOM injection API: insertAdjacentHTML is blocked in MockElement');
  }

  setAttribute(name, value) {
    const key = String(name);
    const val = String(value);
    if (key === 'class') {
      this.attributes.set('class', val);
    } else {
      this.attributes.set(key, val);
    }
  }

  getAttribute(name) {
    return this.attributes.has(name) ? this.attributes.get(name) : null;
  }

  removeAttribute(name) {
    this.attributes.delete(name);
  }

  append(...nodes) {
    for (const node of nodes) {
      if (node === null || node === undefined) {
        continue;
      }
      const item = typeof node === 'string' ? new MockTextNode(node) : node;
      item.parentNode = this;
      this.childNodes.push(item);
    }
  }

  replaceChildren(...nodes) {
    for (const child of this.childNodes) {
      child.parentNode = null;
    }
    this.childNodes = [];
    this.append(...nodes);
  }

  removeChild(child) {
    const idx = this.childNodes.indexOf(child);
    if (idx !== -1) {
      this.childNodes.splice(idx, 1);
      child.parentNode = null;
    }
  }

  remove() {
    if (this.parentNode) {
      this.parentNode.removeChild(this);
    }
  }

  addEventListener(type, fn) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    this.listeners.get(type).add(fn);
  }

  removeEventListener(type, fn) {
    this.listeners.get(type)?.delete(fn);
  }

  dispatchEvent(event) {
    const evt = {
      type: event.type,
      target: event.target ?? this,
      currentTarget: this,
      key: event.key,
      defaultPrevented: false,
      preventDefault() {
        this.defaultPrevented = true;
      },
      ...event
    };
    const handlers = this.listeners.get(evt.type);
    if (handlers) {
      for (const fn of [...handlers]) {
        fn(evt);
      }
    }
    return !evt.defaultPrevented;
  }

  click() {
    return this.dispatchEvent({ type: 'click', target: this });
  }

  focus() {
    this.ownerDocument.activeElement = this;
  }

  select() {
    this.selected = true;
  }

  setSelectionRange() {}

  scrollIntoView() {}

  getBoundingClientRect() {
    return { left: 0, top: 0, width: 320, height: 180 };
  }

  closest(selector) {
    let curr = this;
    while (curr) {
      if (matchSingleSelector(curr, selector)) {
        return curr;
      }
      curr = curr.parentNode;
    }
    return null;
  }

  querySelectorAll(selector) {
    const results = [];
    const walk = (node) => {
      for (const child of node.childNodes ?? []) {
        if (child.nodeType === 1) {
          if (matchSingleSelector(child, selector)) {
            results.push(child);
          }
          walk(child);
        }
      }
    };
    walk(this);
    return results;
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] ?? null;
  }
}

export function createMockDocument({ execCommandResult = true } = {}) {
  const doc = {
    title: '',
    activeElement: null,
    execCommandCalls: [],
    documentElement: null,
    body: null,
    createElement(tag) {
      return new MockElement(tag, doc, null);
    },
    createElementNS(ns, tag) {
      return new MockElement(tag, doc, ns);
    },
    createTextNode(text) {
      return new MockTextNode(text);
    },
    execCommand(cmd) {
      doc.execCommandCalls.push(cmd);
      return execCommandResult;
    },
    write() {
      throw new Error('Forbidden DOM injection API: document.write is blocked in MockDocument');
    }
  };

  doc.documentElement = new MockElement('html', doc);
  doc.body = new MockElement('body', doc);
  doc.documentElement.append(doc.body);
  doc.activeElement = doc.body;

  return doc;
}
