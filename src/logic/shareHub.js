import { HUB_IDENTITY, RESEARCHER_PROFILE, deepFreeze } from './portfolioCatalog.js';

/**
 * Builds a deterministic, immutable public invitation payload for the hub.
 * Never includes Citation Studio output, user drafts, or internal state.
 */
export function buildSharePayload(language = 'id') {
  const lang = language === 'en' ? 'en' : 'id';

  if (lang === 'en') {
    const title = `${HUB_IDENTITY.name} — ${HUB_IDENTITY.productName}`;
    const text =
      `${HUB_IDENTITY.name}: Open-Science Digital Psychology Lab & Portfolio Hub by ${RESEARCHER_PROFILE.fullName} ` +
      `(${RESEARCHER_PROFILE.affiliation}). Three zero-tracking psychology web apps, three Zenodo software DOIs, ORCID profile, and APA 7 / BibTeX citation studio.`;
    const url = HUB_IDENTITY.targetUrl;
    return deepFreeze({
      language: lang,
      title,
      text,
      url,
      fullText: `${title}\n${text}\n${url}`
    });
  }

  const title = `${HUB_IDENTITY.name} — ${HUB_IDENTITY.productName}`;
  const text =
    `${HUB_IDENTITY.name}: gerbang portofolio riset terbuka psikologi digital oleh ${RESEARCHER_PROFILE.fullName} ` +
    `(${RESEARCHER_PROFILE.affiliation}). Memuat tiga aplikasi psikologi tanpa pelacak, tiga DOI arsip Zenodo, profil ORCID, serta studio sitasi APA 7 & BibTeX.`;
  const url = HUB_IDENTITY.targetUrl;

  return deepFreeze({
    language: lang,
    title,
    text,
    url,
    fullText: `${title}\n${text}\n${url}`
  });
}

/**
 * Copies text strictly after explicit user action using Clipboard API or
 * a temporary readonly textarea fallback with focus restoration.
 */
export async function copyTextWithFallback(
  text,
  { navigatorObj = globalThis.navigator, documentObj = globalThis.document } = {}
) {
  if (typeof text !== 'string' || text.length === 0) {
    return { ok: false, reason: 'empty-text' };
  }

  if (navigatorObj?.clipboard && typeof navigatorObj.clipboard.writeText === 'function') {
    try {
      await navigatorObj.clipboard.writeText(text);
      return { ok: true, method: 'clipboard-api' };
    } catch (error) {
      // Fall through to textarea fallback when document is available
      if (!documentObj || typeof documentObj.createElement !== 'function') {
        return { ok: false, reason: 'clipboard-error', error };
      }
    }
  }

  if (
    !documentObj ||
    typeof documentObj.createElement !== 'function' ||
    !documentObj.body ||
    typeof documentObj.execCommand !== 'function'
  ) {
    return { ok: false, reason: 'unavailable' };
  }

  const previousActive = documentObj.activeElement ?? null;
  const textarea = documentObj.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.setAttribute('aria-hidden', 'true');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.top = '0';
  textarea.style.opacity = '0';

  documentObj.body.append(textarea);

  try {
    if (typeof textarea.focus === 'function') {
      textarea.focus();
    }
    if (typeof textarea.select === 'function') {
      textarea.select();
    }
    if (typeof textarea.setSelectionRange === 'function') {
      textarea.setSelectionRange(0, text.length);
    }

    const copied = Boolean(documentObj.execCommand('copy'));
    if (copied) {
      return { ok: true, method: 'exec-command' };
    }
    return { ok: false, reason: 'exec-command-rejected' };
  } catch (error) {
    return { ok: false, reason: 'fallback-error', error };
  } finally {
    if (typeof textarea.remove === 'function') {
      textarea.remove();
    } else if (textarea.parentNode && typeof textarea.parentNode.removeChild === 'function') {
      textarea.parentNode.removeChild(textarea);
    }

    if (previousActive && typeof previousActive.focus === 'function') {
      previousActive.focus();
    }
  }
}

/**
 * Creates a user-triggered share adapter supporting Clipboard and Web Share API.
 */
export function createShareAdapter({
  navigatorObj = globalThis.navigator,
  documentObj = globalThis.document
} = {}) {
  function canNativeShare() {
    return Boolean(navigatorObj && typeof navigatorObj.share === 'function');
  }

  async function copyInvitation(language = 'id') {
    const payload = buildSharePayload(language);
    return copyTextWithFallback(payload.fullText, { navigatorObj, documentObj });
  }

  async function shareInvitation(language = 'id') {
    if (!canNativeShare()) {
      return { ok: false, status: 'unavailable' };
    }

    const payload = buildSharePayload(language);
    try {
      await navigatorObj.share({
        title: payload.title,
        text: payload.text,
        url: payload.url
      });
      return { ok: true, status: 'shared' };
    } catch (error) {
      if (error && error.name === 'AbortError') {
        return { ok: false, status: 'cancelled' };
      }
      return { ok: false, status: 'failed', error };
    }
  }

  return Object.freeze({
    buildPayload: buildSharePayload,
    canNativeShare,
    copyInvitation,
    shareInvitation
  });
}
