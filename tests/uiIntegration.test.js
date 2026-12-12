import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppController } from '../src/logic/appController.js';
import { mountApp } from '../src/app.js';
import { createMotionFx } from '../src/components/motionFx.js';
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

  // Verify secondary strip renders 3 standalone cells with numeric value preceding label
  const stripItemsId = root.querySelector('.secondary-metrics-strip').querySelectorAll('.strip-item');
  assert.equal(stripItemsId.length, 3);
  assert.deepEqual(
    stripItemsId.map((item) => [
      item.childNodes[0].className,
      item.childNodes[0].textContent,
      item.childNodes[1].className,
      item.childNodes[1].textContent
    ]),
    [
      ['strip-value', '24', 'strip-label', 'Referensi APA 7 Tercatat'],
      ['strip-value', '18', 'strip-label', 'Referensi dengan DOI Aktif'],
      ['strip-value', '0', 'strip-label', 'Dependensi Runtime Produksi']
    ]
  );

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
  assert.equal(roadmapCards[1].getAttribute('data-roadmap-status'), 'completed');
  assert.equal(roadmapCards[2].getAttribute('data-roadmap-status'), 'planned');
  assert.equal(roadmapCards[3].getAttribute('data-roadmap-status'), 'planned');
  assert.ok(roadmapCards[1].textContent.includes('Selesai'));

  // Verify Print summary exists and Print button triggers window.print() only on click
  assert.ok(root.querySelector('.print-summary'));
  assert.equal(getPrintCount(), 0);
  root.querySelector('[data-action="print-summary"]').click();
  assert.equal(getPrintCount(), 1);

  // Verify footer print CTA is placed in left identity column (not bottom-right governance column)
  const footerIdentityCol = root.querySelector('.footer-col-identity');
  const footerGovernanceCol = root.querySelector('.footer-col-governance');
  const footerPrintBtn = footerIdentityCol.querySelector('[data-action="footer-print-summary"]');
  assert.ok(footerPrintBtn);
  assert.equal(footerGovernanceCol.querySelector('[data-action="footer-print-summary"]'), null);
  footerPrintBtn.click();
  assert.equal(getPrintCount(), 2);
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
  const stripItemsEn = root.querySelector('.secondary-metrics-strip').querySelectorAll('.strip-item');
  assert.deepEqual(
    stripItemsEn.map((item) => [item.childNodes[0].textContent, item.childNodes[1].textContent]),
    [
      ['24', 'APA 7 References Recorded'],
      ['18', 'References with Active DOIs'],
      ['0', 'Production Runtime Dependencies']
    ]
  );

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

test('public UI and Print Summary render accurate Zenodo archive labels without pre-deployment text in ID and EN', () => {
  const { root } = createHarness();
  const forbiddenPreDeploy = /Belum Deploy|Belum Dideploy|Not Deployed|Build Lokal|Local Build|belum dideploy|not yet deployed/i;

  const badgeId = root.querySelector('[data-archive-badge="true"]');
  assert.equal(badgeId.textContent, 'Tiga Aplikasi Riset · v1.0.0 Diarsipkan di Zenodo');
  assert.equal(forbiddenPreDeploy.test(root.textContent), false);

  const printSummaryId = root.querySelector('.print-summary');
  assert.ok(printSummaryId.textContent.includes('Tiga Aplikasi Riset · v1.0.0 Diarsipkan di Zenodo · Katalog 2026-12-12'));
  assert.ok(printSummaryId.textContent.includes('#1 Psychoeducation'));
  assert.equal(root.textContent.includes('0009-0004...'), false);

  // Verify SVG Nodes #4 and #5 split subtitles with <tspan> and retain full canonical ORCID in ID & EN
  const node4Id = root.querySelector('[data-node-id="archival-layer"]');
  const node5Id = root.querySelector('[data-node-id="zenodo-orcid"]');
  assert.equal(node4Id.querySelectorAll('tspan').length, 2);
  assert.equal(node5Id.querySelectorAll('tspan').length, 2);
  assert.ok(node5Id.textContent.includes('0009-0004-2394-2559'));
  assert.ok(printSummaryId.querySelector('[data-print-node="zenodo-orcid"]').textContent.includes('0009-0004-2394-2559'));

  root.querySelector('[data-action="set-lang-en"]').click();
  const badgeEn = root.querySelector('[data-archive-badge="true"]');
  assert.equal(badgeEn.textContent, 'Three Research Applications · v1.0.0 Archived on Zenodo');
  assert.equal(forbiddenPreDeploy.test(root.textContent), false);

  const roadmapEn = root.querySelectorAll('.roadmap-card');
  assert.ok(roadmapEn[1].textContent.includes('Completed'));
  assert.ok(roadmapEn[2].textContent.includes('Planned'));
  assert.ok(roadmapEn[3].textContent.includes('Planned'));

  const node5En = root.querySelector('[data-node-id="zenodo-orcid"]');
  assert.equal(node5En.querySelectorAll('tspan').length, 2);
  assert.ok(node5En.textContent.includes('3 Software DOIs'));
  assert.ok(node5En.textContent.includes('0009-0004-2394-2559'));

  const printSummaryEn = root.querySelector('.print-summary');
  assert.ok(printSummaryEn.textContent.includes('Three Research Applications · v1.0.0 Archived on Zenodo · Catalog 2026-12-12'));
  assert.ok(printSummaryEn.textContent.includes('119 tests · 6 refs'));
  assert.ok(printSummaryEn.querySelector('[data-print-node="zenodo-orcid"]').textContent.includes('0009-0004-2394-2559'));
  assert.equal(printSummaryEn.textContent.includes('0009-0004...'), false);
});

test('motionFx stays inactive under prefers-reduced-motion and cleans up transforms/frames on destroy', () => {
  const doc = createMockDocument();
  const shell = doc.createElement('div');
  const card = doc.createElement('article');
  card.setAttribute('data-bento-tilt', 'true');
  shell.append(card);

  const winReduced = {
    matchMedia: (q) => ({
      matches: q.includes('pointer: fine') || q.includes('prefers-reduced-motion: reduce'),
      addEventListener: () => {},
      removeEventListener: () => {}
    }),
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {}
  };

  const reducedFx = createMotionFx({ root: shell, windowObj: winReduced });
  assert.equal(reducedFx.active, false);
  shell.dispatchEvent({ type: 'pointermove', clientX: 80, clientY: 50, target: card });
  assert.equal(shell.style.props.has('--spot-x'), false);
  assert.equal(card.style.transform ?? '', '');
  reducedFx.destroy();

  let cancelledId = null;
  const winActive = {
    matchMedia: (q) => ({
      matches: q.includes('pointer: fine'),
      addEventListener: () => {},
      removeEventListener: () => {}
    }),
    requestAnimationFrame: () => 42,
    cancelAnimationFrame: (id) => {
      cancelledId = id;
    }
  };

  const activeFx = createMotionFx({ root: shell, windowObj: winActive });
  assert.equal(activeFx.active, true);
  shell.dispatchEvent({ type: 'pointermove', clientX: 100, clientY: 60, target: card });
  assert.ok((card.style.transform ?? '').includes('rotateX'));
  activeFx.destroy();
  assert.equal(activeFx.active, false);
  assert.equal(cancelledId, 42);
  assert.equal(card.style.transform, '');
  assert.equal(shell.style.props.has('--spot-x'), false);
});
