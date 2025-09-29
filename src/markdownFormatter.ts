import { TabInfo } from './types';

export function formatTabsAsMarkdown(tabs: TabInfo[]): string {
  if (tabs.length === 0) {
    return 'No tabs found';
  }

  const tabList = tabs
    .map(tab => {
      const escapedTitle = escapeMarkdown(tab.title || tab.url);
      return `- [${escapedTitle}](${tab.url})`;
    })
    .join('\n');

  return tabList;
}

function escapeMarkdown(text: string): string {
  return text.replace(/[[\]\\*]/g, '\\$&');
}
