// Strategic Technology Management & Adaptation - SPA Engine (Nordic Forest Theme)
let globalMode = 'topics'; // 'topics' | 'learning'
let currentTab = 'adoption';
let currentLearningTopic = 'socio-technical-frameworks';
const cache = {};
let currentSearch = '';
let selectedYear = 'all';
let selectedToolFilter = 'all';
let selectedLearningFilter = 'all';

// DOM Elements
const contentContainer = document.getElementById('content-container');
const globalTabButtons = document.querySelectorAll('.global-tab-btn');
const topicsNavGrid = document.getElementById('topics-nav-grid');
const learningNavGrid = document.getElementById('learning-nav-grid');
const tabButtons = document.querySelectorAll('#topics-nav-grid .tab-tile');
const learningTopicButtons = document.querySelectorAll('#learning-nav-grid .learning-topic-tile');
const searchInput = document.getElementById('search-input');
const yearFilterBar = document.getElementById('year-filter-bar');
const modalOverlay = document.getElementById('modal-overlay');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalTitle = document.getElementById('modal-title');
const modalMeta = document.getElementById('modal-meta');
const modalWarningBox = document.getElementById('modal-warning-box');
const modalPointsList = document.getElementById('modal-points-list');
const modalLearningBody = document.getElementById('modal-learning-body');
const modalFooter = document.getElementById('modal-footer');
const modalPaperLink = document.getElementById('modal-paper-link');

// Global Tab 1: Topics, Research & Trends
const TABS = {
  adoption: { file: './data/topics/adoption.json' },
  frameworks: { file: './data/topics/frameworks.json' },
  'systems-innovation': { file: './data/topics/systems-innovation.json' },
  'human-ai': { file: './data/topics/human-ai.json' },
  'agentic-organizing': { file: './data/topics/agentic-organizing.json' },
  'ai-governance': { file: './data/topics/ai-governance.json' },
  'research-tools': { file: './data/topics/research-tools.json' }
};

// Global Tab 2: Definitions, Quick Read & Learning (Separate Datasets)
const LEARNING_TOPICS = {
  'socio-technical-frameworks': { file: './data/learning/socio-technical-frameworks.json' },
  'human-ai': { file: './data/learning/human-ai.json' }
};
const COMMON_CONCEPTS_FILE = './data/learning/common-concepts.json';

const TOOL_TOPICS = [
  'Technology & AI Adoption',
  'Socio-Technical Frameworks',
  'Systems Design & Innovation',
  'Agentic AI & Multi-Agent Organizing',
  'AI Governance & Assurance'
];

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  loadTab(currentTab);
});

function setupEventListeners() {
  // Global Mode Switching
  globalTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-global-tab');
      if (mode === globalMode) return;

      globalTabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      globalMode = mode;
      currentSearch = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.placeholder = globalMode === 'learning'
          ? 'Search frameworks, concepts, constructs, or authors (e.g. TAM, UTAUT, Jagged Frontier, Centaur, Delegation)...'
          : 'Filter by keyword, framework, author, regulation, tool, or GenAI workflow (e.g. UTAUT, Conway, Agentic, EU AI Act, SmartPLS, NotebookLM)...';
      }

      if (globalMode === 'learning') {
        if (topicsNavGrid) topicsNavGrid.style.display = 'none';
        if (learningNavGrid) learningNavGrid.style.display = 'grid';
        loadLearningTopic(currentLearningTopic);
      } else {
        if (learningNavGrid) learningNavGrid.style.display = 'none';
        if (topicsNavGrid) topicsNavGrid.style.display = 'grid';
        loadTab(currentTab);
      }
    });
  });

  // Tab 1: Domain Tab Switching
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      if (tabId === currentTab && globalMode === 'topics') return;

      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      currentTab = tabId;
      currentSearch = '';
      if (searchInput) searchInput.value = '';
      loadTab(currentTab);
    });
  });

  // Tab 2: Learning Topic Switching
  learningTopicButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const topicId = btn.getAttribute('data-learning-topic');
      if (topicId === currentLearningTopic && globalMode === 'learning') return;

      learningTopicButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      currentLearningTopic = topicId;
      currentSearch = '';
      if (searchInput) searchInput.value = '';
      loadLearningTopic(currentLearningTopic);
    });
  });

  // Search Filter
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.toLowerCase().trim();
      if (globalMode === 'learning') {
        renderLearningTab();
      } else {
        renderCurrentTab();
      }
    });
  }

  // Modal Close Events
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
}

// Fetch and Cache Tab Data
async function loadTab(tabId) {
  contentContainer.innerHTML = '<div style="text-align:center; padding: 3rem; color: #7d968b;">Loading research catalogue...</div>';

  try {
    if (!cache[tabId]) {
      const response = await fetch(TABS[tabId].file);
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      cache[tabId] = await response.json();
    }

    if (tabId === 'research-tools') {
      selectedToolFilter = 'all';
      renderToolFilterPills();
      renderCurrentTab();
      return;
    }

    const items = cache[tabId].papers || [];
    selectedYear = 'all';

    renderYearPills();
    renderCurrentTab();
  } catch (error) {
    console.error('Failed to load tab data:', error);
    contentContainer.innerHTML = `
      <div style="text-align:center; padding: 3rem; color: #f69494; border: 1px solid rgba(224, 102, 102, 0.3); border-radius: 12px; background: rgba(224, 102, 102, 0.08);">
        <p style="font-weight: 600; margin-bottom: 0.5rem;">Failed to load catalogue data.</p>
        <p style="font-size: 0.85rem; color: #b5c7bf;">Please verify data files in <code>./data/</code> or check network status.</p>
      </div>
    `;
  }
}

