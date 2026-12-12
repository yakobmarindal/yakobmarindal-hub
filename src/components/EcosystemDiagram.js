import { PORTFOLIO_PROJECTS } from '../logic/portfolioCatalog.js';
import { t } from '../i18n/i18n.js';
import { el, svgEl } from './domHelpers.js';

export function renderEcosystemDiagram({ doc, state, controller, onSelectProject }) {
  const lang = state.language;

  const nodes = [
    {
      id: PORTFOLIO_PROJECTS[0].id,
      x: 20,
      y: 42,
      w: 175,
      h: 112,
      tag: t(lang, 'diagram.node1Tag'),
      title: t(lang, 'diagram.node1Title'),
      sub: t(lang, 'diagram.node1Sub'),
      interactive: true,
      accent: 'var(--accent-primary)'
    },
    {
      id: PORTFOLIO_PROJECTS[1].id,
      x: 225,
      y: 42,
      w: 175,
      h: 112,
      tag: t(lang, 'diagram.node2Tag'),
      title: t(lang, 'diagram.node2Title'),
      sub: t(lang, 'diagram.node2Sub'),
      interactive: true,
      accent: 'var(--accent-primary)'
    },
    {
      id: PORTFOLIO_PROJECTS[2].id,
      x: 430,
      y: 42,
      w: 175,
      h: 112,
      tag: t(lang, 'diagram.node3Tag'),
      title: t(lang, 'diagram.node3Title'),
      sub: t(lang, 'diagram.node3Sub'),
      interactive: true,
      accent: 'var(--accent-primary)'
    },
    {
      id: 'archival-layer',
      x: 645,
      y: 42,
      w: 205,
      h: 112,
      tag: 'ARCHIVE',
      title: t(lang, 'diagram.archivalTitle'),
      subLines: [t(lang, 'diagram.archivalSubLine1'), t(lang, 'diagram.archivalSubLine2')],
      interactive: false,
      accent: 'var(--accent-secondary-text)'
    },
    {
      id: 'zenodo-orcid',
      x: 890,
      y: 42,
      w: 220,
      h: 112,
      tag: 'PID',
      title: t(lang, 'diagram.identityTitle'),
      subLines: [t(lang, 'diagram.identitySubLine1'), t(lang, 'diagram.identitySubLine2')],
      interactive: false,
      accent: 'var(--status-completed)'
    }
  ];

  const connectors = [
    { x1: 195, y1: 98, x2: 225, y2: 98 },
    { x1: 400, y1: 98, x2: 430, y2: 98 },
    { x1: 605, y1: 98, x2: 645, y2: 98 },
    { x1: 850, y1: 98, x2: 890, y2: 98 }
  ];

  // Strict 5-layer SVG painter order: connectors -> backgrounds -> outlines -> icons -> labels
  const defs = svgEl(
    doc,
    'defs',
    {},
    svgEl(
      doc,
      'marker',
      {
        id: 'hub-arrow-head',
        viewBox: '0 0 10 10',
        refX: '8',
        refY: '5',
        markerWidth: '6',
        markerHeight: '6',
        orient: 'auto-start-reverse'
      },
      svgEl(doc, 'path', { d: 'M 0 1 L 9 5 L 0 9 z', fill: 'var(--border-strong)' })
    )
  );

  const layerConnectors = svgEl(
    doc,
    'g',
    { 'data-layer': 'connectors' },
    connectors.map((c) =>
      svgEl(doc, 'line', {
        x1: c.x1,
        y1: c.y1,
        x2: c.x2 - 4,
        y2: c.y2,
        stroke: 'var(--border-strong)',
        'stroke-width': '2',
        'marker-end': 'url(#hub-arrow-head)'
      })
    )
  );

  const layerFills = svgEl(
    doc,
    'g',
    { 'data-layer': 'node-fills' },
    nodes.map((n) =>
      svgEl(doc, 'rect', {
        'data-node-rect': n.id,
        x: n.x,
        y: n.y,
        width: n.w,
        height: n.h,
        rx: '12',
        fill: 'var(--bg-elevated)'
      })
    )
  );

  const layerOutlines = svgEl(
    doc,
    'g',
    { 'data-layer': 'node-outlines' },
    nodes.map((n) =>
      svgEl(doc, 'rect', {
        x: n.x,
        y: n.y,
        width: n.w,
        height: n.h,
        rx: '12',
        fill: 'none',
        stroke: state.activeCitationProjectId === n.id ? 'var(--accent-primary)' : n.accent,
        'stroke-width': state.activeCitationProjectId === n.id ? '2.5' : '1.5'
      })
    )
  );

  const layerIcons = svgEl(
    doc,
    'g',
    { 'data-layer': 'node-icons' },
    nodes.map((n) =>
      svgEl(doc, 'circle', {
        cx: n.x + 20,
        cy: n.y + 22,
        r: '6',
        fill: n.accent
      })
    )
  );

  const layerLabels = svgEl(
    doc,
    'g',
    { 'data-layer': 'node-labels' },
    nodes.map((n) => {
      const groupAttrs = {
        'data-node-id': n.id
      };
      if (n.interactive) {
        groupAttrs.class = 'svg-node-interactive';
        groupAttrs.tabindex = '0';
        groupAttrs.role = 'button';
        groupAttrs['aria-label'] = `${n.title} (${n.tag}) — ${t(lang, 'cta.citeApp')}`;
      }

      const subtitleNode = Array.isArray(n.subLines)
        ? svgEl(
            doc,
            'text',
            {
              x: n.x + 14,
              y: n.y + 76,
              fill: 'var(--text-secondary)',
              'font-family': 'ui-monospace, monospace',
              'font-size': '11'
            },
            n.subLines.map((line, idx) =>
              svgEl(
                doc,
                'tspan',
                {
                  x: n.x + 14,
                  dy: idx === 0 ? '0' : '16'
                },
                line
              )
            )
          )
        : svgEl(
            doc,
            'text',
            {
              x: n.x + 14,
              y: n.y + 76,
              fill: 'var(--text-secondary)',
              'font-family': 'ui-monospace, monospace',
              'font-size': '11'
            },
            n.sub
          );

      const g = svgEl(
        doc,
        'g',
        groupAttrs,
        svgEl(doc, 'text', {
          x: n.x + 34,
          y: n.y + 26,
          fill: n.accent,
          'font-family': 'ui-monospace, monospace',
          'font-size': '11',
          'font-weight': '700'
        }, n.tag),
        svgEl(doc, 'text', {
          x: n.x + 14,
          y: n.y + 54,
          fill: 'var(--text-primary)',
          'font-family': 'Georgia, serif',
          'font-size': '14',
          'font-weight': '700'
        }, n.title),
        subtitleNode
      );

      if (n.interactive) {
        const activate = () => {
          controller.openCitationForProject(n.id);
          onSelectProject?.(n.id);
        };
        g.addEventListener('click', activate);
        g.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            activate();
          }
        });
      }

      return g;
    })
  );

  const svg = svgEl(
    doc,
    'svg',
    {
      class: 'ecosystem-svg',
      viewBox: '0 0 1130 196',
      role: 'img',
      'aria-labelledby': 'ecosystem-svg-title ecosystem-svg-desc'
    },
    svgEl(doc, 'title', { id: 'ecosystem-svg-title' }, t(lang, 'diagram.svgTitle')),
    svgEl(doc, 'desc', { id: 'ecosystem-svg-desc' }, t(lang, 'diagram.svgDesc')),
    defs,
    layerConnectors,
    layerFills,
    layerOutlines,
    layerIcons,
    layerLabels
  );

  return el(
    doc,
    'section',
    {
      id: 'ecosystem-diagram',
      className: 'section-block',
      attrs: { 'aria-labelledby': 'diagram-heading' }
    },
    el(
      doc,
      'div',
      { className: 'section-header' },
      el(doc, 'span', { className: 'eyebrow', text: t(lang, 'diagram.eyebrow') }),
      el(doc, 'h2', { id: 'diagram-heading', className: 'section-title', text: t(lang, 'diagram.title') }),
      el(doc, 'p', { className: 'section-subtitle', text: t(lang, 'diagram.subtitle') })
    ),
    el(
      doc,
      'div',
      { className: 'bento-card diagram-card' },
      el(
        doc,
        'div',
        {
          className: 'diagram-svg-wrap',
          attrs: { tabindex: '0', role: 'region', 'aria-label': t(lang, 'diagram.svgTitle') }
        },
        svg
      ),
      el(doc, 'p', { className: 'diagram-hint', text: t(lang, 'diagram.interactiveHint') })
    )
  );
}
