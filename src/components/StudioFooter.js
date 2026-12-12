import { HUB_IDENTITY, RESEARCHER_PROFILE } from '../logic/portfolioCatalog.js';
import { t } from '../i18n/i18n.js';
import { createExternalLink, createIcon, el } from './domHelpers.js';

export function renderStudioFooter({ doc, state, onPrint }) {
  const lang = state.language;
  const externalHint = t(lang, 'a11y.externalLinkNewTab');

  return el(
    doc,
    'footer',
    { className: 'studio-footer screen-ui' },
    el(
      doc,
      'div',
      { className: 'container footer-grid' },
      el(
        doc,
        'div',
        { className: 'footer-col-identity' },
        el(doc, 'strong', { text: `${HUB_IDENTITY.name} — ${RESEARCHER_PROFILE.fullName}` }),
        el(doc, 'p', { className: 'footer-text', text: RESEARCHER_PROFILE.affiliation }),
        el(doc, 'p', {
          className: 'footer-text',
          text: `${t(lang, 'footer.licensePrefix')}: ${HUB_IDENTITY.license} · ${HUB_IDENTITY.copyright}`
        }),
        el(
          doc,
          'div',
          { className: 'footer-actions' },
          el(
            doc,
            'button',
            {
              className: 'btn btn-compact',
              attrs: { type: 'button', 'data-action': 'footer-print-summary' },
              on: { click: () => onPrint?.() }
            },
            createIcon(doc, 'printer'),
            el(doc, 'span', { text: t(lang, 'footer.printCta') })
          )
        )
      ),
      el(
        doc,
        'div',
        { className: 'footer-col-links' },
        el(
          doc,
          'div',
          { className: 'footer-links-list' },
          createExternalLink(doc, {
            href: RESEARCHER_PROFILE.orcidUrl,
            text: `ORCID (${RESEARCHER_PROFILE.orcidId})`,
            srHint: externalHint
          }),
          createExternalLink(doc, {
            href: RESEARCHER_PROFILE.githubUrl,
            text: 'GitHub',
            srHint: externalHint
          }),
          el(doc, 'a', {
            text: RESEARCHER_PROFILE.email,
            attrs: { href: RESEARCHER_PROFILE.mailtoUrl }
          })
        ),
        el(doc, 'p', {
          className: 'footer-text',
          text: `${t(lang, 'footer.hubUrlLabel')}: ${HUB_IDENTITY.targetUrl}`
        }),
        el(doc, 'p', {
          className: 'footer-text',
          text: `${t(lang, 'footer.hubRepoLabel')}: ${HUB_IDENTITY.targetRepositoryUrl}`
        })
      ),
      el(
        doc,
        'div',
        { className: 'footer-col-governance' },
        el(doc, 'p', { className: 'footer-text', text: t(lang, 'footer.zeroTrackingNote') }),
        el(doc, 'p', { className: 'footer-text', text: t(lang, 'ethics.footerStatement') }),
        el(doc, 'p', { className: 'footer-text', text: t(lang, 'footer.archiveNote') })
      )
    )
  );
}
