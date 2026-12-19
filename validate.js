#!/usr/bin/env node

/**
 * Automated Content Guardrails & Integrity Validator (Topic/Tile mdBook Layout)
 * Checks:
 * - Zero-padded NN_<slug> naming for topic folders and markdown files
 * - Mandatory 01_index.md in every topic folder with summary, 5-year macro trends, and general summary
 * - Tile structure on dynamic sub-topic pages (title, keyword pills, 2–5 sentence summary, HTTPS link)
 * - Placeholder tokens, personal absolute paths, non-HTTPS URLs, synthetic arXiv links
 * - Root Table of Contents (src/01_index.md) coverage for every file under src/topics/
 * - Published/Verified timestamp format & staleness warning (>30 days)
 * - Optional vendor-neutral commit message check (--check-commit "msg")
 * - Optional live link check (--check-links)
 */

const fs = require('node:fs');
const path = require('node:path');
const { runLinkCheck, formatMarkdownReport } = require('./scripts/check_links');

const ROOT_DIR = __dirname;
const SRC_DIR = path.join(ROOT_DIR, 'src');
const TOPICS_DIR = path.join(SRC_DIR, 'topics');
const MAX_MD_LINES = 2000;
const STALE_THRESHOLD_DAYS = 30;
const FOLDER_RE = /^\d{2}_[a-z0-9-]+$/;
const FILE_RE = /^\d{2}_[a-z0-9-]+\.md$/;

console.log('Running Research Library Guardrails...\n');

let hasErrors = false;
let totalTopics = 0;
let totalSubtopics = 0;
let totalTiles = 0;

function error(msg) {
  console.error(`[ERROR] ${msg}`);
  hasErrors = true;
}

function warn(msg) {
  console.warn(`[WARN]  ${msg}`);
}

function success(msg) {
  console.log(`[OK]    ${msg}`);
}

const PROHIBITED_PATH_PATTERNS = [
  /\/home\/[a-zA-Z0-9_.-]+/i,
  /\/Users\/[a-zA-Z0-9_.-]+/i,
  /[a-zA-Z]:\\[Uu]sers\\[a-zA-Z0-9_.-]+/i,
  /file:\/\/\/(home|Users|[a-zA-Z]:)/i
];

const PROHIBITED_COMMIT_ENTITIES = [
  'Google', 'Microsoft', 'Meta', 'Apple', 'OpenAI', 'DeepMind', 'NVIDIA', 'Amazon', 'AWS',
  'Princeton', 'MIT', 'Stanford', 'Harvard', 'Berkeley', 'Tsinghua', 'CMU', 'Columbia', 'Cornell'
];

