import {
  HUB_IDENTITY,
  PORTFOLIO_PROJECTS,
  RESEARCHER_PROFILE,
  computeEcosystemMetrics
} from '../logic/portfolioCatalog.js';
import { buildApa7Citation } from '../logic/citationEngine.js';
import { t } from '../i18n/i18n.js';
import { el, svgEl } from './domHelpers.js';

function createPrintFlowSvg(doc, lang) {
  const boxes = [
    {
      id: PORTFOLIO_PROJECTS[0].id,
      x: 2,
      w: 124,
      title: `${t(lang, 'diagram.node1Tag')} ${t(lang, 'diagram.node1Title')}`,
      sub: t(lang, 'diagram.node1Sub')
    },
    {
      id: PORTFOLIO_PROJECTS[1].id,
      x: 140,
      w: 124,
      title: `${t(lang, 'diagram.node2Tag')} ${t(lang, 'diagram.node2Title')}`,
      sub: t(lang, 'diagram.node2Sub')
    },
    {
      id: PORTFOLIO_PROJECTS[2].id,
      x: 278,
      w: 124,
      title: `${t(lang, 'diagram.node3Tag')} ${t(lang, 'diagram.node3Title')}`,
      sub: t(lang, 'diagram.node3Sub')
    },
    {
      id: 'archival-layer',
      x: 416,
      w: 152,
      title: t(lang, 'diagram.archivalTitle'),
      subLines: [t(lang, 'diagram.archivalSubLine1'), t(lang, 'diagram.archivalSubLine2')]
    },
    {
      id: 'zenodo-orcid',
      x: 582,
      w: 156,
      title: t(lang, 'diagram.identityTitle'),
      subLines: [t(lang, 'diagram.identitySubLine1'), t(lang, 'diagram.identitySubLine2')]
    }
  ];
  const arrows = [126, 264, 402, 568];

  return svgEl(
    doc,
    'svg',
    {
      class: 'print-flow-svg',
      viewBox: '0 0 740 66',
      width: '100%',
      height: '64',
      role: 'img',
      'aria-label': t(lang, 'print.svgAriaLabel')
    },
    svgEl(
      doc,
      'defs',
      {},
      svgEl(
        doc,
        'marker',
        {
          id: 'print-arrow-head',
          viewBox: '0 0 10 10',
          refX: '8',
          refY: '5',
          markerWidth: '5',
          markerHeight: '5',
          orient: 'auto-start-reverse'
        },
        svgEl(doc, 'path', { d: 'M 0 1 L 9 5 L 0 9 z', fill: '#334155' })
      )
    ),
    arrows.map((x) =>
      svgEl(doc, 'line', {
        x1: x + 1,
        y1: 33,
        x2: x + 12,
        y2: 33,
        stroke: '#334155',
        'stroke-width': '1.5',
        'marker-end': 'url(#print-arrow-head)'
      })
    ),
    boxes.map((b) => {
      const subText = Array.isArray(b.subLines)
        ? svgEl(
            doc,
            'text',
            {
              x: b.x + 10,
              y: 35,
              fill: '#334155',
              'font-family': 'monospace',
              'font-size': '8.2'
            },
            b.subLines.map((line, idx) =>
              svgEl(
                doc,
                'tspan',
                {
                  x: b.x + 10,
                  dy: idx === 0 ? '0' : '12'
                },
                line
              )
            )
          )
        : svgEl(
            doc,
            'text',
            {
              x: b.x + 10,
              y: 38,
              fill: '#334155',
              'font-family': 'monospace',
              'font-size': '8.2'
            },
            b.sub
          );

      return svgEl(
        doc,
        'g',
        { 'data-print-node': b.id },
        svgEl(doc, 'rect', {
          x: b.x,
          y: 2,
          width: b.w,
          height: 62,
          rx: '5',
          fill: '#F8FAFC',
          stroke: '#334155',
          'stroke-width': '1'
        }),
        svgEl(
          doc,
          'text',
          {
            x: b.x + 10,
            y: 20,
            fill: '#0F172A',
            'font-family': 'Georgia, serif',
            'font-size': '9.5',
            'font-weight': '700'
          },
          b.title
        ),
        subText
      );
    })
  );
}