// Render Year Navigation Filter Bar
function renderYearPills() {
  if (!yearFilterBar) return;
  const data = cache[currentTab];
  if (!data) return;

  const items = data.papers || [];
  const availableYears = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);

  let pillsHtml = `
    <button class="year-pill ${selectedYear === 'all' ? 'active' : ''}" data-year="all" type="button">
      All Years (${items.length})
    </button>
  `;

  availableYears.forEach(year => {
    const count = items.filter(p => p.year === year).length;
    pillsHtml += `
      <button class="year-pill ${selectedYear === String(year) ? 'active' : ''}" data-year="${year}" type="button">
        ${year} (${count})
      </button>
    `;
  });

  yearFilterBar.innerHTML = pillsHtml;

  yearFilterBar.querySelectorAll('.year-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      selectedYear = pill.getAttribute('data-year');
      yearFilterBar.querySelectorAll('.year-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderCurrentTab();
    });
  });
}

// Render Tool Domain / GenAI Filter Bar
function renderToolFilterPills() {
  if (!yearFilterBar) return;
  const data = cache['research-tools'];
  if (!data) return;

  const tools = data.tools || [];
  const genaiCount = tools.filter(t => t.isGenAI).length;

  let pillsHtml = `
    <button class="year-pill ${selectedToolFilter === 'all' ? 'active' : ''}" data-filter="all" type="button">
      All Tools (${tools.length})
    </button>
    <button class="year-pill ${selectedToolFilter === 'genai' ? 'active' : ''}" data-filter="genai" type="button">
      ✦ GenAI Advantage (${genaiCount})
    </button>
  `;

  TOOL_TOPICS.forEach(topic => {
    const count = tools.filter(t => (t.topicAlignment || []).includes(topic)).length;
    pillsHtml += `
      <button class="year-pill ${selectedToolFilter === topic ? 'active' : ''}" data-filter="${escapeHtml(topic)}" type="button">
        ${escapeHtml(topic)} (${count})
      </button>
    `;
  });

  yearFilterBar.innerHTML = pillsHtml;

  yearFilterBar.querySelectorAll('.year-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      selectedToolFilter = pill.getAttribute('data-filter');
      yearFilterBar.querySelectorAll('.year-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderCurrentTab();
    });
  });
}

// Render Current Tab
function renderCurrentTab() {
  const data = cache[currentTab];
  if (!data) return;

  if (currentTab === 'research-tools') {
    renderToolsTab(data);
    return;
  }

  let html = '';
  const items = data.papers || [];
  const availableYears = [...new Set(items.map(p => p.year))].sort((a, b) => b - a);
  const latestYearStr = availableYears.length > 0 ? String(availableYears[0]) : '';

  // 1. Render Hero Insights Grid (Macro Trends + Topic Relevance Today)
  const showMacro = data.macroTrends && (selectedYear === 'all' || selectedYear === latestYearStr) && (!currentSearch || 'macro trends theoretical shifts horizon'.includes(currentSearch));
  const showRel = data.topicRelevance && (selectedYear === 'all' || selectedYear === latestYearStr) && (!currentSearch || 'relevance today publishing trends researchers future outcomes worth'.includes(currentSearch));
  if (showMacro || showRel) {
    html += '<div class="hero-insights-grid">';
    if (showMacro) html += renderMacroTrendsCard(data.macroTrends);
    if (showRel) html += renderRelevanceTodayCard(data.topicRelevance);
    html += '</div>';
  }

  // 2. Filter and Group Papers
  const filteredPapers = items.filter(p => {
    if (selectedYear !== 'all' && String(p.year) !== selectedYear) {
      return false;
    }
    if (!currentSearch) return true;
    const mg = p.modalGroups || {};
    const haystack = [
      p.title,
      p.teaser,
      ...(p.tags || []),
      p.authors || '',
      String(p.year),
      p.levelOfAnalysis || '',
      p.publicationType || '',
      ...(p.summaryPoints || []),
      ...(mg.objective || []),
      ...(mg.outcomes || []),
      ...(mg.importantConcepts || []),
      ...(mg.futureScope || []),
      mg.whyImportant || ''
    ].join(' ').toLowerCase();
    return haystack.includes(currentSearch);
  });

  if (filteredPapers.length === 0) {
    html += '<div style="text-align:center; padding: 3rem 1rem; color: #7d968b;">No publications match your search or filter.</div>';
    contentContainer.innerHTML = html;
    attachCardListeners(data);
    return;
  }

  const years = [...new Set(filteredPapers.map(p => p.year))].sort((a, b) => b - a);
  const forceExpanded = currentSearch.length > 0;

  years.forEach((year, idx) => {
    const yearPapers = filteredPapers.filter(p => p.year === year);
    const innerHtml = `<div class="articles-stack">${yearPapers.map(paper => renderArticleTile(paper)).join('')}</div>`;
    html += renderCollapsibleSection(`year-${year}`, `${year} Research & Industry Milestones`, yearPapers.length, innerHtml, idx, forceExpanded);
  });

  contentContainer.innerHTML = html;
  attachCardListeners(data);
  attachCollapsibleListeners();
}

