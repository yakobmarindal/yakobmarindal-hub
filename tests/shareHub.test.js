import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSharePayload,
  copyTextWithFallback,
  createShareAdapter
} from '../src/logic/shareHub.js';
import { createMockDocument } from './helpers/mockDom.js';

test('buildSharePayload returns frozen bilingual public invitations without citation or internal state', () => {
  const idPayload = buildSharePayload('id');
  const enPayload = buildSharePayload('en');

  assert.equal(Object.isFrozen(idPayload), true);
  assert.equal(Object.isFrozen(enPayload), true);
  assert.equal(idPayload.url, 'https://yakobmarindal.netlify.app');
  assert.equal(enPayload.url, 'https://yakobmarindal.netlify.app');
  assert.ok(idPayload.text.includes('Yakob Yenbiser Marindal'));
  assert.ok(enPayload.text.includes('Yakob Yenbiser Marindal'));
  assert.equal(idPayload.fullText.includes('@software'), false);
});

test('copyTextWithFallback uses Clipboard API when available', async () => {
  let written = null;
  const mockNav = {
    clipboard: {
      writeText: async (text) => {
        written = text;
      }
    }
  };
  const doc = createMockDocument();

  const result = await copyTextWithFallback('Hello Hub', { navigatorObj: mockNav, documentObj: doc });
  assert.equal(result.ok, true);
  assert.equal(result.method, 'clipboard-api');
  assert.equal(written, 'Hello Hub');
  assert.equal(doc.execCommandCalls.length, 0);
});

test('copyTextWithFallback falls back to temporary readonly textarea, cleans up, and restores focus', async () => {
  const doc = createMockDocument({ execCommandResult: true });
  const triggerBtn = doc.createElement('button');
  doc.body.append(triggerBtn);
  triggerBtn.focus();

  const mockNav = {
    clipboard: {
      writeText: async () => {
        throw new Error('Clipboard permission denied');
      }
    }
  };

  const result = await copyTextWithFallback('Fallback Text', {
    navigatorObj: mockNav,
    documentObj: doc
  });

  assert.equal(result.ok, true);
  assert.equal(result.method, 'exec-command');
  assert.deepEqual(doc.execCommandCalls, ['copy']);
  assert.equal(doc.body.querySelectorAll('textarea').length, 0);
  assert.equal(doc.activeElement, triggerBtn);
});

test('copyTextWithFallback reports failure honestly when copy fails', async () => {
  const doc = createMockDocument({ execCommandResult: false });
  const result = await copyTextWithFallback('Should Fail', {
    navigatorObj: {},
    documentObj: doc
  });
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'exec-command-rejected');
});

test('createShareAdapter handles Web Share API success, AbortError cancellation, and unavailability', async () => {
  const doc = createMockDocument();
  let sharedArgs = null;

  const adapterOk = createShareAdapter({
    navigatorObj: {
      share: async (args) => {
        sharedArgs = args;
      }
    },
    documentObj: doc
  });
  assert.equal(adapterOk.canNativeShare(), true);
  const okRes = await adapterOk.shareInvitation('en');
  assert.equal(okRes.ok, true);
  assert.equal(okRes.status, 'shared');
  assert.equal(sharedArgs.url, 'https://yakobmarindal.netlify.app');

  const adapterAbort = createShareAdapter({
    navigatorObj: {
      share: async () => {
        const err = new Error('User aborted');
        err.name = 'AbortError';
        throw err;
      }
    },
    documentObj: doc
  });
  const abortRes = await adapterAbort.shareInvitation('id');
  assert.equal(abortRes.ok, false);
  assert.equal(abortRes.status, 'cancelled');

  const adapterUnavailable = createShareAdapter({ navigatorObj: {}, documentObj: doc });
  assert.equal(adapterUnavailable.canNativeShare(), false);
  const unavailableRes = await adapterUnavailable.shareInvitation('id');
  assert.equal(unavailableRes.ok, false);
  assert.equal(unavailableRes.status, 'unavailable');
});
