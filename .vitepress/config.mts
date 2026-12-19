import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type DefaultTheme } from 'vitepress';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_DIR = path.resolve(__dirname, '../src');
const TOPICS_DIR = path.join(SRC_DIR, 'topics');

function readTitle(filePath: string, fallback: string): string {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const match = content.match(/^#\s+(.+)$/m);
    return match ? match[1].trim() : fallback;
  } catch {
    return fallback;
  }
}

function formatSlug(name: string): string {
  return name
    .replace(/^\d+_/, '')
    .replace(/\.md$/, '')
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function buildDynamicSidebar(): DefaultTheme.SidebarItem[] {
  if (!fs.existsSync(TOPICS_DIR)) return [];

  const folders = fs
    .readdirSync(TOPICS_DIR)
    .filter(name => fs.statSync(path.join(TOPICS_DIR, name)).isDirectory())
    .sort();

  const items: DefaultTheme.SidebarItem[] = [
    { text: 'Table of Contents', link: '/' }
  ];

  for (const folder of folders) {
    const folderPath = path.join(TOPICS_DIR, folder);
    const files = fs
      .readdirSync(folderPath)
      .filter(f => f.endsWith('.md'))
      .sort();

    const indexPath = path.join(folderPath, '01_index.md');
    const groupTitle = readTitle(indexPath, formatSlug(folder));

    const subItems: DefaultTheme.SidebarItem[] = files.map(file => {
      const fullPath = path.join(folderPath, file);
      const label = file === '01_index.md' ? 'Overview & Trends' : readTitle(fullPath, formatSlug(file));
      const link = `/topics/${folder}/${file.replace(/\.md$/, '')}`;
      return { text: label, link };
    });

    items.push({
      text: groupTitle,
      collapsed: true,
      items: subItems
    });
  }

  return items;
}

export default defineConfig({
  title: 'Strategic Technology Management & Adaptation',
  description: 'Permanent topic-based knowledge library covering technology adoption, socio-technical frameworks, systems innovation, human-AI organizing, agentic AI, AI governance, and scholarly toolchains.',
  srcDir: 'src',
  base: '/mgmt-tech-research/',
  rewrites: {
    '01_index.md': 'index.md'
  },
  appearance: 'dark',
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Table of Contents', link: '/' },
      { text: 'Topics', link: '/topics/01_adoption/01_index' }
    ],
    sidebar: buildDynamicSidebar(),
    search: {
      provider: 'local'
    },
    outline: {
      level: [2, 3],
      label: 'On this page'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/nishanth-rd/mgmt-tech-research' }
    ],
    footer: {
      message: 'Curated permanent research library — MIT (code) / CC-BY-4.0 (content).'
    }
  }
});
