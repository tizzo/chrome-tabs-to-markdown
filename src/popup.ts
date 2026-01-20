import { formatTabsAsMarkdown } from './markdownFormatter';
import { TabInfo } from './types';

let currentMarkdown = '';
let currentTabInfos: TabInfo[] = [];

document.addEventListener('DOMContentLoaded', async () => {
  const exportButton = document.getElementById('export') as HTMLButtonElement;
  const copyButton = document.getElementById('copy') as HTMLButtonElement;
  const obsidianBtn = document.getElementById('obsidianBtn') as HTMLButtonElement;
  const vaultNameInput = document.getElementById('vaultName') as HTMLInputElement;
  const output = document.getElementById('output') as HTMLDivElement;
  const status = document.getElementById('status') as HTMLDivElement;

  chrome.storage.sync.get(['obsidianVault'], (result) => {
    if (result.obsidianVault) {
      vaultNameInput.value = result.obsidianVault;
    }
  });

  vaultNameInput.addEventListener('change', () => {
    const vaultName = vaultNameInput.value.trim();
    chrome.storage.sync.set({ obsidianVault: vaultName });
  });

  exportButton.addEventListener('click', async () => {
    try {
      status.textContent = 'Exporting tabs...';

      const tabs = await chrome.tabs.query({ currentWindow: true });

      const tabInfos: TabInfo[] = tabs
        .filter(tab => {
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

      currentTabInfos = tabInfos;

      currentMarkdown = formatTabsAsMarkdown(tabInfos);

      output.textContent = currentMarkdown;
      status.textContent = `Exported ${tabInfos.length} tabs`;

      copyButton.disabled = false;
      obsidianBtn.disabled = false;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      status.textContent = 'Error: ' + errorMessage;
      console.error('Export failed:', error);
    }
  });

  copyButton.addEventListener('click', async () => {
    if (!currentMarkdown) {
      status.textContent = 'Nothing to copy - export tabs first';
      return;
    }

    try {
      await navigator.clipboard.writeText(currentMarkdown);
      status.textContent = 'Copied to clipboard!';

      setTimeout(() => {
        status.textContent = '';
      }, 2000);
    } catch (error) {
      const textArea = document.createElement('textarea');
      textArea.value = currentMarkdown;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);

      status.textContent = 'Copied to clipboard! (fallback method)';
      setTimeout(() => {
        status.textContent = '';
      }, 2000);
    }
  });

  obsidianBtn.addEventListener('click', async () => {
    if (currentTabInfos.length === 0) {
      status.textContent = 'Nothing to export - export tabs first';
      return;
    }

    const vaultName = vaultNameInput.value.trim();
    if (!vaultName) {
      status.textContent = 'Please enter your Obsidian vault name';
      vaultNameInput.focus();
      return;
    }

    try {
      const obsidianContent = formatForObsidian(currentTabInfos);
      const encodedContent = encodeURIComponent(obsidianContent);
      const today = getTodayDateString();

      const obsidianUri = `obsidian://new?vault=${encodeURIComponent(vaultName)}&file=${today}&append=true&content=${encodedContent}`;

      window.open(obsidianUri, '_blank');

      status.textContent = 'Sent to Obsidian daily note!';
      setTimeout(() => {
        status.textContent = '';
      }, 2000);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      status.textContent = 'Error: ' + errorMessage;
      console.error('Obsidian export failed:', error);
    }
  });

  exportButton.click();
});

function formatForObsidian(tabs: TabInfo[]): string {
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  const markdownList = formatTabsAsMarkdown(tabs);
  const indentedList = markdownList
    .split('\n')
    .map(line => `\t${line}`)
    .join('\n');

  return `\n- Tabs - ${timeString}\n${indentedList}\n`;
}

function getTodayDateString(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
