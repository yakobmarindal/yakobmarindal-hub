const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Safe DOM element builder using createElement and text nodes only.
 */
export function el(doc, tag, options = {}, ...children) {
  const node = doc.createElement(tag);

  if (options.className) {
    node.className = options.className;
  }
  if (options.id) {
    node.id = options.id;
  }
  if (options.text !== undefined && options.text !== null) {
    node.textContent = String(options.text);
  }
  if (options.attrs) {
    for (const [key, value] of Object.entries(options.attrs)) {
      if (value !== undefined && value !== null && value !== false) {
        node.setAttribute(key, value === true ? '' : String(value));
      }
    }
  }
  if (options.dataset) {
    for (const [key, value] of Object.entries(options.dataset)) {
      if (value !== undefined && value !== null) {
        node.dataset[key] = String(value);
      }
    }
  }
  if (options.on) {
    for (const [eventName, handler] of Object.entries(options.on)) {
      if (typeof handler === 'function') {
        node.addEventListener(eventName, handler);
      }
    }
  }

  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) {
      continue;
    }
    if (typeof child === 'string' || typeof child === 'number') {
      node.append(doc.createTextNode(String(child)));
    } else {
      node.append(child);
    }
  }

  return node;
}

/**
 * Safe SVG element builder using createElementNS.
 */
export function svgEl(doc, tag, attrs = {}, ...children) {
  const node = doc.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value !== undefined && value !== null) {
      node.setAttribute(key, String(value));
    }
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) {
      continue;
    }
    if (typeof child === 'string' || typeof child === 'number') {
      node.append(doc.createTextNode(String(child)));
    } else {
      node.append(child);
    }
  }
  return node;
}

/**
 * Creates local geometric SVG icons without any external icon library.
 */
export function createIcon(doc, name, className = 'icon') {
  const svg = svgEl(doc, 'svg', {
    class: className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true'
  });

  switch (name) {
    case 'sun':
      svg.append(
        svgEl(doc, 'circle', { cx: '12', cy: '12', r: '4' }),
        svgEl(doc, 'path', { d: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41' })
      );
      break;
    case 'moon':
      svg.append(svgEl(doc, 'path', { d: 'M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z' }));
      break;
    case 'share':
      svg.append(
        svgEl(doc, 'circle', { cx: '18', cy: '5', r: '3' }),
        svgEl(doc, 'circle', { cx: '6', cy: '12', r: '3' }),
        svgEl(doc, 'circle', { cx: '18', cy: '19', r: '3' }),
        svgEl(doc, 'path', { d: 'M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98' })
      );
      break;
    case 'copy':
      svg.append(
        svgEl(doc, 'rect', { x: '9', y: '9', width: '13', height: '13', rx: '2' }),
        svgEl(doc, 'path', { d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' })
      );
      break;
    case 'external':
      svg.append(
        svgEl(doc, 'path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }),
        svgEl(doc, 'polyline', { points: '15 3 21 3 21 9' }),
        svgEl(doc, 'line', { x1: '10', y1: '14', x2: '21', y2: '3' })
      );
      break;
    case 'printer':
      svg.append(
        svgEl(doc, 'polyline', { points: '6 9 6 2 18 2 18 9' }),
        svgEl(doc, 'path', { d: 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2' }),
        svgEl(doc, 'rect', { x: '6', y: '14', width: '12', height: '8' })
      );
      break;
    case 'check':
      svg.append(svgEl(doc, 'polyline', { points: '20 6 9 17 4 12' }));
      break;
    case 'shield':
      svg.append(
        svgEl(doc, 'path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }),
        svgEl(doc, 'polyline', { points: '9 12 11 14 15 10' })
      );
      break;
    case 'info':
      svg.append(
        svgEl(doc, 'circle', { cx: '12', cy: '12', r: '10' }),
        svgEl(doc, 'line', { x1: '12', y1: '16', x2: '12', y2: '12' }),
        svgEl(doc, 'line', { x1: '12', y1: '8', x2: '12.01', y2: '8' })
      );
      break;
    case 'menu':
      svg.append(
        svgEl(doc, 'line', { x1: '3', y1: '6', x2: '21', y2: '6' }),
        svgEl(doc, 'line', { x1: '3', y1: '12', x2: '21', y2: '12' }),
        svgEl(doc, 'line', { x1: '3', y1: '18', x2: '21', y2: '18' })
      );
      break;
    case 'quote':
      svg.append(
        svgEl(doc, 'path', { d: 'M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z' }),
        svgEl(doc, 'path', { d: 'M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z' })
      );
      break;
    case 'close':
      svg.append(
        svgEl(doc, 'line', { x1: '18', y1: '6', x2: '6', y2: '18' }),
        svgEl(doc, 'line', { x1: '6', y1: '6', x2: '18', y2: '18' })
      );
      break;
    default:
      svg.append(svgEl(doc, 'circle', { cx: '12', cy: '12', r: '6' }));
  }

  return svg;
}

export function createExternalLink(doc, { href, text, className, attrs = {}, icon = 'external', srHint = '' }) {
  const linkAttrs = {
    href,
    target: '_blank',
    rel: 'noopener noreferrer',
    ...attrs
  };

  return el(
    doc,
    'a',
    { className, attrs: linkAttrs },
    text,
    srHint ? el(doc, 'span', { className: 'sr-only', text: ` ${srHint}` }) : null,
    icon ? createIcon(doc, icon) : null
  );
}
