import { TabInfo, MarkdownOptions } from './types';

export function formatTabsAsMarkdown(
  tabs: TabInfo[],
  options: MarkdownOptions = {}
): string {
  const { includeDate = false, title = 'Browser Tabs' } = options;

  let header = `# ${title}`;
  if (includeDate) {
    const today = new Date().toISOString().split('T')[0];
    header = `# ${title} - ${today}`;
  }

  if (tabs.length === 0) {
    return `${header}\n\nNo tabs found`;
  }

  const tabList = tabs
    .map(tab => {
      const escapedTitle = escapeMarkdown(tab.title || tab.url);
      return `- [${escapedTitle}](${tab.url})`;
    })
    .join('\n');

  return `${header}\n\n${tabList}`;
}

function escapeMarkdown(text: string): string {
  return text.replace(/[[\]\\*]/g, '\\$&');
}
