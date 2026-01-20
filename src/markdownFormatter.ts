import { TabInfo } from './types';

export function formatTabsAsMarkdown(tabs: TabInfo[]): string {
  if (tabs.length === 0) {
    return 'No tabs found';
  }

  const tabList = tabs
    .map(tab => {
      const cleanedTitle = cleanNotionTitle(tab.title || tab.url, tab.url);
      const escapedTitle = escapeMarkdown(cleanedTitle);
      return `- [${escapedTitle}](${tab.url})`;
    })
    .join('\n');

  return tabList;
}

function cleanNotionTitle(title: string, url: string): string {
  if (!url.includes('www.notion.so')) {
    return title;
  }

  return title.replace(/^\(\d+\+?\)\s+/, '');
}

function escapeMarkdown(text: string): string {
  return text.replace(/[[\]\\*]/g, '\\$&');
}
