// Bundle all functionality into a single file for Chrome extension

// Types
interface TabInfo {
  title: string;
  url: string;
}

// Tab extractor functionality
function extractTabsFromCurrentWindow(): Promise<TabInfo[]> {
  return new Promise((resolve, reject) => {
    chrome.tabs.query({ currentWindow: true }, (tabs: chrome.tabs.Tab[]) => {
      if (chrome.runtime.lastError) {
        reject(
          new Error(
            `Failed to extract tabs: ${chrome.runtime.lastError.message}`
          )
        );
        return;
      }

      const tabInfos: TabInfo[] = tabs
        .filter(tab => {
          // Filter out chrome:// and other internal URLs
          const url = tab.url || '';
          return (
            !url.startsWith('chrome://') &&
            !url.startsWith('chrome-extension://')
          );
        })
        .map(tab => ({
          title: tab.title || tab.url || '',
          url: tab.url || '',
        }));

      resolve(tabInfos);
    });
  });
}

// Markdown formatter functionality
function formatTabsAsMarkdown(tabs: TabInfo[]): string {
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

// Background script functionality
function initializeExtension(): void {
  // Set up context menu when extension is installed
  chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
      id: 'export-tabs-markdown',
      title: 'Export tabs as markdown',
      contexts: ['action'],
    });
  });

  // Handle context menu clicks
  chrome.contextMenus.onClicked.addListener(async info => {
    if (info.menuItemId === 'export-tabs-markdown') {
      await handleExportTabs();
    }
  });

  // Handle keyboard shortcuts
  chrome.commands.onCommand.addListener(async command => {
    if (command === 'export-tabs') {
      await handleExportTabs();
    }
  });
}

async function handleExportTabs(): Promise<void> {
  try {
    // Extract tabs from current window
    const tabs = await extractTabsFromCurrentWindow();

    // Format as markdown
    const markdown = formatTabsAsMarkdown(tabs);

    // Copy to clipboard
    await copyToClipboard(markdown);

    console.log('Successfully exported tabs to clipboard');
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';
    console.error('Failed to export tabs:', errorMessage);
  }
}

async function copyToClipboard(text: string): Promise<void> {
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      throw new Error('Clipboard API not available');
    }
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';
    console.error('Failed to copy to clipboard:', errorMessage);
    throw error;
  }
}

// Initialize the extension
initializeExtension();