// Render Macro Trends Card
function renderMacroTrendsCard(trends) {
  return `
    <div class="macro-trends-card" data-action="macro-trends">
      <div>
        <div class="macro-trends-header">
          <div class="macro-trends-title">
            <span>⚡</span>
            <span>${escapeHtml(trends.title)}</span>
          </div>
          <span class="macro-trends-timeframe">${escapeHtml(trends.timeframe)}</span>
        </div>
        <p class="macro-trends-teaser">${escapeHtml(trends.points[0])}</p>
      </div>
      <span class="click-hint">Click for full executive & theoretical synthesis &rarr;</span>
    </div>
  `;
}

// Render Topic Relevance Today Card
function renderRelevanceTodayCard(rel) {
  return `
    <div class="relevance-today-card" data-action="topic-relevance">
      <div>
        <div class="macro-trends-header">
          <div class="macro-trends-title">
            <span>🧭</span>
            <span>${escapeHtml(rel.title)}</span>
          </div>
          <span class="relevance-date-pill">Verified ${escapeHtml(rel.verifiedDate)} UTC</span>
        </div>
        <p class="macro-trends-teaser">${escapeHtml(rel.verdict)}</p>
      </div>
      <span class="click-hint">Click for publishing trends, top scholars & outcomes &rarr;</span>
    </div>
  `;
}

// Render Article Tile with Red Notice for Non-Peer-Reviewed items
function renderArticleTile(item) {
  let badgeHtml = '';
  if (item.isPeerReviewed === false) {
    badgeHtml = `<span class="badge-not-peer-reviewed">⚠️ Not Peer-Reviewed</span>`;
  } else if (item.isRecommended) {
    badgeHtml = `<span class="badge-recommended">★ Foundational / High-Impact</span>`;
  }

  const noticeHtml = (item.isPeerReviewed === false)
    ? `<div class="article-notice-red">⚠️ Not Peer-Reviewed: ${escapeHtml(item.publicationType || 'Industry/University Report')}</div>`
    : '';

  const levelHtml = item.levelOfAnalysis
    ? `<span class="tag-level">${escapeHtml(item.levelOfAnalysis)}</span>`
    : '';

  return `
    <div class="article-tile" data-item-id="${escapeHtml(item.id)}">
      <div class="article-tile-header">
        <h4 class="article-title">${escapeHtml(item.title)}</h4>
        ${badgeHtml}
      </div>
      <div class="article-authors">${escapeHtml(item.authors || '')}</div>
      ${noticeHtml}
      <p class="article-teaser">${escapeHtml(item.teaser)}</p>
      <div class="article-footer">
        <div class="tags-list">
          ${levelHtml}
          ${item.tags.map(t => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}
        </div>
        <a href="${escapeHtml(item.paperUrl)}" class="tile-link-out" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">
          View Publication / Document &nearr;
        </a>
      </div>
    </div>
  `;
}

// Render Tools Tab
function renderToolsTab(data) {
  let html = '';
  const tools = data.tools || [];

  const showMacro = data.macroTrends && (selectedToolFilter === 'all' || selectedToolFilter === 'genai') && (!currentSearch || 'macro trends hybrid genai toolchain'.includes(currentSearch));
  const showRel = data.topicRelevance && (selectedToolFilter === 'all' || selectedToolFilter === 'genai') && (!currentSearch || 'relevance today publishing trends researchers future outcomes worth'.includes(currentSearch));
  if (showMacro || showRel) {
    html += '<div class="hero-insights-grid">';
    if (showMacro) html += renderMacroTrendsCard(data.macroTrends);
    if (showRel) html += renderRelevanceTodayCard(data.topicRelevance);
    html += '</div>';
  }

  const filteredTools = tools.filter(t => {
    if (selectedToolFilter === 'genai' && !t.isGenAI) return false;
    if (selectedToolFilter !== 'all' && selectedToolFilter !== 'genai' && !(t.topicAlignment || []).includes(selectedToolFilter)) {
      return false;
    }
    if (!currentSearch) return true;
    const haystack = [
      t.name,
      t.category,
      ...(t.topicAlignment || []),
      ...(t.tags || []),
      t.whyUsed,
      t.whereItHelps,
      t.topicFeatures,
      t.howResearchersUse,
      t.isGenAI ? 'genai generative ai' : ''
    ].join(' ').toLowerCase();
    return haystack.includes(currentSearch);
  });

  if (filteredTools.length === 0) {
    html += '<div style="text-align:center; padding: 3rem 1rem; color: #7d968b;">No research tools match your search or filter.</div>';
    contentContainer.innerHTML = html;
    attachCardListeners(data);
    return;
  }

  const sections = [];
  const genaiTools = filteredTools.filter(t => t.isGenAI);
  const nonGenaiTools = filteredTools.filter(t => !t.isGenAI);

  if (genaiTools.length > 0) {
    const genaiHeading = (selectedToolFilter !== 'all' && selectedToolFilter !== 'genai')
      ? `GenAI Research Accelerators for ${selectedToolFilter}`
      : 'GenAI Tools & Research Accelerators (Methodological Advantage)';
    sections.push({ heading: genaiHeading, items: genaiTools });
  }

  if (selectedToolFilter !== 'all' && selectedToolFilter !== 'genai') {
    if (nonGenaiTools.length > 0) {
      sections.push({
        heading: `${selectedToolFilter} — Empirical & Modeling Toolchains`,
        items: nonGenaiTools
      });
    }
  } else {
    TOOL_TOPICS.forEach(topic => {
      const topicTools = nonGenaiTools.filter(t => (t.topicAlignment || [])[0] === topic);
      if (topicTools.length > 0) {
        sections.push({
          heading: `${topic} — Empirical & Modeling Toolchains`,
          items: topicTools
        });
      }
    });
  }

  const forceExpanded = currentSearch.length > 0;
  sections.forEach((sec, idx) => {
    const innerHtml = `<div class="articles-stack">${sec.items.map(tool => renderToolTile(tool)).join('')}</div>`;
    html += renderCollapsibleSection(`tool-group-${idx}`, sec.heading, sec.items.length, innerHtml, idx, forceExpanded);
  });

  contentContainer.innerHTML = html;
  attachCardListeners(data);
  attachCollapsibleListeners();
}

