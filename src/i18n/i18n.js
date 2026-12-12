import { ID_DICTIONARY } from './id.js';
import { EN_DICTIONARY } from './en.js';

export const DEFAULT_LANGUAGE = 'id';
export const SUPPORTED_LANGUAGES = Object.freeze(['id', 'en']);

export const DICTIONARIES = Object.freeze({
  id: ID_DICTIONARY,
  en: EN_DICTIONARY
});

export function getDictionary(language = DEFAULT_LANGUAGE) {
  return DICTIONARIES[language] ?? DICTIONARIES[DEFAULT_LANGUAGE];
}

function resolvePath(obj, path) {
  const segments = String(path).split('.');
  let current = obj;
  for (const segment of segments) {
    if (current === null || current === undefined || typeof current !== 'object') {
      return undefined;
    }
    current = current[segment];
  }
  return current;
}

/**
 * Retrieves a localized string or structured entry by dot-separated key.
 * Supports `{placeholder}` interpolation for string entries.
 */
export function t(language, key, params = {}) {
  const dict = getDictionary(language);
  let value = resolvePath(dict, key);
  if (value === undefined && language !== DEFAULT_LANGUAGE) {
    value = resolvePath(DICTIONARIES[DEFAULT_LANGUAGE], key);
  }
  if (typeof value !== 'string') {
    return value !== undefined ? value : key;
  }

  return value.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, paramKey) => {
    return Object.prototype.hasOwnProperty.call(params, paramKey)
      ? String(params[paramKey])
      : match;
  });
}

/**
 * Flattens nested dictionary keys for strict parity and completeness checks.
 */
export function flattenKeys(obj, prefix = '') {
  const result = {};
  if (obj === null || typeof obj !== 'object') {
    return result;
  }

  if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      const nextPrefix = `${prefix}[${index}]`;
      if (item !== null && typeof item === 'object') {
        Object.assign(result, flattenKeys(item, nextPrefix));
      } else {
        result[nextPrefix] = item;
      }
    });
    return result;
  }

  for (const key of Object.keys(obj)) {
    const nextPrefix = prefix ? `${prefix}.${key}` : key;
    const value = obj[key];
    if (value !== null && typeof value === 'object') {
      Object.assign(result, flattenKeys(value, nextPrefix));
    } else {
      result[nextPrefix] = value;
    }
  }
  return result;
}
