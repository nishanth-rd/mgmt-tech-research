#!/usr/bin/env node

/**
 * Automated Content Guardrails & Integrity Validator (mdBook Markdown)
 * Checks Markdown line limits (<2000), placeholder tokens, personal paths,
 * HTTPS URLs, synthetic arXiv links, AI disclaimers, peer-review tagging,
 * Verified/Published timestamps, SUMMARY.md coverage, vendor-neutral commit
 * messages, and optional live DOI/HTTPS resolution (--check-links).
 */

const fs = require('node:fs');
const path = require('node:path');
const { runLinkCheck, formatMarkdownReport } = require('./scripts/check_links');

const ROOT_DIR = __dirname;
const SRC_DIR = path.join(ROOT_DIR, 'src');
const LITERATURE_DOMAINS = [
  'adoption',
  'frameworks',
  'systems-innovation',
  'human-ai',
  'agentic-organizing',
  'ai-governance'
];
const RESEARCH_DOMAINS = [...LITERATURE_DOMAINS, 'research-tools'];
const ALL_DOMAINS = [...RESEARCH_DOMAINS, 'learning'];
const DOMAIN_META_FILES = new Set(['01_index.md', '02_trends.md', '03_relevance.md']);
const MAX_MD_LINES = 2000;
const STALE_THRESHOLD_DAYS = 30;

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

function parseVerifiedDates(text, context) {
  const matches = [...text.matchAll(/Verified:\s*([0-9]{4}-[0-9]{2}-[0-9]{2}(?:T[0-9]{2}:[0-9]{2}:[0-9]{2}Z)?)/g)];
  const dates = [];
  for (const m of matches) {
    const raw = m[1];
    const parsed = new Date(raw.length === 10 ? `${raw}T00:00:00Z` : raw);
    if (Number.isNaN(parsed.getTime())) {
      error(`Invalid Verified timestamp "${raw}" in ${context}`);
    } else {
      dates.push({ raw, date: parsed });
    }
  }
  return dates;
}

function checkLiteraturePeerReviewTags(domain, rel, content) {
  const lines = content.split('\n');
  let entryCount = 0;
  let verifiedEntries = 0;

  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith('### ')) continue;
    entryCount++;
    const heading = lines[i].trim();
    const nextEntryIdx = lines.findIndex((l, idx) => idx > i && l.startsWith('### '));
    const entryEnd = nextEntryIdx === -1 ? lines.length : nextEntryIdx;
    const headerBlock = lines.slice(i, Math.min(i + 15, entryEnd)).join('\n');

    const hasPeerReviewed = headerBlock.includes('`Peer-Reviewed`');
    const hasNotPeerReviewed = /`⚠️ Not Peer-Reviewed \([^)]+\)`/.test(headerBlock);

    if (!hasPeerReviewed && !hasNotPeerReviewed) {
      error(`${rel}:${i + 1} (${heading}) missing required \`Peer-Reviewed\` or \`⚠️ Not Peer-Reviewed (...)\` tag.`);
    }
    if (hasPeerReviewed && hasNotPeerReviewed) {
      error(`${rel}:${i + 1} (${heading}) cannot carry both Peer-Reviewed and Not Peer-Reviewed tags.`);
    }
    if (hasNotPeerReviewed && !headerBlock.includes('> [!CAUTION]')) {
      error(`${rel}:${i + 1} (${heading}) marked Not Peer-Reviewed without required \`> [!CAUTION]\` callout.`);
    }
    if (/Verified:\s*\d{4}-\d{2}-\d{2}/.test(headerBlock)) {
      verifiedEntries++;
    }
  }

  return { entryCount, verifiedEntries };
}