// Shared Collapsible Group Builder (First 3 groups expanded, 4th+ collapsed by default)
function renderCollapsibleSection(sectionId, title, count, innerHtml, groupIndex, forceExpanded = false) {
  const isCollapsed = !forceExpanded && groupIndex >= 3;
  const chevron = isCollapsed ? '▸' : '▾';
  const hintText = isCollapsed ? 'Expand group' : 'Collapse group';
  return `
    <section class="year-section" id="${escapeHtml(sectionId)}">
      <button class="group-header-btn" type="button" aria-expanded="${!isCollapsed}" data-group-target="${escapeHtml(sectionId)}-body" data-group-count="${count}">
        <span class="group-header-left">
          <span class="group-chevron">${chevron}</span>
          <span class="group-header-title">${escapeHtml(title)}</span>
          <span class="year-count-badge">${count}</span>
        </span>
        <span class="group-toggle-hint">${hintText}</span>
      </button>
      <div class="group-body ${isCollapsed ? 'collapsed' : ''}" id="${escapeHtml(sectionId)}-body">
        ${innerHtml}
      </div>
    </section>
  `;
}

function attachCollapsibleListeners() {
  contentContainer.querySelectorAll('.group-header-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-group-target');
      const body = document.getElementById(targetId);
      if (!body) return;
      const nowCollapsed = body.classList.toggle('collapsed');
      btn.setAttribute('aria-expanded', String(!nowCollapsed));
      const chev = btn.querySelector('.group-chevron');
      const hint = btn.querySelector('.group-toggle-hint');
      if (chev) chev.textContent = nowCollapsed ? '▸' : '▾';
      if (hint) hint.textContent = nowCollapsed ? 'Expand group' : 'Collapse group';
    });
  });
}

// Render Individual Research Tool Tile
function renderToolTile(tool) {
  let badgeHtml = '';
  if (tool.isGenAI) {
    badgeHtml = '<span class="badge-genai">✦ GenAI Advantage</span>';
  } else if (tool.isRecommended) {
    badgeHtml = '<span class="badge-recommended">★ Standard Research Tool</span>';
  }

  const topicPills = (tool.topicAlignment || [])
    .map(topic => `<span class="tag-level">${escapeHtml(topic)}</span>`)
    .join('');

  return `
    <div class="article-tile" data-item-id="${escapeHtml(tool.id)}">
      <div class="article-tile-header">
        <h4 class="article-title">${escapeHtml(tool.name)}</h4>
        ${badgeHtml}
      </div>
      <div class="article-authors">${escapeHtml(tool.category)}</div>
      <p class="article-teaser">${escapeHtml(tool.whyUsed)}</p>
      <p class="tool-preview-line"><strong>Where it helps:</strong> ${escapeHtml(tool.whereItHelps)}</p>
      <div class="article-footer">
        <div class="tags-list">
          ${topicPills}
          ${tool.tags.map(t => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}
        </div>
        <a href="${escapeHtml(tool.toolUrl)}" class="tile-link-out" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">
          Open Tool Portal &nearr;
        </a>
      </div>
    </div>
  `;
}

// Attach Event Listeners
function attachCardListeners(data) {
  const macroCard = contentContainer.querySelector('[data-action="macro-trends"]');
  if (macroCard && data.macroTrends) {
    macroCard.addEventListener('click', () => {
      openMacroTrendsModal(data.macroTrends);
    });
  }

  const relCard = contentContainer.querySelector('[data-action="topic-relevance"]');
  if (relCard && data.topicRelevance) {
    relCard.addEventListener('click', () => {
      openRelevanceModal(data.topicRelevance);
    });
  }

  const tiles = contentContainer.querySelectorAll('.article-tile');
  tiles.forEach(tile => {
    tile.addEventListener('click', () => {
      const id = tile.getAttribute('data-item-id');
      if (currentTab === 'research-tools') {
        const tool = (data.tools || []).find(t => t.id === id);
        if (tool) openToolModal(tool);
      } else {
        const item = (data.papers || []).find(p => p.id === id);
        if (item) openPaperModal(item);
      }
    });
  });
}

// Helper: Format label: detail list item
function formatLabeledPointHtml(pt) {
  const idx = pt.indexOf(': ');
  if (idx > 0 && idx < 65) {
    return `<li class="modal-group-item"><strong>${escapeHtml(pt.slice(0, idx))}:</strong> ${escapeHtml(pt.slice(idx + 2))}</li>`;
  }
  return `<li class="modal-group-item">${escapeHtml(pt)}</li>`;
}

