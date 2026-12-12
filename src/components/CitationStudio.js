import { PORTFOLIO_PROJECTS, getProjectById } from '../logic/portfolioCatalog.js';
import {
  buildAllCitationsBundle,
  buildApa7Citation,
  buildBibtexCitation
} from '../logic/citationEngine.js';
import { copyTextWithFallback } from '../logic/shareHub.js';
import { t } from '../i18n/i18n.js';
import { createIcon, el } from './domHelpers.js';

export function renderCitationStudio({ doc, state, controller, navigatorObj }) {
  const lang = state.language;
  const activeId = state.activeCitationProjectId;
  const format = state.citationFormat;

  let citationText = '';
  let citationFailed = false;
  try {
    if (activeId === 'all') {
      citationText = buildAllCitationsBundle(format, PORTFOLIO_PROJECTS);
    } else if (format === 'bibtex') {
      citationText = buildBibtexCitation(activeId, PORTFOLIO_PROJECTS);
    } else {
      citationText = buildApa7Citation(activeId, PORTFOLIO_PROJECTS);
    }
  } catch {
    citationFailed = true;
    citationText = t(lang, 'errors.citationUnavailable');
  }

  const activeProject = activeId === 'all' ? null : getProjectById(activeId, PORTFOLIO_PROJECTS);
  const metadataSource = activeProject
    ? activeProject.zenodo.verifiedVia
    : PORTFOLIO_PROJECTS[0].zenodo.verifiedVia;

  const selectEl = el(
    doc,
    'select',
    {
      id: 'citation-project-select',
      className: 'studio-select',
      attrs: { 'data-action': 'select-citation-project' },
      on: {
        change: (event) => {
          controller.setActiveCitationProject(event.target.value);
        }
      }
    },
    PORTFOLIO_PROJECTS.map((project) =>
      el(doc, 'option', {
        text: `${project.order}. ${project.title} (${project.zenodo.doi})`,
        attrs: {
          value: project.id,
          selected: activeId === project.id ? 'selected' : null
        }
      })
    ),
    el(doc, 'option', {
      text: t(lang, 'citation.allProjectsOption'),
      attrs: {
        value: 'all',
        selected: activeId === 'all' ? 'selected' : null
      }
    })
  );

  // Sync value property cleanly for mock and browser DOMs
  selectEl.value = activeId;

  const tabApa7 = el(doc, 'button', {
    id: 'tab-apa7',
    className: 'tab-btn',
    text: t(lang, 'citation.tabApa7'),
    attrs: {
      type: 'button',
      role: 'tab',
      'aria-selected': format === 'apa7' ? 'true' : 'false',
      'aria-controls': 'citation-preview-textarea',
      tabindex: format === 'apa7' ? '0' : '-1',
      'data-format': 'apa7'
    },
    on: {
      click: () => controller.setCitationFormat('apa7'),
      keydown: (event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          controller.setCitationFormat('bibtex');
        }
      }
    }
  });

  const tabBibtex = el(doc, 'button', {
    id: 'tab-bibtex',
    className: 'tab-btn',
    text: t(lang, 'citation.tabBibtex'),
    attrs: {
      type: 'button',
      role: 'tab',
      'aria-selected': format === 'bibtex' ? 'true' : 'false',
      'aria-controls': 'citation-preview-textarea',
      tabindex: format === 'bibtex' ? '0' : '-1',
      'data-format': 'bibtex'
    },
    on: {
      click: () => controller.setCitationFormat('bibtex'),
      keydown: (event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          controller.setCitationFormat('apa7');
        }
      }
    }
  });

  const textarea = el(doc, 'textarea', {
    id: 'citation-preview-textarea',
    className: 'citation-textarea',
    text: citationText,
    attrs: {
      readonly: 'readonly',
      rows: activeId === 'all' || format === 'bibtex' ? '10' : '4',
      'aria-label': t(lang, 'citation.textareaLabel')
    }
  });
  textarea.value = citationText;

  const statusText = el(doc, 'p', {
    id: 'citation-copy-status',
    className: 'live-status',
    text: t(lang, 'clipboard.idle'),
    attrs: { role: 'status', 'aria-live': 'polite' }
  });

  const copyBtn = el(
    doc,
    'button',
    {
      id: 'citation-copy-btn',
      className: 'btn btn-primary',
      attrs: {
        type: 'button',
        'data-action': 'copy-citation',
        disabled: citationFailed ? 'disabled' : null
      },
      on: {
        click: async () => {
          const result = await copyTextWithFallback(textarea.value, {
            navigatorObj,
            documentObj: doc
          });
          if (result.ok) {
            statusText.textContent =
              result.method === 'clipboard-api'
                ? t(lang, 'clipboard.copiedApi')
                : t(lang, 'clipboard.copiedFallback');
          } else {
            statusText.textContent = t(lang, 'clipboard.failed');
          }
        }
      }
    },
    createIcon(doc, 'copy'),
    el(doc, 'span', { text: t(lang, 'citation.copyButton') })
  );

  return el(
    doc,
    'section',
    {
      id: 'citation-studio',
      className: 'section-block',
      attrs: { 'aria-labelledby': 'citation-heading' }
    },
    el(
      doc,
      'div',
      { className: 'section-header' },
      el(doc, 'span', { className: 'eyebrow', text: t(lang, 'citation.eyebrow') }),
      el(doc, 'h2', { id: 'citation-heading', className: 'section-title', text: t(lang, 'citation.title') }),
      el(doc, 'p', { className: 'section-subtitle', text: t(lang, 'citation.subtitle') })
    ),
    el(
      doc,
      'div',
      { className: 'bento-card citation-studio-card' },
      el(
        doc,
        'div',
        { className: 'citation-controls-row' },
        el(
          doc,
          'div',
          { className: 'selector-group' },
          el(doc, 'label', {
            className: 'field-label',
            text: t(lang, 'citation.projectSelectorLabel'),
            attrs: { for: 'citation-project-select' }
          }),
          selectEl
        ),
        el(
          doc,
          'div',
          {
            className: 'tablist',
            attrs: {
              role: 'tablist',
              'aria-label': t(lang, 'citation.formatTablistLabel')
            }
          },
          tabApa7,
          tabBibtex
        )
      ),
      el(
        doc,
        'div',
        { className: 'citation-meta-bar' },
        el(doc, 'span', { text: `${t(lang, 'citation.metadataSourceLabel')}: ${metadataSource}` }),
        el(doc, 'span', { text: t(lang, 'citation.metadataScopeNote') })
      ),
      el(
        doc,
        'div',
        {},
        el(doc, 'label', {
          className: 'field-label',
          text: t(lang, 'citation.textareaLabel'),
          attrs: { for: 'citation-preview-textarea' }
        }),
        textarea
      ),
      el(
        doc,
        'div',
        { className: 'citation-footer-row' },
        copyBtn,
        statusText
      )
    )
  );
}
