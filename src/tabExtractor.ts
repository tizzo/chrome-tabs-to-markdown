import { TabInfo } from './types';

export function extractTabsFromCurrentWindow(): Promise<TabInfo[]> {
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