export function renderPrintSummary({ doc, state }) {
  const lang = state.language;
  const metrics = computeEcosystemMetrics();

  const header = el(
    doc,
    'div',
    { className: 'print-header' },
    el(
      doc,
      'div',
      {},
      el(doc, 'h2', { className: 'print-title', text: t(lang, 'print.documentTitle') }),
      el(doc, 'p', { className: 'print-subtitle', text: t(lang, 'print.documentSubtitle') })
    ),
    el(doc, 'span', { className: 'print-status-tag', text: t(lang, 'print.statusNote') })
  );

  const identitySection = el(
    doc,
    'div',
    { className: 'print-section' },
    el(doc, 'h3', { className: 'print-section-title', text: t(lang, 'print.researcherSection') }),
    el(
      doc,
      'div',
      { className: 'print-identity-grid' },
      el(doc, 'div', {
        text: `${RESEARCHER_PROFILE.fullName} (${RESEARCHER_PROFILE.monogram})`
      }),
      el(doc, 'div', { text: `ORCID: ${RESEARCHER_PROFILE.orcidUrl}` }),
      el(doc, 'div', { text: RESEARCHER_PROFILE.affiliation }),
      el(doc, 'div', { text: `GitHub: ${RESEARCHER_PROFILE.githubUrl} · Email: ${RESEARCHER_PROFILE.email}` })
    )
  );

  const metricCells = [
    { val: String(metrics.liveApps), label: t(lang, 'metrics.appsValueSuffix') },
    { val: String(metrics.zenodoDois), label: t(lang, 'metrics.doisValueSuffix') },
    { val: String(metrics.automatedTests), label: t(lang, 'metrics.testsValueSuffix') },
    { val: String(metrics.apa7References), label: t(lang, 'projects.apa7Label') },
    { val: String(metrics.activeDoiReferences), label: t(lang, 'projects.activeDoiLabel') },
    { val: String(metrics.trackingServices), label: t(lang, 'metrics.trackersValueSuffix') },
    { val: String(metrics.runtimeDependencies), label: t(lang, 'print.runtimeDepsShort') }
  ];

  const metricsSection = el(
    doc,
    'div',
    { className: 'print-section' },
    el(doc, 'h3', { className: 'print-section-title', text: t(lang, 'print.metricsSection') }),
    el(
      doc,
      'div',
      { className: 'print-metrics-row' },
      metricCells.map((cell) =>
        el(
          doc,
          'div',
          { className: 'print-metric-cell' },
          el(doc, 'strong', { text: cell.val }),
          el(doc, 'span', { text: cell.label })
        )
      )
    )
  );

  const catalogTable = el(
    doc,
    'table',
    { className: 'print-table' },
    el(
      doc,
      'thead',
      {},
      el(
        doc,
        'tr',
        {},
        el(doc, 'th', { text: t(lang, 'print.tableHeaders.project') }),
        el(doc, 'th', { text: t(lang, 'print.tableHeaders.liveUrl') }),
        el(doc, 'th', { text: t(lang, 'print.tableHeaders.zenodoDoi') }),
        el(doc, 'th', { text: t(lang, 'print.tableHeaders.version') }),
        el(doc, 'th', { text: t(lang, 'print.tableHeaders.tests') }),
        el(doc, 'th', { text: t(lang, 'print.tableHeaders.refs') })
      )
    ),
    el(
      doc,
      'tbody',
      {},
      PORTFOLIO_PROJECTS.map((project) =>
        el(
          doc,
          'tr',
          {},
          el(doc, 'td', { text: project.title }),
          el(doc, 'td', { text: project.liveUrl }),
          el(doc, 'td', { text: project.zenodo.doiUrl }),
          el(doc, 'td', { text: `${project.version} (${project.license})` }),
          el(doc, 'td', { text: String(project.metrics.automatedTests) }),
          el(
            doc,
            'td',
            {
              text: `${project.metrics.apa7References} (${project.metrics.activeDoiReferences} DOI)`
            }
          )
        )
      )
    )
  );

  const catalogSection = el(
    doc,
    'div',
    { className: 'print-section' },
    el(doc, 'h3', { className: 'print-section-title', text: t(lang, 'print.catalogSection') }),
    catalogTable
  );

  const citationList = el(
    doc,
    'ol',
    { className: 'print-citations-list' },
    PORTFOLIO_PROJECTS.map((project) =>
      el(doc, 'li', { text: buildApa7Citation(project.id, PORTFOLIO_PROJECTS) })
    )
  );

  const citationSection = el(
    doc,
    'div',
    { className: 'print-section' },
    el(doc, 'h3', { className: 'print-section-title', text: t(lang, 'print.citationSection') }),
    citationList
  );

  const architectureSection = el(
    doc,
    'div',
    { className: 'print-section' },
    el(doc, 'h3', { className: 'print-section-title', text: t(lang, 'print.architectureSection') }),
    createPrintFlowSvg(doc, lang),
    el(doc, 'p', { className: 'print-para', text: t(lang, 'print.architectureSummary') })
  );

  const ethicsSection = el(
    doc,
    'div',
    { className: 'print-section' },
    el(doc, 'h3', { className: 'print-section-title', text: t(lang, 'print.ethicsSection') }),
    el(doc, 'p', { className: 'print-para', text: t(lang, 'print.ethicsBody') })
  );

  const footer = el(
    doc,
    'div',
    { className: 'print-footer' },
    el(doc, 'span', {
      text: `${HUB_IDENTITY.license} License · ${HUB_IDENTITY.copyright}`
    }),
    el(doc, 'span', {
      text: `${t(lang, 'print.hubLabel')}: ${HUB_IDENTITY.targetUrl} · ${t(lang, 'print.repoLabel')}: ${HUB_IDENTITY.targetRepositoryUrl}`
    })
  );

  return el(
    doc,
    'section',
    {
      className: 'print-summary',
      attrs: { 'aria-label': t(lang, 'print.documentSubtitle') }
    },
    header,
    identitySection,
    metricsSection,
    catalogSection,
    citationSection,
    architectureSection,
    ethicsSection,
    footer
  );
}