// Helper: Render a Group Card in Modal
function renderModalGroupCard(title, points, badgeLabel = '', accentClass = 'accent-green') {
  const badge = badgeLabel ? `<span class="modal-group-badge">${escapeHtml(badgeLabel)}</span>` : '';
  return `
    <div class="modal-group-card ${accentClass}">
      <div class="modal-group-title">
        <span>${escapeHtml(title)}</span>
        ${badge}
      </div>
      <ul class="modal-group-list">
        ${(points || []).map(pt => formatLabeledPointHtml(pt)).join('')}
      </ul>
    </div>
  `;
}

// Helper: Render Vertical Textual Architecture Diagram (Zero Horizontal Scroll)
function renderVerticalArchDiagram(title, stages) {
  if (!Array.isArray(stages) || stages.length === 0) return '';
  const nodesHtml = stages.map((st, idx) => {
    const arrow = idx < stages.length - 1 ? '<div class="arch-arrow" aria-hidden="true">&darr;</div>' : '';
    return `
      <div class="arch-node">
        <div class="arch-node-stage">${escapeHtml(st.stage)}</div>
        <div class="arch-node-detail">${escapeHtml(st.detail)}</div>
      </div>
      ${arrow}
    `;
  }).join('');

  return `
    <div class="modal-group-card accent-green">
      <div class="modal-group-title">
        <span>${escapeHtml(title)}</span>
        <span class="modal-group-badge">Vertical Architecture Flow</span>
      </div>
      <div class="vertical-arch-diagram">${nodesHtml}</div>
    </div>
  `;
}

// Open Macro Trends Modal (Grouped 5-point sections, vertical scroll)
function openMacroTrendsModal(trends) {
  resetModalContainers();
  modalTitle.textContent = trends.title;
  modalMeta.textContent = `Horizon: ${trends.timeframe}`;

  modalWarningBox.classList.remove('genai-advantage-box');
  modalWarningBox.style.display = 'block';
  modalWarningBox.textContent = trends.disclaimer;

  if (Array.isArray(trends.groups) && trends.groups.length > 0 && modalLearningBody) {
    modalPointsList.style.display = 'none';
    modalLearningBody.innerHTML = trends.groups.map(grp =>
      renderModalGroupCard(grp.groupTitle, grp.points, `${(grp.points || []).length} Key Shifts`, 'accent-green')
    ).join('');
    modalLearningBody.style.display = 'flex';
  } else {
    modalPointsList.className = 'modal-points-list';
    modalPointsList.innerHTML = (trends.points || []).map(pt => `
      <li class="modal-point-item">${escapeHtml(pt)}</li>
    `).join('');
  }

  modalPaperLink.style.display = 'none';
  if (modalFooter) modalFooter.style.display = 'none';
  modalOverlay.classList.add('active');
}

// Open Topic Relevance Today Modal (Grouped 5-point sections, zero horizontal scroll)
function openRelevanceModal(rel) {
  resetModalContainers();
  modalTitle.textContent = rel.title;
  modalMeta.textContent = `Verified UTC: ${rel.verifiedUtc} • Time Source: ${rel.timeServer}`;

  modalWarningBox.classList.add('genai-advantage-box');
  modalWarningBox.style.display = 'block';
  modalWarningBox.textContent = `🕒 Time-Server Verified Assessment (${rel.verifiedDate}): ${rel.verdict}`;

  if (Array.isArray(rel.groups) && rel.groups.length > 0 && modalLearningBody) {
    modalPointsList.style.display = 'none';
    modalLearningBody.innerHTML = rel.groups.map(grp =>
      renderModalGroupCard(grp.groupTitle, grp.points, `${(grp.points || []).length} Insights`, 'accent-amber')
    ).join('');
    modalLearningBody.style.display = 'flex';
  } else {
    const qaItems = [
      { q: 'Is This Topic Worth Looking Into?', a: rel.worthLookingInto },
      { q: 'What Are the Publishing Trends?', a: rel.publishingTrends },
      { q: 'Who Are the Top / Leading Researchers?', a: rel.topResearchers },
      { q: 'What Is the Future Trend of This Topic?', a: rel.futureTrend },
      { q: 'Does This Topic Remain Relevant for Researchers to Pursue (and Caveats)?', a: rel.researcherRelevance },
      { q: 'What Are the Most Potential / Critical / Core Outcomes?', a: rel.coreOutcomes }
    ];

    modalPointsList.className = 'relevance-qa-list';
    modalPointsList.innerHTML = qaItems.map(item => `
      <li class="relevance-qa-item">
        <div class="relevance-qa-label">${escapeHtml(item.q)}</div>
        <div class="relevance-qa-answer">${escapeHtml(item.a)}</div>
      </li>
    `).join('');
  }

  modalPaperLink.style.display = 'none';
  if (modalFooter) modalFooter.style.display = 'none';
  modalOverlay.classList.add('active');
}

