import {
  PORTFOLIO_PROJECTS,
  getAvailableDomains
} from '../logic/portfolioCatalog.js';
import { t } from '../i18n/i18n.js';
import { createExternalLink, createIcon, el } from './domHelpers.js';

export function renderProjectShowcase({ doc, state, controller, onOpenCitation }) {
  const lang = state.language;
  const externalHint = t(lang, 'a11y.externalLinkNewTab');
  const domains = ['all', ...getAvailableDomains(PORTFOLIO_PROJECTS)];

  const filteredProjects =
    state.activeDomainFilter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.domain === state.activeDomainFilter);

  const filterBar = el(
    doc,
    'div',
    {
      className: 'filter-bar',
      attrs: { role: 'group', 'aria-label': t(lang, 'projects.filterLabel') }
    },
    el(doc, 'span', { className: 'filter-label', text: `${t(lang, 'projects.filterLabel')}:` }),
    domains.map((domainKey) =>
      el(doc, 'button', {
        className: 'btn btn-compact filter-btn',
        text: t(lang, `domains.${domainKey}`),
        attrs: {
          type: 'button',
          'data-domain-filter': domainKey,
          'aria-pressed': state.activeDomainFilter === domainKey ? 'true' : 'false'
        },
        on: { click: () => controller.setActiveDomainFilter(domainKey) }
      })
    )
  );

  const filterStatus = el(doc, 'p', {
    className: 'sr-only',
    text: t(lang, 'a11y.activeFilterStatus', {
      count: filteredProjects.length,
      total: PORTFOLIO_PROJECTS.length,
      domain: t(lang, `domains.${state.activeDomainFilter}`)
    }),
    attrs: { 'aria-live': 'polite' }
  });

  let gridChildren;
  if (filteredProjects.length === 0) {
    gridChildren = [
      el(
        doc,
        'div',
        { className: 'bento-card empty-state' },
        el(doc, 'h3', { text: t(lang, 'empty.noProjectsTitle') }),
        el(doc, 'p', { text: t(lang, 'empty.noProjectsDescription') }),
        el(doc, 'button', {
          className: 'btn btn-primary',
          text: t(lang, 'empty.resetFilterButton'),
          attrs: { type: 'button' },
          on: { click: () => controller.setActiveDomainFilter('all') }
        })
      )
    ];
  } else {
    gridChildren = filteredProjects.map((project) => {
      const featureItems = (project.features[lang] ?? project.features.id).map((featureText) =>
        el(doc, 'li', { text: featureText })
      );

      const cardTop = el(
        doc,
        'div',
        { className: 'project-card-top' },
        el(
          doc,
          'div',
          { className: 'project-badges' },
          el(
            doc,
            'span',
            { className: 'badge badge-live' },
            createIcon(doc, 'check'),
            el(doc, 'span', { text: t(lang, 'projects.statusLive') })
          ),
          el(doc, 'span', {
            className: 'badge badge-domain',
            text: t(lang, `domains.${project.domain}`)
          })
        ),
        el(doc, 'h3', { className: 'project-title', text: project.title }),
        el(doc, 'p', {
          className: 'project-desc',
          text: project.description[lang] ?? project.description.id
        }),
        el(
          doc,
          'div',
          { className: 'project-stats-grid' },
          el(
            doc,
            'div',
            { className: 'stat-cell' },
            el(doc, 'span', { className: 'stat-num', text: String(project.metrics.automatedTests) }),
            el(doc, 'span', { className: 'stat-name', text: t(lang, 'projects.testsLabel') })
          ),
          el(
            doc,
            'div',
            { className: 'stat-cell' },
            el(doc, 'span', { className: 'stat-num', text: String(project.metrics.apa7References) }),
            el(doc, 'span', { className: 'stat-name', text: t(lang, 'projects.apa7Label') })
          ),
          el(
            doc,
            'div',
            { className: 'stat-cell' },
            el(doc, 'span', { className: 'stat-num', text: String(project.metrics.activeDoiReferences) }),
            el(doc, 'span', { className: 'stat-name', text: t(lang, 'projects.activeDoiLabel') })
          )
        ),
        el(doc, 'ul', { className: 'project-features' }, featureItems),
        el(
          doc,
          'dl',
          { className: 'project-meta-list' },
          el(
            doc,
            'div',
            { className: 'meta-row' },
            el(doc, 'dt', { text: t(lang, 'projects.doiLabel') }),
            el(doc, 'dd', { text: project.zenodo.doi })
          ),
          el(
            doc,
            'div',
            { className: 'meta-row' },
            el(doc, 'dt', { text: t(lang, 'projects.versionLabel') }),
            el(doc, 'dd', { text: `${project.version} · ${project.releaseDate} · ${project.license}` })
          )
        )
      );

      const actions = el(
        doc,
        'div',
        { className: 'project-actions' },
        createExternalLink(doc, {
          href: project.liveUrl,
          text: t(lang, 'cta.openLive'),
          className: 'btn btn-primary btn-compact',
          srHint: externalHint
        }),
        createExternalLink(doc, {
          href: project.repositoryUrl,
          text: t(lang, 'cta.openRepo'),
          className: 'btn btn-compact',
          srHint: externalHint
        }),
        createExternalLink(doc, {
          href: project.zenodo.doiUrl,
          text: t(lang, 'cta.openZenodo'),
          className: 'btn btn-compact',
          srHint: externalHint
        }),
        el(
          doc,
          'button',
          {
            className: 'btn btn-compact',
            attrs: {
              type: 'button',
              'data-action': 'cite-project',
              'data-project-id': project.id
            },
            on: {
              click: () => {
                controller.openCitationForProject(project.id);
                onOpenCitation?.(project.id);
              }
            }
          },
          createIcon(doc, 'quote'),
          el(doc, 'span', { text: t(lang, 'cta.citeApp') })
        )
      );

      return el(
        doc,
        'article',
        {
          className: 'bento-card project-card',
          dataset: { projectId: project.id, bentoTilt: 'true' }
        },
        cardTop,
        actions
      );
    });
  }

  return el(
    doc,
    'section',
    {
      id: 'project-showcase',
      className: 'section-block',
      attrs: { 'aria-labelledby': 'projects-heading' }
    },
    el(
      doc,
      'div',
      { className: 'section-header' },
      el(doc, 'span', { className: 'eyebrow', text: t(lang, 'projects.eyebrow') }),
      el(doc, 'h2', { id: 'projects-heading', className: 'section-title', text: t(lang, 'projects.title') }),
      el(doc, 'p', { className: 'section-subtitle', text: t(lang, 'projects.subtitle') })
    ),
    filterBar,
    filterStatus,
    el(doc, 'div', { className: 'projects-bento' }, gridChildren)
  );
}
