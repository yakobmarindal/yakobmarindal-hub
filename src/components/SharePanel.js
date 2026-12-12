import { createShareAdapter } from '../logic/shareHub.js';
import { t } from '../i18n/i18n.js';
import { createIcon, el } from './domHelpers.js';

export function renderSharePanel({ doc, state, controller, navigatorObj, onClose }) {
  if (!state.sharePanelOpen) {
    return null;
  }

  const lang = state.language;
  const adapter = createShareAdapter({ navigatorObj, documentObj: doc });
  const payload = adapter.buildPayload(lang);

  const previewTextarea = el(doc, 'textarea', {
    id: 'share-preview-textarea',
    className: 'citation-textarea',
    text: payload.fullText,
    attrs: {
      readonly: 'readonly',
      rows: '5',
      'aria-label': t(lang, 'share.previewLabel')
    }
  });
  previewTextarea.value = payload.fullText;

  const statusLine = el(doc, 'p', {
    id: 'share-status-live',
    className: 'live-status',
    text: t(lang, 'clipboard.idle'),
    attrs: { role: 'status', 'aria-live': 'polite' }
  });

  const copyBtn = el(
    doc,
    'button',
    {
      className: 'btn btn-primary',
      attrs: { type: 'button', 'data-action': 'share-copy' },
      on: {
        click: async () => {
          const result = await adapter.copyInvitation(lang);
          if (result.ok) {
            statusLine.textContent =
              result.method === 'clipboard-api'
                ? t(lang, 'clipboard.copiedApi')
                : t(lang, 'clipboard.copiedFallback');
          } else {
            statusLine.textContent = t(lang, 'clipboard.failed');
          }
        }
      }
    },
    createIcon(doc, 'copy'),
    el(doc, 'span', { text: t(lang, 'share.copyButton') })
  );

  const nativeShareBtn = el(
    doc,
    'button',
    {
      className: 'btn',
      attrs: { type: 'button', 'data-action': 'share-native' },
      on: {
        click: async () => {
          const result = await adapter.shareInvitation(lang);
          if (result.ok) {
            statusLine.textContent = t(lang, 'share.sharedSuccess');
          } else if (result.status === 'cancelled') {
            statusLine.textContent = t(lang, 'share.shareCancelled');
          } else if (result.status === 'unavailable') {
            statusLine.textContent = t(lang, 'share.shareUnavailable');
          } else {
            statusLine.textContent = t(lang, 'share.shareFailed');
          }
        }
      }
    },
    createIcon(doc, 'share'),
    el(doc, 'span', { text: t(lang, 'share.nativeShareButton') })
  );

  const closeBtn = el(
    doc,
    'button',
    {
      className: 'btn btn-compact',
      attrs: {
        type: 'button',
        'data-action': 'close-share',
        'aria-label': t(lang, 'share.closeButton')
      },
      on: {
        click: () => {
          controller.setSharePanelOpen(false);
          onClose?.();
        }
      }
    },
    createIcon(doc, 'close'),
    el(doc, 'span', { text: t(lang, 'share.closeButton') })
  );

  const backdrop = el(
    doc,
    'div',
    {
      className: 'share-backdrop',
      attrs: {
        role: 'presentation',
        'data-share-backdrop': 'true'
      },
      on: {
        click: (event) => {
          if (event.target === backdrop) {
            controller.setSharePanelOpen(false);
            onClose?.();
          }
        },
        keydown: (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            controller.setSharePanelOpen(false);
            onClose?.();
          }
        }
      }
    },
    el(
      doc,
      'div',
      {
        className: 'share-dialog',
        attrs: {
          role: 'dialog',
          'aria-modal': 'true',
          'aria-labelledby': 'share-dialog-title'
        }
      },
      el(
        doc,
        'div',
        { className: 'share-dialog-head' },
        el(doc, 'h2', { id: 'share-dialog-title', text: t(lang, 'share.dialogTitle') }),
        closeBtn
      ),
      el(doc, 'p', { className: 'section-subtitle', text: t(lang, 'share.dialogDescription') }),
      el(
        doc,
        'div',
        {},
        el(doc, 'label', {
          className: 'field-label',
          text: t(lang, 'share.previewLabel'),
          attrs: { for: 'share-preview-textarea' }
        }),
        previewTextarea
      ),
      el(doc, 'div', { className: 'share-actions' }, copyBtn, nativeShareBtn),
      statusLine
    )
  );

  return backdrop;
}