// Open Paper Modal (Grouped Quick-Read Sections + Vertical Architecture Flow)
function openPaperModal(item) {
  resetModalContainers();
  modalTitle.textContent = item.title;
  modalMeta.textContent = `${item.year} • ${item.authors || ''} • Level: ${item.levelOfAnalysis || 'General'}`;

  modalWarningBox.classList.remove('genai-advantage-box');
  if (item.isPeerReviewed === false) {
    modalWarningBox.style.display = 'block';
    modalWarningBox.textContent = `⚠️ Non-Peer-Reviewed Material: This publication is a credible ${item.publicationType || 'industry white paper or university research report'}. It has not undergone formal academic peer review.`;
  } else {
    modalWarningBox.style.display = 'none';
  }

  const mg = item.modalGroups;
  if (mg && modalLearningBody) {
    modalPointsList.style.display = 'none';
    const conceptsChips = (mg.importantConcepts || []).map(c => `<span class="construct-pill">${escapeHtml(c)}</span>`).join('');
    modalLearningBody.innerHTML = `
      ${renderModalGroupCard('1. Core Objective & Research Question', mg.objective || [], 'Objective', 'accent-green')}
      ${renderModalGroupCard('2. Key Outcomes & Empirical Findings', mg.outcomes || [], 'Outcomes', 'accent-green')}
      <div class="modal-group-card accent-amber">
        <div class="modal-group-title">
          <span>3. Important Concepts Used</span>
          <span class="modal-group-badge">${(mg.importantConcepts || []).length} Concepts</span>
        </div>
        <div class="learning-constructs-row">${conceptsChips}</div>
      </div>
      ${renderVerticalArchDiagram('4. Core Architecture & Research Design', mg.architectureFlow || [])}
      ${renderModalGroupCard('5. Future Scope of Research', mg.futureScope || [], 'Research Agenda', 'accent-amber')}
      <div class="why-important-box">
        <strong>6. Why Read &amp; Learn This Paper</strong>
        ${escapeHtml(mg.whyImportant || '')}
      </div>
    `;
    modalLearningBody.style.display = 'flex';
  } else {
    modalPointsList.className = 'modal-points-list';
    modalPointsList.innerHTML = item.summaryPoints.map(pt => {
      const parts = pt.split(': ');
      if (parts.length > 1) {
        return `<li class="modal-point-item"><strong>${escapeHtml(parts[0])}:</strong> ${escapeHtml(parts.slice(1).join(': '))}</li>`;
      }
      return `<li class="modal-point-item">${escapeHtml(pt)}</li>`;
    }).join('');
  }

  if (item.paperUrl) {
    modalPaperLink.style.display = 'inline-flex';
    modalPaperLink.href = item.paperUrl;
    modalPaperLink.textContent = 'Read Original Publication / Document ↗';
  } else {
    modalPaperLink.style.display = 'none';
  }

  modalOverlay.classList.add('active');
}

// Open Research Tool Modal
function openToolModal(tool) {
  resetModalContainers();
  modalTitle.textContent = tool.name;
  modalMeta.textContent = `${tool.category} • Domains: ${(tool.topicAlignment || []).join(' / ')}`;

  if (tool.isGenAI) {
    modalWarningBox.classList.add('genai-advantage-box');
    modalWarningBox.style.display = 'block';
    modalWarningBox.textContent = '✦ GenAI Research Accelerator: Used by professors, postdocs, and PhD scholars alongside human verification to accelerate synthesis, coding, and empirical modeling.';
  } else {
    modalWarningBox.classList.remove('genai-advantage-box');
    modalWarningBox.style.display = 'none';
  }

  const mg = tool.modalGroups;
  if (mg && modalLearningBody) {
    modalPointsList.style.display = 'none';
    modalLearningBody.innerHTML = `
      ${renderModalGroupCard('1. Why Researchers Use This Tool & Where It Helps', [...(mg.whyUsedPoints || []), ...(mg.whereItHelpsPoints || [])], 'Core Utility', 'accent-green')}
      ${renderVerticalArchDiagram('2. Scholarly Workflow Architecture', mg.workflowArchitecture || [])}
      ${renderModalGroupCard('3. Features & Topic Leverage', mg.topicLeveragePoints || [], 'Domain Fit', 'accent-amber')}
      ${renderModalGroupCard('4. Methodological Rigor & Guardrails', mg.limitationsAndFuture || [], 'Best Practices', 'accent-amber')}
    `;
    modalLearningBody.style.display = 'flex';
  } else {
    const points = [
      { label: 'Why It Is Used', value: tool.whyUsed },
      { label: 'Where It Helps', value: tool.whereItHelps },
      { label: 'Features Connected to the Topic', value: tool.topicFeatures },
      { label: 'How Researchers Use It', value: tool.howResearchersUse }
    ];

    modalPointsList.className = 'modal-points-list';
    modalPointsList.innerHTML = points.map(pt => `
      <li class="modal-point-item"><strong>${escapeHtml(pt.label)}:</strong> ${escapeHtml(pt.value)}</li>
    `).join('');
  }

  if (tool.toolUrl) {
    modalPaperLink.style.display = 'inline-flex';
    modalPaperLink.href = tool.toolUrl;
    modalPaperLink.textContent = 'Open Official Tool Portal ↗';
  } else {
    modalPaperLink.style.display = 'none';
  }

  modalOverlay.classList.add('active');
}

// ==========================================
// Global Tab 2: Definitions, Quick Read & Learning
// ==========================================

