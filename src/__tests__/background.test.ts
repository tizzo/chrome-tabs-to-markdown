import { initializeExtension, handleExportTabs } from '../background';

// Mock the dependencies
jest.mock('../tabExtractor');
jest.mock('../markdownFormatter');

import { extractTabsFromCurrentWindow } from '../tabExtractor';
import { formatTabsAsMarkdown } from '../markdownFormatter';

const mockExtractTabs = extractTabsFromCurrentWindow as jest.MockedFunction<
  typeof extractTabsFromCurrentWindow
>;
const mockFormatMarkdown = formatTabsAsMarkdown as jest.MockedFunction<
  typeof formatTabsAsMarkdown
>;

describe('Background Script', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Set up navigator with clipboard mock
    Object.defineProperty(global, 'navigator', {
      value: {
        clipboard: {
          writeText: jest.fn().mockResolvedValue(undefined),
        },
      },
      writable: true,
    });
  });

  describe('initializeExtension', () => {
    it('should create context menu on extension install', () => {
      const mockAddListener = jest.fn();
      (chrome.runtime.onInstalled as any) = { addListener: mockAddListener };

      initializeExtension();

      expect(mockAddListener).toHaveBeenCalledWith(expect.any(Function));

      // Simulate the callback
      const callback = mockAddListener.mock.calls[0]?.[0];
      expect(callback).toBeDefined();

      callback();

      expect(chrome.contextMenus.create).toHaveBeenCalledWith({
        id: 'export-tabs-markdown',
        title: 'Export tabs as markdown',
        contexts: ['action'],
      });
    });

    it('should handle context menu clicks', () => {
      const mockAddListener = jest.fn();
      (chrome.contextMenus.onClicked as any) = { addListener: mockAddListener };

      initializeExtension();

      expect(mockAddListener).toHaveBeenCalledWith(expect.any(Function));
    });

    it('should handle keyboard commands', () => {
      const mockAddListener = jest.fn();
      (chrome.commands.onCommand as any) = { addListener: mockAddListener };

      initializeExtension();

      expect(mockAddListener).toHaveBeenCalledWith(expect.any(Function));
    });
  });

  describe('handleExportTabs', () => {
    const mockTabs = [
      { title: 'Google', url: 'https://www.google.com' },
      { title: 'GitHub', url: 'https://github.com' },
    ];
    const mockMarkdown =
      '# Browser Tabs\n\n- [Google](https://www.google.com)\n- [GitHub](https://github.com)';

    it('should export tabs as markdown to clipboard', async () => {
      mockExtractTabs.mockResolvedValue(mockTabs);
      mockFormatMarkdown.mockReturnValue(mockMarkdown);

      await handleExportTabs();

      expect(extractTabsFromCurrentWindow).toHaveBeenCalled();
      expect(formatTabsAsMarkdown).toHaveBeenCalledWith(mockTabs, {
        includeDate: true,
      });
      expect(global.navigator.clipboard.writeText).toHaveBeenCalledWith(
        mockMarkdown
      );
    });

    it('should handle tab extraction errors', async () => {
      const errorMessage = 'Permission denied';
      mockExtractTabs.mockRejectedValue(new Error(errorMessage));

      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      await handleExportTabs();

      expect(consoleSpy).toHaveBeenCalledWith(
        'Failed to export tabs:',
        errorMessage
      );
      expect(global.navigator.clipboard.writeText).not.toHaveBeenCalled();

      consoleSpy.mockRestore();
    });

    it('should handle clipboard write errors', async () => {
      mockExtractTabs.mockResolvedValue(mockTabs);
      mockFormatMarkdown.mockReturnValue(mockMarkdown);

      const clipboardError = new Error('Clipboard access denied');
      (global.navigator.clipboard.writeText as jest.Mock).mockRejectedValue(
        clipboardError
      );

      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      await handleExportTabs();

      expect(consoleSpy).toHaveBeenCalledWith(
        'Failed to copy to clipboard:',
        clipboardError.message
      );

      consoleSpy.mockRestore();
    });

    it('should handle missing clipboard API', async () => {
      mockExtractTabs.mockResolvedValue(mockTabs);
      mockFormatMarkdown.mockReturnValue(mockMarkdown);

      // Mock navigator without clipboard
      Object.defineProperty(global, 'navigator', {
        value: {},
        writable: true,
      });

      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      await handleExportTabs();

      expect(consoleSpy).toHaveBeenCalledWith(
        'Failed to copy to clipboard:',
        'Clipboard API not available'
      );

      consoleSpy.mockRestore();
    });
  });

  describe('Event Handlers', () => {
    it('should handle context menu click for export action', async () => {
      const mockTabs = [{ title: 'Test', url: 'https://test.com' }];
      const mockMarkdown = '# Test\n- [Test](https://test.com)';

      mockExtractTabs.mockResolvedValue(mockTabs);
      mockFormatMarkdown.mockReturnValue(mockMarkdown);

      const mockAddListener = jest.fn();
      (chrome.contextMenus.onClicked as any) = { addListener: mockAddListener };

      initializeExtension();

      // Get the callback and simulate context menu click
      const callback = mockAddListener.mock.calls[0]?.[0];
      await callback({ menuItemId: 'export-tabs-markdown' });

      expect(extractTabsFromCurrentWindow).toHaveBeenCalled();
      expect(formatTabsAsMarkdown).toHaveBeenCalledWith(mockTabs, {
        includeDate: true,
      });
    });

    it('should handle keyboard command for export', async () => {
      const mockTabs = [{ title: 'Test', url: 'https://test.com' }];
      const mockMarkdown = '# Test\n- [Test](https://test.com)';

      mockExtractTabs.mockResolvedValue(mockTabs);
      mockFormatMarkdown.mockReturnValue(mockMarkdown);

      const mockAddListener = jest.fn();
      (chrome.commands.onCommand as any) = { addListener: mockAddListener };

      initializeExtension();

      // Get the callback and simulate keyboard command
      const callback = mockAddListener.mock.calls[0]?.[0];
      await callback('export-tabs');

      expect(extractTabsFromCurrentWindow).toHaveBeenCalled();
      expect(formatTabsAsMarkdown).toHaveBeenCalledWith(mockTabs, {
        includeDate: true,
      });
    });

    it('should ignore unknown context menu items', async () => {
      const mockAddListener = jest.fn();
      (chrome.contextMenus.onClicked as any) = { addListener: mockAddListener };

      initializeExtension();

      const callback = mockAddListener.mock.calls[0]?.[0];
      await callback({ menuItemId: 'unknown-action' });

      expect(extractTabsFromCurrentWindow).not.toHaveBeenCalled();
    });

    it('should ignore unknown keyboard commands', async () => {
      const mockAddListener = jest.fn();
      (chrome.commands.onCommand as any) = { addListener: mockAddListener };

      initializeExtension();

      const callback = mockAddListener.mock.calls[0]?.[0];
      await callback('unknown-command');

      expect(extractTabsFromCurrentWindow).not.toHaveBeenCalled();
    });
  });
});
