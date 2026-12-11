#!/usr/bin/env node

/**
 * Automated Content Guardrails & Integrity Validator (mdBook Markdown)
 * Checks Markdown line limits (<2000), placeholder tokens, personal paths,
 * HTTPS URLs, synthetic arXiv links, AI disclaimers, publish timestamp,
 * and vendor-neutral commit messages.
 */

const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = __dirname;
const SRC_DIR = path.join(ROOT_DIR, 'src');
const RESEARCH_DOMAINS = [
  'adoption',
  'frameworks',
  'systems-innovation',
  'human-ai',
  'agentic-organizing',
  'ai-governance',
  'research-tools'
];
const ALL_DOMAINS = [...RESEARCH_DOMAINS, 'learning'];
const MAX_MD_LINES = 2000;

console.log('🔍 Running Strategic Technology Management & Adaptation Guardrails (mdBook)...\n');

let hasErrors = false;

function error(msg) {
  console.error(`❌ [GUARDRAIL ERROR] ${msg}`);
  hasErrors = true;
}

function success(msg) {
  console.log(`✅ ${msg}`);
}

const PROHIBITED_PATH_PATTERNS = [
  /\/home\/[a-zA-Z0-9_.-]+/i,
  /\/Users\/[a-zA-Z0-9_.-]+/i,
  /[a-zA-Z]:\\[Uu]sers\\[a-zA-Z0-9_.-]+/i,
  /file:\/\/\/(home|Users|[a-zA-Z]:)/i
];

function checkProhibitedPaths(text, context) {
  for (const pattern of PROHIBITED_PATH_PATTERNS) {
    const match = text.match(pattern);
    if (match) {
      error(
        `Personal system absolute path detected in ${context}: "${match[0]}". Use repository references (mgmt-tech-research) or relative paths.`
      );
    }
  }
}

// Prohibited Corporate, Consultancy & Academic Brands in Commit Messages
const PROHIBITED_COMMIT_ENTITIES = [
  // Tech Corporates
  'Google', 'Microsoft', 'Meta', 'Apple', 'OpenAI', 'DeepMind', 'NVIDIA', 'Amazon', 'AWS', 'Salesforce', 'IBM',
  // Management Consultancies & Advisory
  'McKinsey', 'BCG', 'Bain', 'Gartner', 'Forrester', 'Accenture', 'Deloitte', 'PwC', 'EY', 'KPMG',
  // Universities & Business Schools
  'Harvard', 'Stanford', 'MIT', 'Oxford', 'Cambridge', 'Wharton', 'INSEAD', 'Berkeley', 'Columbia', 'Princeton'
];

function validateCommitMessage(msg) {
  if (!msg) return;
  checkProhibitedPaths(msg, 'commit message');
  const violated = PROHIBITED_COMMIT_ENTITIES.filter(entity =>
    new RegExp(`\\b${entity}\\b`, 'i').test(msg)
  );
  if (violated.length > 0) {
    error(
      `Commit message contains highlighted corporate/academic entities: [${violated.join(', ')}]. Keep commit messages strictly vendor-neutral.`
    );
  } else {
    success(`Commit message verified vendor-neutral: "${msg}"`);
  }
}

const checkCommitArgIdx = process.argv.indexOf('--check-commit');
if (checkCommitArgIdx !== -1 && process.argv[checkCommitArgIdx + 1]) {
  validateCommitMessage(process.argv[checkCommitArgIdx + 1]);
}