async function loadLearningTopic(topicId) {
  contentContainer.innerHTML = '<div style="text-align:center; padding: 3rem; color: #7d968b;">Loading quick-read concepts...</div>';

  try {
    if (!cache[`learning:${topicId}`]) {
      const response = await fetch(LEARNING_TOPICS[topicId].file);
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      cache[`learning:${topicId}`] = await response.json();
    }
    if (!cache['learning:common']) {
      const commonRes = await fetch(COMMON_CONCEPTS_FILE);
      if (!commonRes.ok) throw new Error(`HTTP error ${commonRes.status}`);
      cache['learning:common'] = await commonRes.json();
    }

    selectedLearningFilter = 'all';
    renderLearningFilterPills();
    renderLearningTab();
  } catch (error) {
    console.error('Failed to load learning data:', error);
    contentContainer.innerHTML = `
      <div style="text-align:center; padding: 3rem; color: #f69494; border: 1px solid rgba(224, 102, 102, 0.3); border-radius: 12px; background: rgba(224, 102, 102, 0.08);">
        <p style="font-weight: 600; margin-bottom: 0.5rem;">Failed to load learning concepts.</p>
        <p style="font-size: 0.85rem; color: #b5c7bf;">Please verify data files in <code>./data/learning/</code> or check network status.</p>
      </div>
    `;
  }
}

function getMergedLearningConcepts(topicId) {
  const topicData = cache[`learning:${topicId}`];
  const commonData = cache['learning:common'];
  const topicConcepts = (topicData && topicData.concepts) ? topicData.concepts : [];
  const commonConcepts = (commonData && commonData.concepts) ? commonData.concepts : [];
  return [...topicConcepts, ...commonConcepts];
}

function renderLearningFilterPills() {
  if (!yearFilterBar) return;
  const allConcepts = getMergedLearningConcepts(currentLearningTopic);

  const crossTopicCount = allConcepts.filter(c => c.isCrossTopic).length;
  const classicCount = allConcepts.filter(c => (c.era || '').toLowerCase().includes('foundational')).length;
  const modernCount = allConcepts.filter(c => !(c.era || '').toLowerCase().includes('foundational')).length;
  const canonCount = allConcepts.filter(c => c.isCoreCanon).length;

  const filters = [
    { key: 'all', label: `All Concepts (${allConcepts.length})` },
    { key: 'cross-topic', label: `Cross-Topic / Common (${crossTopicCount})` },
    { key: 'foundational', label: `Foundational Classics (${classicCount})` },
    { key: 'modern', label: `Modern AI / Implementation (${modernCount})` },
    { key: 'canon', label: `★ Core Canon (${canonCount})` }
  ];

  yearFilterBar.innerHTML = filters.map(f => `
    <button class="year-pill ${selectedLearningFilter === f.key ? 'active' : ''}" data-learning-filter="${f.key}" type="button">
      ${escapeHtml(f.label)}
    </button>
  `).join('');

  yearFilterBar.querySelectorAll('.year-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      selectedLearningFilter = pill.getAttribute('data-learning-filter');
      yearFilterBar.querySelectorAll('.year-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderLearningTab();
    });
  });
}

function renderLearningTab() {
  const topicData = cache[`learning:${currentLearningTopic}`];
  if (!topicData) return;

  const allConcepts = getMergedLearningConcepts(currentLearningTopic);
  const filtered = allConcepts.filter(c => {
    if (selectedLearningFilter === 'cross-topic' && !c.isCrossTopic) return false;
    if (selectedLearningFilter === 'foundational' && !(c.era || '').toLowerCase().includes('foundational')) return false;
    if (selectedLearningFilter === 'modern' && (c.era || '').toLowerCase().includes('foundational')) return false;
    if (selectedLearningFilter === 'canon' && !c.isCoreCanon) return false;

    if (!currentSearch) return true;
    const haystack = [
      c.name,
      c.origin,
      c.era,
      c.groupTitle || '',
      c.levelOfAnalysis,
      c.shortSummary,
      c.whatItDoes,
      c.usedToday,
      c.memoryHook,
      ...(c.tags || []),
      ...(c.keyConstructs || []),
      ...(c.definitionAndMechanism || []),
      ...(c.whereUsedToday || []),
      ...(c.empiricalHighlights || []),
      ...(c.pitfallsAndLimits || []),
      ...(c.relatedPapers || []).map(p => `${p.title} ${p.authors} ${p.year}`)
    ].join(' ').toLowerCase();
    return haystack.includes(currentSearch);
  });

  if (filtered.length === 0) {
    contentContainer.innerHTML = '<div style="text-align:center; padding: 3rem 1rem; color: #7d968b;">No concepts or frameworks match your search or filter.</div>';
    return;
  }

  // Group concepts by groupTitle preserving insertion order (>=4 groups -> first 3 expanded, 4th+ collapsed)
  const groupNames = [...new Set(filtered.map(c => c.groupTitle || `${topicData.tabTitle} — Sub-Concepts`))];
  const forceExpanded = currentSearch.length > 0;
  let html = '';

  groupNames.forEach((groupName, idx) => {
    const groupItems = filtered.filter(c => (c.groupTitle || `${topicData.tabTitle} — Sub-Concepts`) === groupName);
    const innerHtml = `<div class="articles-stack">${groupItems.map(concept => renderConceptTile(concept)).join('')}</div>`;
    html += renderCollapsibleSection(`learning-group-${idx}`, groupName, groupItems.length, innerHtml, idx, forceExpanded);
  });

  contentContainer.innerHTML = html;
  attachCollapsibleListeners();

  contentContainer.querySelectorAll('.concept-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      const id = tile.getAttribute('data-concept-id');
      const concept = allConcepts.find(c => c.id === id);
      if (concept) openConceptModal(concept);
    });
  });
}

