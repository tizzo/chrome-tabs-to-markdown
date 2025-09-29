import { extractTabsFromCurrentWindow } from './tabExtractor';
import { formatTabsAsMarkdown } from './markdownFormatter';

export function initializeExtension(): void {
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

export async function handleExportTabs(): Promise<void> {
  try {
    // Extract tabs from current window
    const tabs = await extractTabsFromCurrentWindow();

    // Format as markdown with date
    const markdown = formatTabsAsMarkdown(tabs, { includeDate: true });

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
