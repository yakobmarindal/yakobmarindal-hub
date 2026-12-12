import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppController } from '../src/logic/appController.js';

test('controller initializes with frozen default state and preserves unrelated fields on updates', () => {
  const controller = createAppController();
  const initial = controller.getState();

  assert.equal(Object.isFrozen(initial), true);
  assert.equal(initial.language, 'id');
  assert.equal(initial.theme, 'dark');
  assert.equal(initial.activeDomainFilter, 'all');
  assert.equal(initial.activeCitationProjectId, 'platform-psikoedukasi');
  assert.equal(initial.citationFormat, 'apa7');
  assert.equal(initial.sharePanelOpen, false);

  controller.setCitationFormat('bibtex');
  controller.setLanguage('en');
  controller.setTheme('light');
  controller.setActiveDomainFilter('self-regulation');
  controller.openCitationForProject('simulator-desain-riset');

  const updated = controller.getState();
  assert.equal(updated.language, 'en');
  assert.equal(updated.theme, 'light');
  assert.equal(updated.activeDomainFilter, 'self-regulation');
  assert.equal(updated.activeCitationProjectId, 'simulator-desain-riset');
  // Format must be preserved when selecting a project to cite
  assert.equal(updated.citationFormat, 'bibtex');
});

test('controller suppresses duplicate notifications and supports clean unsubscription', () => {
  const controller = createAppController();
  let calls = 0;

  const unsubscribe = controller.subscribe(() => {
    calls += 1;
  });

  assert.equal(controller.setLanguage('id'), false);
  assert.equal(calls, 0);

  assert.equal(controller.setLanguage('en'), true);
  assert.equal(calls, 1);

  unsubscribe();
  assert.equal(controller.setTheme('light'), true);
  assert.equal(calls, 1);
});

test('controller instances are isolated and validate state inputs', () => {
  const a = createAppController({ language: 'id', theme: 'dark' });
  const b = createAppController({ language: 'en', theme: 'light' });

  a.setTheme('light');
  assert.equal(b.getState().language, 'en');
  assert.equal(b.getState().theme, 'light');

  assert.throws(() => a.setLanguage('fr'), RangeError);
  assert.throws(() => a.setTheme('sepia'), RangeError);
  assert.throws(() => a.setActiveDomainFilter('clinical'), RangeError);
  assert.throws(() => a.setActiveCitationProject('invalid-id'), RangeError);
  assert.throws(() => a.setCitationFormat('mla'), RangeError);
});