function checkSummaryCoverage(allMdFiles) {
  const summaryPath = path.join(SRC_DIR, 'SUMMARY.md');
  if (!fs.existsSync(summaryPath)) return;

  const summary = fs.readFileSync(summaryPath, 'utf-8');
  const summaryLinks = [...summary.matchAll(/\(([^)]+\.md)\)/g)].map(m => m[1]);
  const summarySet = new Set(summaryLinks);

  for (const link of summaryLinks) {
    const target = path.join(SRC_DIR, link);
    if (!fs.existsSync(target)) {
      error(`src/SUMMARY.md references missing file: ${link}`);
    }
  }

  for (const filePath of allMdFiles) {
    const relFromSrc = path.relative(SRC_DIR, filePath).split(path.sep).join('/');
    if (relFromSrc === 'SUMMARY.md') continue;
    if (!summarySet.has(relFromSrc)) {
      error(`Markdown file under src/ is not registered in src/SUMMARY.md: ${relFromSrc}`);
    }
  }
  success('src/SUMMARY.md link coverage verified.');
}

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

async function main() {
  const checkCommitArgIdx = process.argv.indexOf('--check-commit');
  if (checkCommitArgIdx !== -1 && process.argv[checkCommitArgIdx + 1]) {
    validateCommitMessage(process.argv[checkCommitArgIdx + 1]);
  }

  const checkLinks = process.argv.includes('--check-links');
  const failOnLinkWarn = process.argv.includes('--fail-on-link-warn');
  const reportArgIdx = process.argv.indexOf('--audit-report');
  const auditReportPath = reportArgIdx !== -1 ? process.argv[reportArgIdx + 1] : null;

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
    'scripts/check_links.js',
    '.agents/skills/updatesite/SKILL.md',
    '.github/workflows/deploy.yml',
    '.github/workflows/weekly-audit.yml'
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
        if (!file.endsWith('.js') && !file.endsWith('.toml') && !file.endsWith('.sh') && !file.endsWith('.yml')) {
          checkProhibitedTokens(content, file);
        } else {
          checkProhibitedPaths(content, file);
        }
      }
    }
  }
  success('Core mdBook, workflow & repository files verified.');

  // 2. Publish UTC timestamp in src/01_index.md
  const indexMdPath = path.join(SRC_DIR, '01_index.md');
  let publishedTimestamp = null;
  if (fs.existsSync(indexMdPath)) {
    const indexContent = fs.readFileSync(indexMdPath, 'utf-8');
    const pubMatch = indexContent.match(/Published:\s*(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z)/);
    if (!pubMatch) {
      error('src/01_index.md missing valid "Published: YYYY-MM-DDTHH:MM:SSZ" UTC timestamp.');
    } else {
      publishedTimestamp = pubMatch[1];
      success(`Publish UTC timestamp verified in src/01_index.md (${publishedTimestamp}).`);
    }
  }

  // 3. Domain folders, AI disclaimers & Verified timestamps
  const stalePages = [];
  const now = new Date();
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
    const indexVerified = parseVerifiedDates(indexContent, `src/${domain}/01_index.md`);
    if (indexVerified.length === 0) {
      error(`src/${domain}/01_index.md missing required "Verified: YYYY-MM-DD" timestamp.`);
    } else {
      const ageDays = Math.floor((now - indexVerified[0].date) / (1000 * 60 * 60 * 24));
      if (ageDays > STALE_THRESHOLD_DAYS) {
        stalePages.push({ page: `src/${domain}/01_index.md`, verified: indexVerified[0].raw, ageDays });
      }
    }

    if (RESEARCH_DOMAINS.includes(domain)) {
      const relPath = path.join(domainDir, '03_relevance.md');
      if (!fs.existsSync(relPath)) {
        error(`Missing relevance assessment: src/${domain}/03_relevance.md`);
      } else {
        const relContent = fs.readFileSync(relPath, 'utf-8');
        const relVerified = parseVerifiedDates(relContent, `src/${domain}/03_relevance.md`);
        if (relVerified.length === 0) {
          error(`src/${domain}/03_relevance.md missing required "Verified: ..." timestamp.`);
        } else {
          const ageDays = Math.floor((now - relVerified[0].date) / (1000 * 60 * 60 * 24));
          if (ageDays > STALE_THRESHOLD_DAYS) {
            stalePages.push({ page: `src/${domain}/03_relevance.md`, verified: relVerified[0].raw, ageDays });
          }
        }
      }
    }

    const mdFiles = fs.readdirSync(domainDir).filter(f => f.endsWith('.md'));
    if (mdFiles.length < 2) {
      error(`src/${domain}/ must contain 01_index.md plus at least one content page.`);
    }
  }
  success(`All ${ALL_DOMAINS.length} domain folders, disclaimers & Verified timestamps verified.`);

  // 4. Walk all Markdown files under src/
  const allMdFiles = fs.existsSync(SRC_DIR) ? walkMdFiles(SRC_DIR) : [];
  let totalLiteratureEntries = 0;
  let perEntryVerifiedCount = 0;

  for (const filePath of allMdFiles) {
    const rel = path.relative(ROOT_DIR, filePath);
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n').length - 1;
    if (lines >= MAX_MD_LINES) {
      error(`${rel} has ${lines} lines (must be < ${MAX_MD_LINES} lines).`);
    }
    checkProhibitedTokens(content, rel);
    checkUrls(content, rel);
    parseVerifiedDates(content, rel);

    const parts = path.relative(SRC_DIR, filePath).split(path.sep);
    if (parts.length === 2 && LITERATURE_DOMAINS.includes(parts[0]) && !DOMAIN_META_FILES.has(parts[1])) {
      const { entryCount, verifiedEntries } = checkLiteraturePeerReviewTags(parts[0], rel, content);
      totalLiteratureEntries += entryCount;
      perEntryVerifiedCount += verifiedEntries;
    }
  }

  checkSummaryCoverage(allMdFiles);
  success(`Peer-review & caution tags verified across ${totalLiteratureEntries} literature entries.`);
  console.log(`ℹ️  Per-entry Verified dates present on ${perEntryVerifiedCount}/${totalLiteratureEntries} literature entries.`);
  console.log(`\n📊 Total verified Markdown pages under src/: ${allMdFiles.length}`);

  if (allMdFiles.length === 0) {
    error('Expected at least 1 Markdown file under src/');
  }

  let linkSummary = null;
  if (checkLinks) {
    linkSummary = await runLinkCheck({
      rootDir: ROOT_DIR,
      srcDir: SRC_DIR,
      failOnWarn: failOnLinkWarn
    });
    if (linkSummary.shouldFail) {
      error(`Live link/DOI check failed (${linkSummary.failed.length} broken links).`);
    }
  }

  if (auditReportPath) {
    const reportLines = [
      `## Weekly Research Portal Audit`,
      ``,
      `- **Published Badge:** \`${publishedTimestamp || 'missing'}\``,
      `- **Markdown Pages Validated:** ${allMdFiles.length}`,
      `- **Literature Entries (Peer-Review Tagged):** ${totalLiteratureEntries}`,
      `- **Per-Entry \`Verified:\` Coverage:** ${perEntryVerifiedCount}/${totalLiteratureEntries}`,
      `- **Guardrail Status:** ${hasErrors ? '❌ Failed' : '✅ Passed'}`,
      ``
    ];

    if (stalePages.length > 0) {
      reportLines.push(`### Pages Due for Freshness Re-Verification (> ${STALE_THRESHOLD_DAYS} days since \`Verified:\`)`);
      for (const s of stalePages) {
        reportLines.push(`- \`${s.page}\` — last verified \`${s.verified}\` (${s.ageDays} days ago)`);
      }
      reportLines.push('');
    } else {
      reportLines.push(`### Freshness Status`, `- All index and relevance pages were verified within the last ${STALE_THRESHOLD_DAYS} days.`, '');
    }

    if (linkSummary) {
      reportLines.push(formatMarkdownReport(linkSummary));
    }

    fs.mkdirSync(path.dirname(auditReportPath), { recursive: true });
    fs.writeFileSync(auditReportPath, reportLines.join('\n'), 'utf-8');
    console.log(`📝 Audit report written to ${auditReportPath}`);
  }

  if (hasErrors) {
    console.error('❌ Guardrail verification FAILED. Please correct errors before committing.\n');
    process.exit(1);
  } else {
    console.log('✅ ALL MARKDOWN & HYGIENE GUARDRAILS PASSED SUCCESSFULLY.\n');
    process.exit(0);
  }
}

main().catch((err) => {
  console.error('❌ Validator crashed:', err);
  process.exit(1);
});
