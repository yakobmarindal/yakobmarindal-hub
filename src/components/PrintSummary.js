import {
  HUB_IDENTITY,
  PORTFOLIO_PROJECTS,
  RESEARCHER_PROFILE,
  computeEcosystemMetrics
} from '../logic/portfolioCatalog.js';
import { buildApa7Citation } from '../logic/citationEngine.js';
import { t } from '../i18n/i18n.js';
import { el, svgEl } from './domHelpers.js';

function createPrintFlowSvg(doc) {
  const boxes = [
    { x: 4, w: 120, title: '#1 Psikoedukasi', sub: '119 tes · 6 ref' },
    { x: 144, w: 126, title: '#2 Regulasi Diri', sub: '97 tes · 11 ref' },
    { x: 290, w: 126, title: '#3 Desain Riset', sub: '57 tes · 7 ref' },
    { x: 436, w: 132, title: 'Arsip Terbuka', sub: 'MIT · v1.0.0' },
    { x: 588, w: 148, title: 'Zenodo + ORCID', sub: '3 DOI · 0009-0004...' }
  ];
  const arrows = [124, 270, 416, 568];

  return svgEl(
    doc,
    'svg',
    {
      viewBox: '0 0 740 54',
      width: '100%',
      height: '44',
      role: 'img',
      'aria-label': 'Alur konseptual tiga aplikasi menuju arsip Zenodo dan ORCID'
    },
    arrows.map((x) =>
      svgEl(doc, 'line', {
        x1: x + 2,
        y1: 27,
        x2: x + 18,
        y2: 27,
        stroke: '#334155',
        'stroke-width': '1.5'
      })
    ),
    boxes.map((b) =>
      svgEl(
        doc,
        'g',
        {},
        svgEl(doc, 'rect', {
          x: b.x,
          y: 4,
          width: b.w,
          height: 46,
          rx: '5',
          fill: '#F8FAFC',
          stroke: '#334155',
          'stroke-width': '1'
        }),
        svgEl(
          doc,
          'text',
          {
            x: b.x + 8,
            y: 22,
            fill: '#0F172A',
            'font-family': 'Georgia, serif',
            'font-size': '10',
            'font-weight': '700'
          },
          b.title
        ),
        svgEl(
          doc,
          'text',
          {
            x: b.x + 8,
            y: 38,
            fill: '#334155',
            'font-family': 'monospace',
            'font-size': '8.5'
          },
          b.sub
        )
      )
    )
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
    { val: String(metrics.runtimeDependencies), label: 'Runtime Deps' }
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
    createPrintFlowSvg(doc),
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
      text: `Target Hub: ${HUB_IDENTITY.targetUrl} · Repo: ${HUB_IDENTITY.targetRepositoryUrl}`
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
