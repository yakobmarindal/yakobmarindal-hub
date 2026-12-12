import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppController } from '../src/logic/appController.js';
import { mountApp } from '../src/app.js';
import { createMockDocument } from './helpers/mockDom.js';

function createHarness({ clipboard = true, share = true, execCommandResult = true } = {}) {
  const doc = createMockDocument({ execCommandResult });
  const root = doc.createElement('div');
  root.id = 'app';
  doc.body.append(root);

  let printCount = 0;
  let clipboardText = null;
  let shareCalls = 0;

  const win = {
    print: () => {
      printCount += 1;
    },
    matchMedia: () => ({
      matches: false,
      addEventListener: () => {},
      removeEventListener: () => {}
    })
  };

  const nav = {};
  if (clipboard) {
    nav.clipboard = {
      writeText: async (txt) => {
        clipboardText = txt;
      }
    };
  }
  if (share) {
    nav.share = async () => {
      shareCalls += 1;
    };
  }

  const controller = createAppController();
  const app = mountApp({
    root,
    documentObj: doc,
    windowObj: win,
    navigatorObj: nav,
    controller,
    enableMotion: false
  });

  return {
    doc,
    root,
    controller,
    app,
    getPrintCount: () => printCount,
    getClipboardText: () => clipboardText,
    getShareCalls: () => shareCalls
  };
}

test('full UI mounts header, hero metrics, diagram, 3 project cards, citation studio, ledger, footer, and print summary without innerHTML', () => {
  const { doc, root, getPrintCount } = createHarness();

  assert.equal(doc.documentElement.getAttribute('data-theme'), 'dark');
  assert.equal(doc.documentElement.getAttribute('lang'), 'id');

  // Verify 4 hero metric cards + secondary strip reflect computeEcosystemMetrics()
  assert.ok(root.querySelector('[data-metric-id="apps"]').textContent.startsWith('3 '));
  assert.ok(root.querySelector('[data-metric-id="dois"]').textContent.startsWith('3 '));
  assert.ok(root.querySelector('[data-metric-id="tests"]').textContent.startsWith('273 '));
  assert.ok(root.querySelector('[data-metric-id="trackers"]').textContent.startsWith('0 '));
  assert.equal(root.querySelector('[data-metric-id="apa7-refs"]').textContent, '24');
  assert.equal(root.querySelector('[data-metric-id="active-ref-dois"]').textContent, '18');
  assert.equal(root.querySelector('[data-metric-id="runtime-deps"]').textContent, '0');

  // Verify SVG diagram uses local SVG namespace and 5 painter layers
  const svg = root.querySelector('.ecosystem-svg');
  assert.equal(svg.namespaceURI, 'http://www.w3.org/2000/svg');
  assert.equal(svg.querySelectorAll('g').length >= 5, true);

  // Verify 3 project cards and external link safety attributes
  const cards = root.querySelectorAll('.project-card');
  assert.equal(cards.length, 3);
  const externalLinks = root.querySelectorAll('a[target="_blank"]');
  assert.ok(externalLinks.length >= 9);
  for (const link of externalLinks) {
    assert.equal(link.getAttribute('rel'), 'noopener noreferrer');
  }

  // Verify Open-Science Ledger & Roadmap statuses
  const roadmapCards = root.querySelectorAll('.roadmap-card');
  assert.equal(roadmapCards.length, 4);
  assert.equal(roadmapCards[0].getAttribute('data-roadmap-status'), 'completed');
  assert.equal(roadmapCards[1].getAttribute('data-roadmap-status'), 'in-progress');
  assert.equal(roadmapCards[2].getAttribute('data-roadmap-status'), 'planned');
  assert.equal(roadmapCards[3].getAttribute('data-roadmap-status'), 'planned');

  // Verify Print summary exists and Print button triggers window.print() only on click
  assert.ok(root.querySelector('.print-summary'));
  assert.equal(getPrintCount(), 0);
  root.querySelector('[data-action="print-summary"]').click();
  assert.equal(getPrintCount(), 1);
});

test('theme toggle, language switcher, domain filter, and project cite action coordinate cleanly', () => {
  const { doc, root, controller } = createHarness();

  // Switch theme to light
  root.querySelector('[data-action="toggle-theme"]').click();
  assert.equal(controller.getState().theme, 'light');
  assert.equal(doc.documentElement.getAttribute('data-theme'), 'light');

  // Switch language to English
  root.querySelector('[data-action="set-lang-en"]').click();
  assert.equal(controller.getState().language, 'en');
  assert.equal(doc.documentElement.getAttribute('lang'), 'en');
  assert.ok(root.querySelector('#citation-heading').textContent.includes('Citation Studio'));

  // Filter projects to self-regulation
  root.querySelector('[data-domain-filter="self-regulation"]').click();
  assert.equal(root.querySelectorAll('.project-card').length, 1);

  // Switch Citation Studio to BibTeX, then click "Cite" on Project #2 (format must stay BibTeX!)
  root.querySelector('[data-format="bibtex"]').click();
  assert.equal(controller.getState().citationFormat, 'bibtex');

  root.querySelector('[data-action="cite-project"][data-project-id="toolkit-regulasi-diri"]').click();
  assert.equal(controller.getState().activeCitationProjectId, 'toolkit-regulasi-diri');
  assert.equal(controller.getState().citationFormat, 'bibtex');

  const preview = root.querySelector('#citation-preview-textarea');
  assert.ok(preview.value.startsWith('@software{marindal_2026_25116467,'));
});

test('citation copy button and share panel operate interactively without automatic calls', async () => {
  const { root, getClipboardText, getShareCalls } = createHarness();

  assert.equal(getClipboardText(), null);
  assert.equal(getShareCalls(), 0);

  root.querySelector('#citation-copy-btn').click();
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.ok(getClipboardText().includes('10.5281/zenodo.25116448'));
  assert.ok(root.querySelector('#citation-copy-status').textContent.includes('Clipboard API'));

  // Open Share dialog
  root.querySelector('[data-action="open-share"]').click();
  assert.ok(root.querySelector('[role="dialog"]'));

  root.querySelector('[data-action="share-native"]').click();
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.equal(getShareCalls(), 1);

  root.querySelector('[data-action="close-share"]').click();
  assert.equal(root.querySelector('[role="dialog"]'), null);
});
