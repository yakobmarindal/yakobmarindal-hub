import {
  PORTFOLIO_PROJECTS,
  getAvailableDomains,
  getProjectById
} from './portfolioCatalog.js';

const VALID_LANGUAGES = new Set(['id', 'en']);
const VALID_THEMES = new Set(['dark', 'light']);
const VALID_CITATION_FORMATS = new Set(['apa7', 'bibtex']);

function buildValidDomainSet() {
  return new Set(['all', ...getAvailableDomains(PORTFOLIO_PROJECTS)]);
}

function isValidCitationSelection(value) {
  return value === 'all' || Boolean(getProjectById(value, PORTFOLIO_PROJECTS));
}

/**
 * Creates an isolated, strictly in-memory application controller.
 * Never persists state to localStorage, sessionStorage, IndexedDB, or cookies.
 */
export function createAppController(initialState = {}) {
  const validDomains = buildValidDomainSet();
  const defaultProjectId = PORTFOLIO_PROJECTS[0].id;

  const state = {
    language: VALID_LANGUAGES.has(initialState.language) ? initialState.language : 'id',
    theme: VALID_THEMES.has(initialState.theme) ? initialState.theme : 'dark',
    activeDomainFilter: validDomains.has(initialState.activeDomainFilter)
      ? initialState.activeDomainFilter
      : 'all',
    activeCitationProjectId: isValidCitationSelection(initialState.activeCitationProjectId)
      ? initialState.activeCitationProjectId
      : defaultProjectId,
    citationFormat: VALID_CITATION_FORMATS.has(initialState.citationFormat)
      ? initialState.citationFormat
      : 'apa7',
    sharePanelOpen: Boolean(initialState.sharePanelOpen),
    mobileNavOpen: Boolean(initialState.mobileNavOpen)
  };

  const listeners = new Set();

  function getState() {
    return Object.freeze({ ...state });
  }

  function notify(previousSnapshot) {
    const nextSnapshot = getState();
    for (const listener of [...listeners]) {
      listener(nextSnapshot, previousSnapshot);
    }
  }

  function updateField(key, nextValue) {
    if (Object.is(state[key], nextValue)) {
      return false;
    }
    const previousSnapshot = getState();
    state[key] = nextValue;
    notify(previousSnapshot);
    return true;
  }

  function subscribe(listener) {
    if (typeof listener !== 'function') {
      throw new TypeError('Subscriber listener must be a function.');
    }
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  function setLanguage(language) {
    if (!VALID_LANGUAGES.has(language)) {
      throw new RangeError(`Invalid language: "${String(language)}"`);
    }
    return updateField('language', language);
  }

  function setTheme(theme) {
    if (!VALID_THEMES.has(theme)) {
      throw new RangeError(`Invalid theme: "${String(theme)}"`);
    }
    return updateField('theme', theme);
  }

  function setActiveDomainFilter(domain) {
    if (!validDomains.has(domain)) {
      throw new RangeError(`Invalid domain filter: "${String(domain)}"`);
    }
    return updateField('activeDomainFilter', domain);
  }

  function setActiveCitationProject(projectId) {
    if (!isValidCitationSelection(projectId)) {
      throw new RangeError(`Invalid citation project ID: "${String(projectId)}"`);
    }
    return updateField('activeCitationProjectId', projectId);
  }

  function setCitationFormat(format) {
    if (!VALID_CITATION_FORMATS.has(format)) {
      throw new RangeError(`Invalid citation format: "${String(format)}"`);
    }
    return updateField('citationFormat', format);
  }

  function setSharePanelOpen(isOpen) {
    return updateField('sharePanelOpen', Boolean(isOpen));
  }

  function toggleSharePanel() {
    return updateField('sharePanelOpen', !state.sharePanelOpen);
  }

  function setMobileNavOpen(isOpen) {
    return updateField('mobileNavOpen', Boolean(isOpen));
  }

  function openCitationForProject(projectId) {
    if (!isValidCitationSelection(projectId)) {
      throw new RangeError(`Invalid citation project ID: "${String(projectId)}"`);
    }
    // Preserves current citationFormat while focusing the selected project
    return updateField('activeCitationProjectId', projectId);
  }

  return Object.freeze({
    getState,
    subscribe,
    setLanguage,
    setTheme,
    setActiveDomainFilter,
    setActiveCitationProject,
    setCitationFormat,
    setSharePanelOpen,
    toggleSharePanel,
    setMobileNavOpen,
    openCitationForProject
  });
}
