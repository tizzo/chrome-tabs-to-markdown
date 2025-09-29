import { formatTabsAsMarkdown } from '../markdownFormatter';
import { TabInfo } from '../types';

describe('formatTabsAsMarkdown', () => {
  const mockTabs: TabInfo[] = [
    { title: 'Google', url: 'https://www.google.com' },
    { title: 'GitHub', url: 'https://github.com' },
    { title: 'Stack Overflow', url: 'https://stackoverflow.com' },
  ];

  it('should format tabs as markdown list without headers', () => {
    const result = formatTabsAsMarkdown(mockTabs);

    expect(result).toBe(
      '- [Google](https://www.google.com)\n- [GitHub](https://github.com)\n- [Stack Overflow](https://stackoverflow.com)'
    );
  });

  it('should handle empty tabs array', () => {
    const result = formatTabsAsMarkdown([]);

    expect(result).toBe('No tabs found');
  });

  it('should escape markdown characters in titles', () => {
    const tabsWithSpecialChars: TabInfo[] = [
      { title: 'Title with [brackets]', url: 'https://example.com' },
      { title: 'Title with **bold**', url: 'https://example.com' },
    ];

    const result = formatTabsAsMarkdown(tabsWithSpecialChars);

    expect(result).toBe(
      '- [Title with \\[brackets\\]](https://example.com)\n- [Title with \\*\\*bold\\*\\*](https://example.com)'
    );
  });

  it('should handle tabs with missing titles', () => {
    const tabsWithEmptyTitle: TabInfo[] = [
      { title: '', url: 'https://example.com' },
      { title: 'Normal Title', url: 'https://github.com' },
    ];

    const result = formatTabsAsMarkdown(tabsWithEmptyTitle);

    expect(result).toBe(
      '- [https://example.com](https://example.com)\n- [Normal Title](https://github.com)'
    );
  });

  it('should handle single tab', () => {
    const singleTab: TabInfo[] = [
      { title: 'Single Tab', url: 'https://single.com' },
    ];

    const result = formatTabsAsMarkdown(singleTab);

    expect(result).toBe('- [Single Tab](https://single.com)');
  });
});
