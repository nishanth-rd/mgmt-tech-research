#!/usr/bin/env node

/**
 * Live Link & DOI Resolution Auditor for mdBook Markdown under src/.
 * Verifies DOIs via the official DOI Handle API (https://doi.org/api/handles/)
 * and non-DOI HTTPS URLs via HTTP HEAD/GET with redirect handling.
 */

const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const https = require('node:https');

const DEFAULT_TIMEOUT_MS = 10000;
const MAX_REDIRECTS = 5;
const CONCURRENCY = 8;
const USER_AGENT = 'mgmt-tech-research-link-audit/1.0 (+https://github.com/nishanth-rd/mgmt-tech-research)';

function walkMdFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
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

function extractUrlsFromLine(line) {
  const urls = [];
  let i = 0;

  while (i < line.length) {
    // Handle Markdown links: [label](https://...) with balanced parentheses
    if (line[i] === ']' && line[i + 1] === '(' && line.slice(i + 2).startsWith('https://')) {
      let j = i + 2;
      let depth = 1;
      while (j < line.length && depth > 0) {
        if (line[j] === '(') depth++;
        else if (line[j] === ')') depth--;
        if (depth > 0) j++;
      }
      if (depth === 0) {
        const clean = line.slice(i + 2, j).trim().replace(/[.,;:]+$/, '');
        if (clean) urls.push(clean);
        i = j + 1;
        continue;
      }
    }

    // Handle bare https:// URLs outside Markdown link targets
    if (line.startsWith('https://', i)) {
      const prevChar = i > 0 ? line[i - 1] : '';
      let j = i + 8;
      let parenDepth = 0;
      while (j < line.length) {
        const ch = line[j];
        if (/\s/.test(ch) || ch === '"' || ch === "'" || ch === ']' || ch === '`') break;
        if (ch === '(') parenDepth++;
        else if (ch === ')') {
          if (parenDepth === 0) break;
          parenDepth--;
        }
        j++;
      }
      const clean = line.slice(i, j).replace(/[.,;:]+$/, '');
      // Skip the display-text duplicate inside [https://...](https://...)
      const isMdLabelUrl = prevChar === '[' && line[j] === ']' && line[j + 1] === '(';
      if (clean && !isMdLabelUrl) {
        urls.push(clean);
      }
      i = j;
      continue;
    }

    i++;
  }

  return urls;
}

function extractUrls(rootDir, srcDir) {
  const urlMap = new Map();
  const files = walkMdFiles(srcDir);

  for (const filePath of files) {
    const rel = path.relative(rootDir, filePath);
    const lines = fs.readFileSync(filePath, 'utf-8').split('\n');
    for (let idx = 0; idx < lines.length; idx++) {
      const urls = extractUrlsFromLine(lines[idx]);
      for (const clean of urls) {
        if (!urlMap.has(clean)) {
          urlMap.set(clean, []);
        }
        urlMap.get(clean).push(`${rel}:${idx + 1}`);
      }
    }
  }
  return urlMap;
}

function requestUrl(targetUrl, method = 'HEAD', redirectsLeft = MAX_REDIRECTS) {
  return new Promise((resolve, reject) => {
    let parsed;
    try {
      parsed = new URL(targetUrl);
    } catch (err) {
      return reject(new Error(`Invalid URL: ${targetUrl}`));
    }

    const transport = parsed.protocol === 'http:' ? http : https;
    const req = transport.request(
      parsed,
      {
        method,
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'application/json, text/html, */*;q=0.8'
        },
        timeout: DEFAULT_TIMEOUT_MS
      },
      (res) => {
        const status = res.statusCode || 0;
        if (status >= 300 && status < 400 && res.headers.location && redirectsLeft > 0) {
          res.resume();
          const nextUrl = new URL(res.headers.location, targetUrl).toString();
          return resolve(requestUrl(nextUrl, method, redirectsLeft - 1));
        }

        if (method === 'GET' && targetUrl.includes('doi.org/api/handles/')) {
          let body = '';
          res.setEncoding('utf8');
          res.on('data', (chunk) => {
            if (body.length < 65536) body += chunk;
          });
          res.on('end', () => resolve({ status, body, finalUrl: targetUrl }));
          return;
        }

        res.destroy();
        resolve({ status, body: '', finalUrl: targetUrl });
      }
    );

    req.on('timeout', () => {
      req.destroy(new Error(`Request timeout after ${DEFAULT_TIMEOUT_MS}ms`));
    });
    req.on('error', reject);
    req.end();
  });
}