function renderConceptTile(concept) {
  const badgeHtml = concept.isCrossTopic
    ? '<span class="badge-cross-topic">⇄ Cross-Topic / Common</span>'
    : (concept.isCoreCanon ? '<span class="badge-recommended">★ Core Canon</span>' : '');

  const levelHtml = concept.levelOfAnalysis
    ? `<span class="tag-level">${escapeHtml(concept.levelOfAnalysis)}</span>`
    : '';

  const paperCount = (concept.relatedPapers || []).length;

  return `
    <div class="article-tile concept-tile" data-concept-id="${escapeHtml(concept.id)}">
      <div class="article-tile-header">
        <h4 class="article-title">${escapeHtml(concept.name)}</h4>
        ${badgeHtml}
      </div>
      <div class="article-authors">${escapeHtml(concept.origin)} • ${escapeHtml(concept.era || '')}</div>
      <p class="article-teaser">${escapeHtml(concept.shortSummary)}</p>
      <div class="article-footer">
        <div class="tags-list">
          ${levelHtml}
          ${(concept.tags || []).map(t => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}
        </div>
        <span class="concept-paper-count">Quick Read &amp; ${paperCount} ${paperCount === 1 ? 'Paper' : 'Papers'} &rarr;</span>
      </div>
    </div>
  `;
}

function resetModalContainers() {
  if (modalLearningBody) {
    modalLearningBody.style.display = 'none';
    modalLearningBody.innerHTML = '';
  }
  if (modalPointsList) {
    modalPointsList.style.display = 'flex';
  }
  if (modalFooter) {
    modalFooter.style.display = 'flex';
  }
}

function openConceptModal(concept) {
  resetModalContainers();
  modalTitle.textContent = concept.name;
  modalMeta.textContent = `${concept.origin} • ${concept.era || ''} • Level: ${concept.levelOfAnalysis || 'General'}`;

  modalWarningBox.style.display = 'none';
  modalWarningBox.classList.remove('genai-advantage-box');

  if (modalPointsList) modalPointsList.style.display = 'none';
  if (modalFooter) modalFooter.style.display = 'none';

  const constructsHtml = (concept.keyConstructs || [])
    .map(k => `<span class="construct-pill">${escapeHtml(k)}</span>`)
    .join('');

  const papersHtml = (concept.relatedPapers || []).map(p => `
    <a class="modal-paper-row" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">
      <div class="modal-paper-row-info">
        <span class="modal-paper-row-title">${escapeHtml(p.title)}</span>
        <span class="modal-paper-row-meta">${escapeHtml(String(p.year))} • ${escapeHtml(p.authors)}</span>
      </div>
      <span class="modal-paper-row-cta">Open &nearr;</span>
    </a>
  `).join('');

  if (modalLearningBody) {
    const defGroup = Array.isArray(concept.definitionAndMechanism) && concept.definitionAndMechanism.length > 0
      ? renderModalGroupCard('1. Core Definition, Theory & How It Works', concept.definitionAndMechanism, 'Core Theory', 'accent-green')
      : `<div class="learning-section-card"><h4>What This Framework / Concept Does</h4><p>${escapeHtml(concept.whatItDoes)}</p></div>`;

    const archDiagram = Array.isArray(concept.architectureFlow) && concept.architectureFlow.length > 0
      ? renderVerticalArchDiagram('2. Conceptual Architecture & Structural Flow', concept.architectureFlow)
      : '';

    const usedGroup = Array.isArray(concept.whereUsedToday) && concept.whereUsedToday.length > 0
      ? renderModalGroupCard('3. Where It Is Used Today & Organizational Practice', concept.whereUsedToday, 'Active Use', 'accent-green')
      : `<div class="learning-section-card"><h4>Where It Is Used Today &amp; Practical Use</h4><p>${escapeHtml(concept.usedToday)}</p></div>`;

    const empGroup = Array.isArray(concept.empiricalHighlights) && concept.empiricalHighlights.length > 0
      ? renderModalGroupCard('4. Empirical Evidence & Landmark Findings', concept.empiricalHighlights, 'Evidence', 'accent-amber')
      : '';

    const pitfallGroup = Array.isArray(concept.pitfallsAndLimits) && concept.pitfallsAndLimits.length > 0
      ? renderModalGroupCard('5. When to Use, Pitfalls & Reviewer Traps', concept.pitfallsAndLimits, 'Guardrails', 'accent-amber')
      : `<div class="learning-section-card"><h4>When to Use &amp; Common Pitfalls</h4><p>${escapeHtml(concept.whenToUseAndLimits)}</p></div>`;

    modalLearningBody.innerHTML = `
      <div class="learning-modal-hook">
        <strong>Memory Hook:</strong> ${escapeHtml(concept.memoryHook)}
      </div>

      <div class="learning-constructs-wrap">
        <div class="learning-section-label">Key Constructs to Remember</div>
        <div class="learning-constructs-row">${constructsHtml}</div>
      </div>

      ${defGroup}
      ${archDiagram}
      ${usedGroup}
      ${empGroup}
      ${pitfallGroup}

      <div class="learning-constructs-wrap">
        <div class="learning-section-label">Related Canonical &amp; Recent Papers (Opens in New Tab)</div>
        <div class="modal-related-papers">${papersHtml}</div>
      </div>
    `;
    modalLearningBody.style.display = 'flex';
  }

  modalOverlay.classList.add('active');
}

// Close Modal
function closeModal() {
  modalOverlay.classList.remove('active');
}

// Utility: Escape HTML
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