const PROHIBITED_TOKENS = [
  /\bTODO\b/i,
  /\bFIXME\b/i,
  /\bLOREM IPSUM\b/i,
  /\bUNDEFINED\b/i,
  /\[INSERT/i
];

function checkTextHygiene(text, context) {
  for (const pat of PROHIBITED_TOKENS) {
    if (pat.test(text)) error(`Placeholder token matching ${pat} in ${context}`);
  }
  for (const pat of PROHIBITED_PATH_PATTERNS) {
    const m = text.match(pat);
    if (m) error(`Personal absolute path "${m[0]}" in ${context}`);
  }
  const httpMatches = text.match(/http:\/\/[^\s)"'>]+/gi) || [];
  for (const url of httpMatches) {
    if (!/^http:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(url)) {
      error(`Non-HTTPS external URL "${url}" in ${context}`);
    }
  }
  const arxivSynthetic = text.match(
    /https?:\/\/arxiv\.org\/abs\/[^\s)"'>]*(1234|0123|2345|3456|4567|5678|6789|7890|8901|9876|1122)[^\s)"'>]*/gi
  );
  if (arxivSynthetic) {
    for (const url of arxivSynthetic) {
      error(`Suspicious synthetic arXiv URL "${url}" in ${context}`);
    }
  }
}

function validateCommitMessage(msg) {
  if (!msg) return;
  for (const pat of PROHIBITED_PATH_PATTERNS) {
    const m = msg.match(pat);
    if (m) error(`Personal path "${m[0]}" in commit message`);
  }
  const violated = PROHIBITED_COMMIT_ENTITIES.filter(e => new RegExp(`\\b${e}\\b`, 'i').test(msg));
  if (violated.length > 0) {
    error(`Commit message names restricted entities [${violated.join(', ')}]. Keep commits vendor-neutral.`);
  } else {
    success(`Commit message is vendor-neutral: "${msg}"`);
  }
}

function validateTopicIndex(text, relPath) {
  for (const heading of ['## Topic Summary', '## Macro Trends', '## General Summary', '## Sub-Topics']) {
    if (!text.includes(heading)) {
      error(`Missing "${heading}" section in ${relPath}`);
    }
  }
  const vMatch = text.match(/Verified:\s*(\d{4}-\d{2}-\d{2})/);
  if (!vMatch) {
    warn(`No Verified: YYYY-MM-DD date in ${relPath}`);
  } else {
    const ageDays = (Date.now() - Date.parse(`${vMatch[1]}T00:00:00Z`)) / (1000 * 60 * 60 * 24);
    if (ageDays > STALE_THRESHOLD_DAYS) {
      warn(`${relPath} Verified date (${vMatch[1]}) is ${Math.floor(ageDays)} days old`);
    }
  }
}

function validateSubtopicTiles(text, relPath) {
  const tiles = [...text.matchAll(/<article class="tile">([\s\S]*?)<\/article>/g)];
  if (tiles.length === 0) {
    error(`Sub-topic page ${relPath} contains no <article class="tile"> cards`);
    return;
  }
  for (let i = 0; i < tiles.length; i++) {
    const body = tiles[i][1];
    if (!/<h3>[\s\S]+?<\/h3>/.test(body)) error(`Tile #${i + 1} in ${relPath} missing <h3> title`);
    if (!/<span class="pill">[\s\S]+?<\/span>/.test(body)) error(`Tile #${i + 1} in ${relPath} missing keyword pills`);
    const pMatch = body.match(/<p>([\s\S]*?)<\/p>/);
    if (!pMatch) {
      error(`Tile #${i + 1} in ${relPath} missing <p> summary`);
    } else {
      const sentenceCount = (pMatch[1].trim().match(/[.!?]+(?=\s|$)/g) || []).length;
      if (sentenceCount < 2 || sentenceCount > 6) {
        warn(`Tile #${i + 1} in ${relPath} has ${sentenceCount} sentence(s) (target: 2–5)`);
      }
    }
    if (!/<a class="tile-link" href="https:\/\/[^"]+"/.test(body)) {
      error(`Tile #${i + 1} in ${relPath} missing HTTPS .tile-link at the end`);
    }
  }
  totalTiles += tiles.length;
}

function main() {
  const args = process.argv.slice(2);
  const commitIdx = args.indexOf('--check-commit');
  if (commitIdx !== -1) validateCommitMessage(args[commitIdx + 1]);

  if (!fs.existsSync(TOPICS_DIR)) {
    error('Missing src/topics/ directory');
    process.exit(1);
  }

  const rootIndexPath = path.join(SRC_DIR, '01_index.md');
  if (!fs.existsSync(rootIndexPath)) error('Missing src/01_index.md');

  const rootIndex = fs.existsSync(rootIndexPath) ? fs.readFileSync(rootIndexPath, 'utf8') : '';

  if (rootIndex) {
    checkTextHygiene(rootIndex, 'src/01_index.md');
    if (!/Published:\s*\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z/.test(rootIndex)) {
      error('src/01_index.md missing UTC Published: timestamp');
    }
  }

  const topicFolders = fs.readdirSync(TOPICS_DIR).filter(name =>
    fs.statSync(path.join(TOPICS_DIR, name)).isDirectory()
  ).sort();

  const expectedSummaryPaths = [];

  for (const folder of topicFolders) {
    if (!FOLDER_RE.test(folder)) {
      error(`Topic folder "${folder}" does not match NN_<slug> naming`);
    }
    totalTopics++;
    const folderPath = path.join(TOPICS_DIR, folder);
    const files = fs.readdirSync(folderPath).filter(f => f.endsWith('.md')).sort();
    if (!files.includes('01_index.md')) {
      error(`Topic folder src/topics/${folder}/ is missing mandatory 01_index.md`);
    }
    for (const file of files) {
      if (!FILE_RE.test(file)) {
        error(`File src/topics/${folder}/${file} does not match NN_<slug>.md naming`);
      }
      const fullPath = path.join(folderPath, file);
      const relPath = `src/topics/${folder}/${file}`;
      const summaryRel = `topics/${folder}/${file}`;
      expectedSummaryPaths.push(summaryRel);

      const content = fs.readFileSync(fullPath, 'utf8');
      const lineCount = content.split('\n').length;
      if (lineCount > MAX_MD_LINES) {
        error(`${relPath} exceeds ${MAX_MD_LINES} lines (${lineCount})`);
      }
      checkTextHygiene(content, relPath);

      if (file === '01_index.md') {
        validateTopicIndex(content, relPath);
      } else {
        totalSubtopics++;
        validateSubtopicTiles(content, relPath);
      }
    }
  }

  for (const rel of expectedSummaryPaths) {
    if (!rootIndex.includes(`(${rel})`)) {
      error(`src/01_index.md missing Table of Contents entry for ${rel}`);
    }
  }

  if (args.includes('--check-links')) {
    runLinkCheck(SRC_DIR)
      .then(results => {
        console.log('\n' + formatMarkdownReport(results));
        if (results.broken && results.broken.length > 0) process.exit(1);
        finalize();
      })
      .catch(err => {
        error(`Link check failed: ${err.message}`);
        finalize();
      });
  } else {
    finalize();
  }
}

function finalize() {
  if (hasErrors) {
    console.error('\nValidation FAILED. Fix errors above before committing.');
    process.exit(1);
  }
  success(`Validated ${totalTopics} broad topics, ${totalSubtopics} dynamic sub-topics, and ${totalTiles} tiles.`);
}

main();
