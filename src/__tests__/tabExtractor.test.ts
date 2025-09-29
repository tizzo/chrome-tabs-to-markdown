import { extractTabsFromCurrentWindow } from '../tabExtractor';
import { TabInfo } from '../types';

describe('extractTabsFromCurrentWindow', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should extract tabs from current window successfully', async () => {
    const mockTabs: Partial<chrome.tabs.Tab>[] = [
      {
        id: 1,
        title: 'Google',
        url: 'https://www.google.com',
        windowId: 1,
        index: 0,
        highlighted: false,
        active: true,
        pinned: false,
        incognito: false,
      },
      {
        id: 2,
        title: 'GitHub',
        url: 'https://github.com',
        windowId: 1,
        index: 1,
        highlighted: false,
        active: false,
        pinned: false,
        incognito: false,
      },
    ];

    (chrome.tabs.query as jest.Mock).mockImplementation(
      (
        query: chrome.tabs.QueryInfo,
        callback: (tabs: chrome.tabs.Tab[]) => void
      ) => {
        expect(query.currentWindow).toBe(true);
        callback(mockTabs as chrome.tabs.Tab[]);
      }
    );

    const result = await extractTabsFromCurrentWindow();

    const expectedTabs: TabInfo[] = [
      { title: 'Google', url: 'https://www.google.com' },
      { title: 'GitHub', url: 'https://github.com' },
    ];

    expect(result).toEqual(expectedTabs);
    expect(chrome.tabs.query).toHaveBeenCalledWith(
      { currentWindow: true },
      expect.any(Function)
    );
  });

  it('should handle tabs with missing titles', async () => {
    const mockTabs: Partial<chrome.tabs.Tab>[] = [
      {
        id: 1,
        url: 'https://example.com',
        windowId: 1,
        index: 0,
        highlighted: false,
        active: true,
        pinned: false,
        incognito: false,
      },
    ];

    (chrome.tabs.query as jest.Mock).mockImplementation(
      (
        _query: chrome.tabs.QueryInfo,
        callback: (tabs: chrome.tabs.Tab[]) => void
      ) => {
        callback(mockTabs as chrome.tabs.Tab[]);
      }
    );

    const result = await extractTabsFromCurrentWindow();

    expect(result).toEqual([
      { title: 'https://example.com', url: 'https://example.com' },
    ]);
  });

  it('should handle tabs with missing URLs', async () => {
    const mockTabs: Partial<chrome.tabs.Tab>[] = [
      {
        id: 1,
        title: 'New Tab',
        windowId: 1,
        index: 0,
        highlighted: false,
        active: true,
        pinned: false,
        incognito: false,
      },
    ];

    (chrome.tabs.query as jest.Mock).mockImplementation(
      (
        _query: chrome.tabs.QueryInfo,
        callback: (tabs: chrome.tabs.Tab[]) => void
      ) => {
        callback(mockTabs as chrome.tabs.Tab[]);
      }
    );

    const result = await extractTabsFromCurrentWindow();

    expect(result).toEqual([{ title: 'New Tab', url: '' }]);
  });

  it('should handle empty tab list', async () => {
    (chrome.tabs.query as jest.Mock).mockImplementation(
      (
        _query: chrome.tabs.QueryInfo,
        callback: (tabs: chrome.tabs.Tab[]) => void
      ) => {
        callback([]);
      }
    );

    const result = await extractTabsFromCurrentWindow();

    expect(result).toEqual([]);
  });

  it('should handle chrome.tabs.query errors', async () => {
    const errorMessage = 'Permission denied';
    (chrome.tabs.query as jest.Mock).mockImplementation(
      (
        _query: chrome.tabs.QueryInfo,
        callback: (tabs: chrome.tabs.Tab[]) => void
      ) => {
        chrome.runtime.lastError = {
          message: errorMessage,
        } as chrome.runtime.LastError;
        callback([]);
      }
    );

    await expect(extractTabsFromCurrentWindow()).rejects.toThrow(
      'Failed to extract tabs: Permission denied'
    );

    // Clean up
    delete (chrome.runtime as any).lastError;
  });

  it('should filter out tabs with chrome:// URLs', async () => {
    const mockTabs: Partial<chrome.tabs.Tab>[] = [
      {
        id: 1,
        title: 'Google',
        url: 'https://www.google.com',
        windowId: 1,
        index: 0,
        highlighted: false,
        active: false,
        pinned: false,
        incognito: false,
      },
      {
        id: 2,
        title: 'Extensions',
        url: 'chrome://extensions/',
        windowId: 1,
        index: 1,
        highlighted: false,
        active: true,
        pinned: false,
        incognito: false,
      },
    ];

    (chrome.tabs.query as jest.Mock).mockImplementation(
      (
        _query: chrome.tabs.QueryInfo,
        callback: (tabs: chrome.tabs.Tab[]) => void
      ) => {
        callback(mockTabs as chrome.tabs.Tab[]);
      }
    );

    const result = await extractTabsFromCurrentWindow();

    expect(result).toEqual([
      { title: 'Google', url: 'https://www.google.com' },
    ]);
  });
});
