import { HUB_IDENTITY, RESEARCHER_PROFILE } from '../logic/portfolioCatalog.js';
import { t } from '../i18n/i18n.js';
import { createExternalLink, createIcon, el } from './domHelpers.js';

export function renderStudioHeader({ doc, state, controller, onPrint }) {
  const lang = state.language;
  const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
  const themeLabel =
    state.theme === 'dark' ? t(lang, 'header.themeToLight') : t(lang, 'header.themeToDark');

  const navItems = [
    { href: '#hero-section', label: t(lang, 'nav.overview') },
    { href: '#ecosystem-diagram', label: t(lang, 'nav.architecture') },
    { href: '#project-showcase', label: t(lang, 'nav.projects') },
    { href: '#citation-studio', label: t(lang, 'nav.citation') },
    { href: '#open-science-ledger', label: t(lang, 'nav.ledger') }
  ];

  const brand = el(
    doc,
    'a',
    {
      className: 'brand-lockup',
      attrs: { href: '#hero-section' }
    },
    el(doc, 'span', {
      className: 'monogram-badge',
      text: RESEARCHER_PROFILE.monogram,
      attrs: { 'aria-hidden': 'true' }
    }),
    el(
      doc,
      'span',
      { className: 'brand-meta' },
      el(doc, 'span', { className: 'brand-title', text: HUB_IDENTITY.name }),
      el(doc, 'span', { className: 'brand-subtitle', text: t(lang, 'header.studioLabel') })
    )
  );

  const nav = el(
    doc,
    'nav',
    {
      id: 'primary-navigation',
      className: 'header-nav',
      attrs: {
        'aria-label': t(lang, 'nav.ariaLabel'),
        'data-open': state.mobileNavOpen ? 'true' : 'false'
      }
    },
    navItems.map((item) =>
      el(doc, 'a', {
        className: 'nav-link',
        text: item.label,
        attrs: { href: item.href },
        on: {
          click: () => {
            if (state.mobileNavOpen) {
              controller.setMobileNavOpen(false);
            }
          }
        }
      })
    )
  );

  const langControl = el(
    doc,
    'div',
    {
      className: 'segmented-control',
      attrs: { role: 'group', 'aria-label': t(lang, 'header.languageLabel') }
    },
    el(doc, 'button', {
      className: 'segmented-btn',
      text: t(lang, 'header.languageId'),
      attrs: {
        type: 'button',
        'data-action': 'set-lang-id',
        'aria-pressed': lang === 'id' ? 'true' : 'false'
      },
      on: { click: () => controller.setLanguage('id') }
    }),
    el(doc, 'button', {
      className: 'segmented-btn',
      text: t(lang, 'header.languageEn'),
      attrs: {
        type: 'button',
        'data-action': 'set-lang-en',
        'aria-pressed': lang === 'en' ? 'true' : 'false'
      },
      on: { click: () => controller.setLanguage('en') }
    })
  );

  const themeBtn = el(
    doc,
    'button',
    {
      className: 'btn btn-compact',
      attrs: {
        type: 'button',
        'data-action': 'toggle-theme',
        'aria-pressed': state.theme === 'light' ? 'true' : 'false',
        'aria-label': themeLabel
      },
      on: { click: () => controller.setTheme(nextTheme) }
    },
    createIcon(doc, state.theme === 'dark' ? 'sun' : 'moon'),
    el(doc, 'span', { text: themeLabel })
  );

  const shareBtn = el(
    doc,
    'button',
    {
      className: 'btn btn-compact',
      attrs: {
        type: 'button',
        'data-action': 'open-share',
        'aria-haspopup': 'dialog',
        'aria-expanded': state.sharePanelOpen ? 'true' : 'false'
      },
      on: { click: () => controller.setSharePanelOpen(true) }
    },
    createIcon(doc, 'share'),
    el(doc, 'span', { text: t(lang, 'header.shareButton') })
  );

  const printBtn = el(
    doc,
    'button',
    {
      className: 'btn btn-compact',
      attrs: {
        type: 'button',
        'data-action': 'print-summary'
      },
      on: { click: () => onPrint?.() }
    },
    createIcon(doc, 'printer'),
    el(doc, 'span', { text: t(lang, 'header.printButton') })
  );

  const orcidLink = createExternalLink(doc, {
    href: RESEARCHER_PROFILE.orcidUrl,
    text: t(lang, 'header.orcidLink'),
    className: 'btn btn-compact',
    srHint: t(lang, 'a11y.externalLinkNewTab')
  });

  const menuToggleBtn = el(
    doc,
    'button',
    {
      className: 'btn btn-compact menu-toggle',
      attrs: {
        type: 'button',
        'data-action': 'toggle-menu',
        'aria-controls': 'primary-navigation',
        'aria-expanded': state.mobileNavOpen ? 'true' : 'false',
        'aria-label': state.mobileNavOpen ? t(lang, 'header.menuClose') : t(lang, 'header.menuOpen')
      },
      on: { click: () => controller.setMobileNavOpen(!state.mobileNavOpen) }
    },
    createIcon(doc, state.mobileNavOpen ? 'close' : 'menu')
  );

  const actions = el(
    doc,
    'div',
    { className: 'header-actions' },
    langControl,
    themeBtn,
    shareBtn,
    printBtn,
    orcidLink,
    menuToggleBtn
  );

  return el(
    doc,
    'header',
    { className: 'studio-header screen-ui' },
    el(doc, 'div', { className: 'container header-inner' }, brand, nav, actions)
  );
}
