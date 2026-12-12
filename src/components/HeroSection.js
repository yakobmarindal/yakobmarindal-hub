import {
  HUB_IDENTITY,
  RESEARCHER_PROFILE,
  computeEcosystemMetrics
} from '../logic/portfolioCatalog.js';
import { t } from '../i18n/i18n.js';
import { createExternalLink, createIcon, el } from './domHelpers.js';

export function renderHeroSection({ doc, state }) {
  const lang = state.language;
  const metrics = computeEcosystemMetrics();
  const externalHint = t(lang, 'a11y.externalLinkNewTab');

  const dossierCard = el(
    doc,
    'div',
    { className: 'bento-card hero-dossier', dataset: { bentoTilt: 'true' } },
    el(doc, 'span', { className: 'eyebrow', text: t(lang, 'hero.eyebrow') }),
    el(
      doc,
      'div',
      { className: 'hero-identity-row' },
      el(doc, 'div', {
        className: 'monogram-badge monogram-badge-lg',
        text: RESEARCHER_PROFILE.monogram,
        attrs: { 'aria-hidden': 'true' }
      }),
      el(
        doc,
        'div',
        {},
        el(doc, 'h1', { className: 'hero-name', text: RESEARCHER_PROFILE.fullName }),
        el(doc, 'p', { className: 'hero-affiliation', text: RESEARCHER_PROFILE.affiliation })
      )
    ),
    el(doc, 'p', { className: 'hero-summary', text: t(lang, 'hero.summary') }),
    el(
      doc,
      'div',
      { className: 'status-banner' },
      createIcon(doc, 'info'),
      el(doc, 'span', { text: `${t(lang, 'header.preDeployBadge')} · ` }),
      el(doc, 'span', { text: `${t(lang, 'hero.targetUrlLabel')} ${HUB_IDENTITY.targetUrl}` })
    ),
    el(
      doc,
      'div',
      { className: 'hero-links-row' },
      createExternalLink(doc, {
        href: RESEARCHER_PROFILE.orcidUrl,
        text: `${t(lang, 'hero.orcidBadgeLabel')}: ${RESEARCHER_PROFILE.orcidId}`,
        className: 'btn btn-compact',
        srHint: externalHint
      }),
      createExternalLink(doc, {
        href: RESEARCHER_PROFILE.githubUrl,
        text: t(lang, 'hero.githubButton'),
        className: 'btn btn-compact',
        srHint: externalHint
      }),
      el(
        doc,
        'a',
        {
          className: 'btn btn-compact',
          attrs: { href: RESEARCHER_PROFILE.mailtoUrl }
        },
        `${t(lang, 'hero.emailButton')}: ${RESEARCHER_PROFILE.email}`
      )
    ),
    el(doc, 'p', { className: 'orcid-note', text: t(lang, 'hero.orcidMetaNote') }),
    el(
      doc,
      'div',
      { className: 'hero-cta-row' },
      el(doc, 'a', {
        className: 'btn btn-primary',
        text: t(lang, 'hero.exploreProjectsCta'),
        attrs: { href: '#project-showcase' }
      }),
      el(
        doc,
        'a',
        {
          className: 'btn',
          attrs: { href: '#citation-studio' }
        },
        createIcon(doc, 'quote'),
        el(doc, 'span', { text: t(lang, 'hero.openCitationCta') })
      )
    )
  );

  const metricCardsData = [
    {
      id: 'apps',
      value: `${metrics.liveApps} ${t(lang, 'metrics.appsValueSuffix')}`,
      label: t(lang, 'metrics.appsLabel'),
      note: t(lang, 'metrics.appsNote')
    },
    {
      id: 'dois',
      value: `${metrics.zenodoDois} ${t(lang, 'metrics.doisValueSuffix')}`,
      label: t(lang, 'metrics.doisLabel'),
      note: t(lang, 'metrics.doisNote')
    },
    {
      id: 'tests',
      value: `${metrics.automatedTests} ${t(lang, 'metrics.testsValueSuffix')}`,
      label: t(lang, 'metrics.testsLabel'),
      note: t(lang, 'metrics.testsNote')
    },
    {
      id: 'trackers',
      value: `${metrics.trackingServices} ${t(lang, 'metrics.trackersValueSuffix')}`,
      label: t(lang, 'metrics.trackersLabel'),
      note: t(lang, 'metrics.trackersNote')
    }
  ];

  const metricsCluster = el(
    doc,
    'div',
    {
      className: 'hero-metrics-cluster',
      attrs: { 'aria-label': t(lang, 'metrics.sectionTitle') }
    },
    metricCardsData.map((card) =>
      el(
        doc,
        'article',
        {
          className: 'bento-card metric-card',
          dataset: { metricId: card.id, bentoTilt: 'true' }
        },
        el(doc, 'div', { className: 'metric-value', text: card.value }),
        el(doc, 'div', { className: 'metric-label', text: card.label }),
        el(doc, 'div', { className: 'metric-note', text: card.note })
      )
    )
  );

  const secondaryStrip = el(
    doc,
    'div',
    {
      className: 'secondary-metrics-strip',
      attrs: { 'aria-label': t(lang, 'metrics.secondaryStripTitle') }
    },
    el(
      doc,
      'div',
      { className: 'strip-item' },
      el(doc, 'span', { className: 'strip-label', text: t(lang, 'metrics.apa7RefsLabel') }),
      el(doc, 'span', {
        className: 'strip-value',
        text: String(metrics.apa7References),
        dataset: { metricId: 'apa7-refs' }
      })
    ),
    el(
      doc,
      'div',
      { className: 'strip-item' },
      el(doc, 'span', { className: 'strip-label', text: t(lang, 'metrics.activeRefDoisLabel') }),
      el(doc, 'span', {
        className: 'strip-value',
        text: String(metrics.activeDoiReferences),
        dataset: { metricId: 'active-ref-dois' }
      })
    ),
    el(
      doc,
      'div',
      { className: 'strip-item' },
      el(doc, 'span', { className: 'strip-label', text: t(lang, 'metrics.runtimeDepsLabel') }),
      el(doc, 'span', {
        className: 'strip-value',
        text: String(metrics.runtimeDependencies),
        dataset: { metricId: 'runtime-deps' }
      })
    )
  );

  return el(
    doc,
    'section',
    {
      id: 'hero-section',
      className: 'section-block',
      attrs: { 'aria-labelledby': 'hero-heading' }
    },
    el(doc, 'h2', { id: 'hero-heading', className: 'sr-only', text: t(lang, 'nav.overview') }),
    el(doc, 'div', { className: 'hero-bento' }, dossierCard, metricsCluster, secondaryStrip)
  );
}