async function checkDoi(url) {
  const doi = url.replace(/^https:\/\/doi\.org\//i, '');
  const handleUrl = `https://doi.org/api/handles/${encodeURI(doi)}`;
  try {
    const res = await requestUrl(handleUrl, 'GET');
    if (res.status === 200) {
      const parsed = JSON.parse(res.body);
      if (parsed.responseCode === 1) {
        return { url, type: 'doi', status: 'ok', detail: 'DOI Handle verified (responseCode=1)' };
      }
      if (parsed.responseCode === 100) {
        return { url, type: 'doi', status: 'failed', detail: 'DOI Handle not found (responseCode=100)' };
      }
      return { url, type: 'doi', status: 'warn', detail: `DOI Handle responseCode=${parsed.responseCode}` };
    }
    if (res.status === 404) {
      return { url, type: 'doi', status: 'failed', detail: 'DOI Handle returned HTTP 404' };
    }
    return { url, type: 'doi', status: 'warn', detail: `DOI Handle API returned HTTP ${res.status}` };
  } catch (err) {
    return { url, type: 'doi', status: 'failed', detail: `DOI lookup error: ${err.message}` };
  }
}

async function checkHttpUrl(url) {
  try {
    let res = await requestUrl(url, 'HEAD');
    if ([403, 405, 501].includes(res.status)) {
      res = await requestUrl(url, 'GET');
    }
    if (res.status >= 200 && res.status < 400) {
      return { url, type: 'https', status: 'ok', detail: `HTTP ${res.status}` };
    }
    if (res.status === 403 || res.status === 429) {
      return { url, type: 'https', status: 'warn', detail: `HTTP ${res.status} (bot-protected or rate-limited; verify manually)` };
    }
    return { url, type: 'https', status: 'failed', detail: `HTTP ${res.status}` };
  } catch (err) {
    return { url, type: 'https', status: 'failed', detail: err.message };
  }
}

async function checkSingleUrl(url) {
  if (/^https:\/\/doi\.org\//i.test(url)) {
    return checkDoi(url);
  }
  return checkHttpUrl(url);
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx]);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => next());
  await Promise.all(workers);
  return results;
}

function formatMarkdownReport(summary) {
  const lines = [
    `### Link & DOI Resolution Audit`,
    `- **Checked URLs:** ${summary.total} (${summary.dois} DOIs, ${summary.otherHttps} direct HTTPS links)`,
    `- **Passed:** ${summary.ok.length}`,
    `- **Warnings (manual check recommended):** ${summary.warn.length}`,
    `- **Failed:** ${summary.failed.length}`
  ];

  if (summary.failed.length > 0) {
    lines.push('', '#### Failed Links');
    for (const item of summary.failed) {
      lines.push(`- \`${item.url}\` — ${item.detail} *(in ${item.locations.join(', ')})*`);
    }
  }

  if (summary.warn.length > 0) {
    lines.push('', '#### Warnings (403 / 429 / Bot-Protected)');
    for (const item of summary.warn) {
      lines.push(`- \`${item.url}\` — ${item.detail} *(in ${item.locations.join(', ')})*`);
    }
  }

  return lines.join('\n') + '\n';
}

async function runLinkCheck({
  rootDir = path.resolve(__dirname, '..'),
  srcDir = path.resolve(__dirname, '..', 'src'),
  reportPath = null,
  failOnWarn = false
} = {}) {
  const urlMap = extractUrls(rootDir, srcDir);
  const urls = Array.from(urlMap.keys()).sort();

  console.log(`🌐 Auditing ${urls.length} unique external HTTPS/DOI links...`);
  const rawResults = await runPool(urls, CONCURRENCY, checkSingleUrl);

  const ok = [];
  const warn = [];
  const failed = [];
  let dois = 0;
  let otherHttps = 0;

  for (const r of rawResults) {
    if (r.type === 'doi') dois++;
    else otherHttps++;
    const item = { ...r, locations: urlMap.get(r.url) || [] };
    if (r.status === 'ok') ok.push(item);
    else if (r.status === 'warn') warn.push(item);
    else failed.push(item);
  }

  console.log(`✅ Link check complete: ${ok.length} ok, ${warn.length} warnings, ${failed.length} failed.`);
  for (const item of warn) {
    console.warn(`⚠️ [LINK WARN] ${item.url} -> ${item.detail} (${item.locations[0]})`);
  }
  for (const item of failed) {
    console.error(`❌ [LINK FAIL] ${item.url} -> ${item.detail} (${item.locations.join(', ')})`);
  }

  const summary = { total: urls.length, dois, otherHttps, ok, warn, failed };

  if (reportPath) {
    fs.mkdirSync(path.dirname(reportPath), { recursive: true });
    fs.writeFileSync(reportPath, formatMarkdownReport(summary), 'utf-8');
  }

  const shouldFail = failed.length > 0 || (failOnWarn && warn.length > 0);
  return { ...summary, shouldFail };
}

if (require.main === module) {
  const reportIdx = process.argv.indexOf('--report');
  const reportPath = reportIdx !== -1 ? process.argv[reportIdx + 1] : null;
  const failOnWarn = process.argv.includes('--fail-on-warn');

  runLinkCheck({ reportPath, failOnWarn })
    .then((res) => process.exit(res.shouldFail ? 1 : 0))
    .catch((err) => {
      console.error('❌ Link check aborted:', err.message);
      process.exit(1);
    });
}

module.exports = { runLinkCheck, extractUrls, formatMarkdownReport };
