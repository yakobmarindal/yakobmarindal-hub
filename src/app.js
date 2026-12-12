import { createAppController } from './logic/appController.js';
import { t } from './i18n/i18n.js';
import { el } from './components/domHelpers.js';
import { renderStudioHeader } from './components/StudioHeader.js';
import { renderHeroSection } from './components/HeroSection.js';
import { renderEcosystemDiagram } from './components/EcosystemDiagram.js';
import { renderProjectShowcase } from './components/ProjectShowcase.js';
import { renderCitationStudio } from './components/CitationStudio.js';
import { renderOpenScienceLedger } from './components/OpenScienceLedger.js';
import { renderSharePanel } from './components/SharePanel.js';
import { renderPrintSummary } from './components/PrintSummary.js';
import { renderStudioFooter } from './components/StudioFooter.js';
import { createMotionFx } from './components/motionFx.js';

export function mountApp({
  root,
  documentObj = globalThis.document,
  windowObj = globalThis.window,
  navigatorObj = globalThis.navigator,
  controller = createAppController(),
  enableMotion = true
} = {}) {
  if (!root) {
    throw new Error('Application mount root element is required.');
  }

  let motionInstance = null;
  let lastTriggerBeforeShare = null;

  function triggerPrint() {
    if (windowObj && typeof windowObj.print === 'function') {
      windowObj.print();
    }
  }

  function focusCitationStudio() {
    const target = root.querySelector('#citation-project-select') ?? root.querySelector('#citation-studio');
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    }
    if (target && typeof target.focus === 'function') {
      target.focus();
    }
  }

  function captureFocusDescriptor() {
    const active = documentObj.activeElement;
    if (!active || active === documentObj.body) {
      return null;
    }
    if (active.id) {
      return { byId: active.id };
    }
    const action = active.getAttribute?.('data-action');
    if (action) {
      const projectId = active.getAttribute('data-project-id');
      return { action, projectId };
    }
    const domainFilter = active.getAttribute?.('data-domain-filter');
    if (domainFilter) {
      return { domainFilter };
    }
    const format = active.getAttribute?.('data-format');
    if (format) {
      return { format };
    }
    return null;
  }

  function restoreFocus(descriptor) {
    if (!descriptor) {
      return;
    }
    let candidate = null;
    if (descriptor.byId) {
      candidate = root.querySelector(`#${descriptor.byId}`);
    } else if (descriptor.action) {
      const selector = descriptor.projectId
        ? `[data-action="${descriptor.action}"][data-project-id="${descriptor.projectId}"]`
        : `[data-action="${descriptor.action}"]`;
      candidate = root.querySelector(selector);
    } else if (descriptor.domainFilter) {
      candidate = root.querySelector(`[data-domain-filter="${descriptor.domainFilter}"]`);
    } else if (descriptor.format) {
      candidate = root.querySelector(`[data-format="${descriptor.format}"]`);
    }
    if (candidate && typeof candidate.focus === 'function') {
      candidate.focus();
    }
  }

  function syncDocumentAttributes(state) {
    if (documentObj?.documentElement) {
      documentObj.documentElement.setAttribute('lang', state.language);
      documentObj.documentElement.setAttribute('data-theme', state.theme);
    }
    if (documentObj && typeof documentObj.title === 'string') {
      documentObj.title = t(state.language, 'meta.pageTitle');
    }
  }

  function render(previousState = null) {
    const state = controller.getState();
    const focusDescriptor = captureFocusDescriptor();
    const openingShare = state.sharePanelOpen && !previousState?.sharePanelOpen;
    const closingShare = !state.sharePanelOpen && previousState?.sharePanelOpen;

    if (openingShare) {
      lastTriggerBeforeShare = documentObj.activeElement ?? null;
    }

    if (motionInstance) {
      motionInstance.destroy();
      motionInstance = null;
    }

    syncDocumentAttributes(state);

    const skipLink = el(docOrFallback(), 'a', {
      className: 'skip-link screen-ui',
      text: t(state.language, 'a11y.skipToContent'),
      attrs: { href: '#main-content' }
    });

    const header = renderStudioHeader({
      doc: documentObj,
      state,
      controller,
      onPrint: triggerPrint
    });

    const main = el(
      documentObj,
      'main',
      { id: 'main-content', className: 'container studio-main screen-ui' },
      renderHeroSection({ doc: documentObj, state }),
      renderEcosystemDiagram({
        doc: documentObj,
        state,
        controller,
        onSelectProject: focusCitationStudio
      }),
      renderProjectShowcase({
        doc: documentObj,
        state,
        controller,
        onOpenCitation: focusCitationStudio
      }),
      renderCitationStudio({
        doc: documentObj,
        state,
        controller,
        navigatorObj
      }),
      renderOpenScienceLedger({ doc: documentObj, state })
    );

    const footer = renderStudioFooter({
      doc: documentObj,
      state,
      onPrint: triggerPrint
    });

    const shell = el(
      documentObj,
      'div',
      { className: 'studio-shell screen-ui' },
      skipLink,
      header,
      main,
      footer
    );

    const sharePanel = renderSharePanel({
      doc: documentObj,
      state,
      controller,
      navigatorObj,
      onClose: () => {
        if (lastTriggerBeforeShare && typeof lastTriggerBeforeShare.focus === 'function') {
          lastTriggerBeforeShare.focus();
        }
      }
    });

    const printSummary = renderPrintSummary({ doc: documentObj, state });

    const children = [shell, sharePanel, printSummary].filter(Boolean);
    root.replaceChildren(...children);

    if (enableMotion) {
      motionInstance = createMotionFx({ root: shell, windowObj });
    }

    if (openingShare) {
      const closeOrCopy = root.querySelector('[data-action="share-copy"]');
      if (closeOrCopy && typeof closeOrCopy.focus === 'function') {
        closeOrCopy.focus();
      }
    } else if (closingShare && lastTriggerBeforeShare && typeof lastTriggerBeforeShare.focus === 'function') {
      lastTriggerBeforeShare.focus();
      lastTriggerBeforeShare = null;
    } else if (previousState) {
      restoreFocus(focusDescriptor);
    }
  }

  function docOrFallback() {
    return documentObj;
  }

  render(null);
  const unsubscribe = controller.subscribe((_nextState, previousState) => {
    render(previousState);
  });

  function destroy() {
    unsubscribe();
    if (motionInstance) {
      motionInstance.destroy();
      motionInstance = null;
    }
    root.replaceChildren();
  }

  return Object.freeze({
    controller,
    destroy
  });
}