const PROHIBITED_TOKENS = [
  /\bTODO\b/i,
  /\bFIXME\b/i,
  /\bLOREM IPSUM\b/i,
  /\bUNDEFINED\b/i,
  /\[INSERT/i
];

function checkProhibitedTokens(text, context) {
  for (const pattern of PROHIBITED_TOKENS) {
    if (pattern.test(text)) {
      error(`Prohibited placeholder token matching ${pattern} found in ${context}`);
    }
  }
  checkProhibitedPaths(text, context);
}

function checkUrls(text, context) {
  const httpMatches = text.match(/http:\/\/[^\s)"'>]+/gi) || [];
  for (const url of httpMatches) {
    if (!/^http:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(url)) {
      error(`Non-HTTPS external URL found in ${context}: "${url}"`);
    }
  }

  const arxivSynthetic = text.match(
    /https?:\/\/arxiv\.org\/abs\/[^\s)"'>]*(1234|0123|2345|3456|4567|5678|6789|7890|8901|9876|1122)[^\s)"'>]*/gi
  );
  if (arxivSynthetic) {
    for (const url of arxivSynthetic) {
      error(`Suspicious synthetic/placeholder arXiv link in ${context}: "${url}"`);
    }
  }
}

// 1. Core Files
const requiredCoreFiles = [
  'book.toml',
  'run.sh',
  'src/SUMMARY.md',
  'src/01_index.md',
  'LICENSE',
  'README.md',
  'GEMINI.md',
  'UPDATE.md',
  'scripts/get_remote_time.js',
  '.agents/skills/updatesite/SKILL.md'
];

for (const file of requiredCoreFiles) {
  const filePath = path.join(ROOT_DIR, file);
  if (!fs.existsSync(filePath)) {
    error(`Required file missing: ${file}`);
  } else {
    const stat = fs.statSync(filePath);
    if (stat.size === 0) {
      error(`Required file is empty: ${file}`);
    } else {
      const content = fs.readFileSync(filePath, 'utf-8');
      if (!file.endsWith('.js') && !file.endsWith('.toml') && !file.endsWith('.sh')) {
        checkProhibitedTokens(content, file);
      } else {
        checkProhibitedPaths(content, file);
      }
    }
  }
}
success('Core mdBook & repository files verified.');

// 2. Publish UTC timestamp in src/01_index.md
const indexMdPath = path.join(SRC_DIR, '01_index.md');
if (fs.existsSync(indexMdPath)) {
  const indexContent = fs.readFileSync(indexMdPath, 'utf-8');
  if (!/Published:\s*\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z/.test(indexContent)) {
    error('src/01_index.md missing valid "Published: YYYY-MM-DDTHH:MM:SSZ" UTC timestamp.');
  } else {
    success('Publish UTC timestamp verified in src/01_index.md.');
  }
}

// 3. Domain folders & AI disclaimers
for (const domain of ALL_DOMAINS) {
  const domainDir = path.join(SRC_DIR, domain);
  const domainIndex = path.join(domainDir, '01_index.md');
  if (!fs.existsSync(domainIndex)) {
    error(`Missing domain overview: src/${domain}/01_index.md`);
    continue;
  }
  const indexContent = fs.readFileSync(domainIndex, 'utf-8');
  if (RESEARCH_DOMAINS.includes(domain) && !indexContent.includes('AI-Generated')) {
    error(`src/${domain}/01_index.md missing required AI-Generated disclaimer.`);
  }
  const mdFiles = fs.readdirSync(domainDir).filter(f => f.endsWith('.md'));
  if (mdFiles.length < 2) {
    error(`src/${domain}/ must contain 01_index.md plus at least one content page.`);
  }
}
success(`All ${ALL_DOMAINS.length} domain folders & disclaimers verified.`);

// 4. Walk all Markdown files under src/
function walkMdFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMdFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(full);
    }
  }
  return results;
}

const allMdFiles = fs.existsSync(SRC_DIR) ? walkMdFiles(SRC_DIR) : [];
for (const filePath of allMdFiles) {
  const rel = path.relative(ROOT_DIR, filePath);
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').length - 1;
  if (lines >= MAX_MD_LINES) {
    error(`${rel} has ${lines} lines (must be < ${MAX_MD_LINES} lines).`);
  }
  checkProhibitedTokens(content, rel);
  checkUrls(content, rel);
}

console.log(`\n📊 Total verified Markdown pages under src/: ${allMdFiles.length}`);

if (allMdFiles.length === 0) {
  error('Expected at least 1 Markdown file under src/');
}

if (hasErrors) {
  console.error('❌ Guardrail verification FAILED. Please correct errors before committing.\n');
  process.exit(1);
} else {
  console.log('✅ ALL MARKDOWN & HYGIENE GUARDRAILS PASSED SUCCESSFULLY.\n');
  process.exit(0);
}
