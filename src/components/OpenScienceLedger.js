import { ROADMAP_STAGES } from '../logic/portfolioCatalog.js';
import { t } from '../i18n/i18n.js';
import { createIcon, el } from './domHelpers.js';

function getRoadmapBadgeClass(status) {
  switch (status) {
    case 'completed':
      return 'badge badge-live';
    case 'in-progress':
      return 'badge badge-progress';
    default:
      return 'badge badge-planned';
  }
}

function getRoadmapIcon(status) {
  switch (status) {
    case 'completed':
      return 'check';
    case 'in-progress':
      return 'info';
    default:
      return 'info';
  }
}

export function renderOpenScienceLedger({ doc, state }) {
  const lang = state.language;
  const privacyItems = t(lang, 'ledger.privacyItems');
  const ethicsBoundaries = t(lang, 'ledger.ethicsBoundaries');
  const roadmapStages = t(lang, 'ledger.roadmapStages');
  const statusLabels = t(lang, 'ledger.statusLabels');

  const privacyCard = el(
    doc,
    'article',
    { className: 'bento-card ledger-privacy', dataset: { bentoTilt: 'true' } },
    el(doc, 'h3', { className: 'ledger-title', text: t(lang, 'ledger.privacyTitle') }),
    el(doc, 'p', { className: 'ledger-sub', text: t(lang, 'ledger.privacySubtitle') }),
    el(
      doc,
      'ul',
      { className: 'check-list' },
      privacyItems.map((item) =>
        el(
          doc,
          'li',
          { className: 'check-item' },
          createIcon(doc, 'shield', 'icon check-icon'),
          el(doc, 'span', { text: item })
        )
      )
    )
  );

  const ethicsCard = el(
    doc,
    'article',
    { className: 'bento-card ledger-ethics', dataset: { bentoTilt: 'true' } },
    el(doc, 'h3', { className: 'ledger-title', text: t(lang, 'ledger.ethicsTitle') }),
    el(doc, 'p', { className: 'ledger-sub', text: t(lang, 'ledger.ethicsSubtitle') }),
    el(
      doc,
      'ul',
      { className: 'check-list' },
      ethicsBoundaries.map((item) =>
        el(
          doc,
          'li',
          { className: 'check-item' },
          createIcon(doc, 'info', 'icon boundary-icon'),
          el(doc, 'span', { text: item })
        )
      )
    ),
    el(
      doc,
      'div',
      { className: 'evidence-grid' },
      el(
        doc,
        'div',
        { className: 'evidence-box' },
        el(doc, 'h4', { text: t(lang, 'ledger.evidenceInformedTitle') }),
        el(doc, 'p', { text: t(lang, 'ledger.evidenceInformedDesc') })
      ),
      el(
        doc,
        'div',
        { className: 'evidence-box' },
        el(doc, 'h4', { text: t(lang, 'ledger.empiricallyValidatedTitle') }),
        el(doc, 'p', { text: t(lang, 'ledger.empiricallyValidatedDesc') })
      )
    )
  );

  const roadmapCard = el(
    doc,
    'article',
    { className: 'bento-card ledger-roadmap' },
    el(doc, 'h3', { className: 'ledger-title', text: t(lang, 'ledger.roadmapTitle') }),
    el(doc, 'p', { className: 'ledger-sub', text: t(lang, 'ledger.roadmapSubtitle') }),
    el(
      doc,
      'div',
      { className: 'roadmap-grid' },
      roadmapStages.map((stage, index) => {
        const canonicalStatus = ROADMAP_STAGES[index]?.status ?? stage.status;
        return el(
          doc,
          'div',
          { className: 'roadmap-card', dataset: { roadmapStatus: canonicalStatus } },
          el(
            doc,
            'div',
            { className: 'roadmap-top' },
            el(doc, 'span', { className: 'roadmap-stage-code', text: stage.stage }),
            el(
              doc,
              'span',
              { className: getRoadmapBadgeClass(canonicalStatus) },
              createIcon(doc, getRoadmapIcon(canonicalStatus)),
              el(doc, 'span', { text: statusLabels[canonicalStatus] ?? canonicalStatus })
            )
          ),
          el(doc, 'h4', { text: stage.title }),
          el(doc, 'p', { text: stage.detail })
        );
      })
    )
  );

  return el(
    doc,
    'section',
    {
      id: 'open-science-ledger',
      className: 'section-block',
      attrs: { 'aria-labelledby': 'ledger-heading' }
    },
    el(
      doc,
      'div',
      { className: 'section-header' },
      el(doc, 'span', { className: 'eyebrow', text: t(lang, 'ledger.eyebrow') }),
      el(doc, 'h2', { id: 'ledger-heading', className: 'section-title', text: t(lang, 'ledger.title') })
    ),
    el(doc, 'div', { className: 'ledger-bento' }, privacyCard, ethicsCard, roadmapCard)
  );
}
