import { PORTFOLIO_PROJECTS, getProjectById } from './portfolioCatalog.js';

const MONTH_NAMES_BIBTEX = Object.freeze({
  '01': 'jan',
  '02': 'feb',
  '03': 'mar',
  '04': 'apr',
  '05': 'may',
  '06': 'jun',
  '07': 'jul',
  '08': 'aug',
  '09': 'sep',
  '10': 'oct',
  '11': 'nov',
  '12': 'dec'
});

const REQUIRED_ZENODO_FIELDS = Object.freeze([
  'creatorApa',
  'creatorFull',
  'publicationYear',
  'title',
  'version',
  'apaResourceDescriptor',
  'publisher',
  'doi',
  'doiUrl',
  'recordId'
]);

/**
 * Escapes BibTeX special characters without altering normal text or spaces.
 */
export function escapeBibtex(value) {
  const str = String(value ?? '');
  return str.replace(/[\\&%$#_{}~^]/g, (char) => {
    switch (char) {
      case '\\':
        return '\\textbackslash{}';
      case '~':
        return '\\textasciitilde{}';
      case '^':
        return '\\textasciicircum{}';
      default:
        return `\\${char}`;
    }
  });
}

/**
 * Validates that a project's static Zenodo metadata contains all required fields
 * for deterministic APA 7 and BibTeX generation.
 */
export function validateCitationMetadata(project) {
  if (!project || typeof project !== 'object' || !project.zenodo) {
    return Object.freeze({
      valid: false,
      missingFields: Object.freeze([...REQUIRED_ZENODO_FIELDS])
    });
  }

  const missing = [];
  for (const field of REQUIRED_ZENODO_FIELDS) {
    const val = project.zenodo[field];
    if (val === undefined || val === null || String(val).trim() === '') {
      missing.push(field);
    }
  }

  return Object.freeze({
    valid: missing.length === 0,
    missingFields: Object.freeze(missing)
  });
}

function resolveValidatedProject(projectId, projects) {
  const project = getProjectById(projectId, projects);
  if (!project) {
    const error = new Error(`Unknown citation project ID: "${String(projectId)}"`);
    error.code = 'UNKNOWN_PROJECT_ID';
    throw error;
  }

  const validation = validateCitationMetadata(project);
  if (!validation.valid) {
    const error = new Error(
      `Incomplete bibliographic metadata for project "${project.id}": missing ${validation.missingFields.join(', ')}`
    );
    error.code = 'INCOMPLETE_METADATA';
    error.missingFields = validation.missingFields;
    throw error;
  }

  return project;
}

function normalizeApaVersion(version) {
  return String(version).replace(/^v/i, '').trim();
}

function extractBibtexMonth(issuedDate) {
  if (typeof issuedDate !== 'string') {
    return null;
  }
  const match = /^\d{4}-(\d{2})-\d{2}$/.exec(issuedDate.trim());
  if (!match) {
    return null;
  }
  return MONTH_NAMES_BIBTEX[match[1]] ?? null;
}

/**
 * Builds a deterministic APA 7 software release citation from verified Zenodo metadata.
 */
export function buildApa7Citation(projectId, projects = PORTFOLIO_PROJECTS) {
  const project = resolveValidatedProject(projectId, projects);
  const z = project.zenodo;
  const normalizedVersion = normalizeApaVersion(z.version);

  return `${z.creatorApa} (${z.publicationYear}). ${z.title} (Version ${normalizedVersion}) [${z.apaResourceDescriptor}]. ${z.publisher}. ${z.doiUrl}`;
}

/**
 * Builds a deterministic, valid @software BibTeX entry from verified Zenodo metadata.
 */
export function buildBibtexCitation(projectId, projects = PORTFOLIO_PROJECTS) {
  const project = resolveValidatedProject(projectId, projects);
  const z = project.zenodo;
  const citeKey = `marindal_${z.publicationYear}_${z.recordId}`;
  const monthCode = extractBibtexMonth(z.issuedDate);

  const lines = [
    `@software{${citeKey},`,
    `  author    = {${escapeBibtex(z.creatorFull)}},`,
    `  title     = {{${escapeBibtex(z.title)}}},`
  ];

  if (monthCode) {
    lines.push(`  month     = ${monthCode},`);
  }

  lines.push(
    `  year      = {${z.publicationYear}},`,
    `  publisher = {${escapeBibtex(z.publisher)}},`,
    `  version   = {${escapeBibtex(z.version)}},`,
    `  doi       = {${z.doi}},`,
    `  url       = {${z.doiUrl}}`
  );

  if (z.license) {
    lines[lines.length - 1] += ',';
    lines.push(`  copyright = {${escapeBibtex(z.license)}}`);
  }

  lines.push('}');
  return lines.join('\n');
}

/**
 * Builds a deterministic bundle of citations for all projects in catalog order.
 */
export function buildAllCitationsBundle(format, projects = PORTFOLIO_PROJECTS) {
  if (format !== 'apa7' && format !== 'bibtex') {
    const error = new Error(`Unsupported citation format: "${String(format)}"`);
    error.code = 'UNSUPPORTED_FORMAT';
    throw error;
  }

  const builder = format === 'apa7' ? buildApa7Citation : buildBibtexCitation;
  return projects.map((project) => builder(project.id, projects)).join('\n\n');
}
