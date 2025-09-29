import { formatTabsAsMarkdown } from '../markdownFormatter';
import { TabInfo } from '../types';

describe('formatTabsAsMarkdown', () => {
  const mockTabs: TabInfo[] = [
    { title: 'Google', url: 'https://www.google.com' },
    { title: 'GitHub', url: 'https://github.com' },
    { title: 'Stack Overflow', url: 'https://stackoverflow.com' },
  ];

  it('should format tabs as markdown list with default title', () => {
    const result = formatTabsAsMarkdown(mockTabs);

    expect(result).toContain('# Browser Tabs');
    expect(result).toContain('- [Google](https://www.google.com)');
    expect(result).toContain('- [GitHub](https://github.com)');
    expect(result).toContain('- [Stack Overflow](https://stackoverflow.com)');
  });

  it('should include date when includeDate option is true', () => {
    const result = formatTabsAsMarkdown(mockTabs, { includeDate: true });

    expect(result).toMatch(/# Browser Tabs - \d{4}-\d{2}-\d{2}/);
  });

  it('should use custom title when provided', () => {
    const customTitle = 'My Awesome Tabs';
    const result = formatTabsAsMarkdown(mockTabs, { title: customTitle });

    expect(result).toContain(`# ${customTitle}`);
    expect(result).not.toContain('# Browser Tabs');
  });

  it('should handle empty tabs array', () => {
    const result = formatTabsAsMarkdown([]);

    expect(result).toContain('# Browser Tabs');
    expect(result).toContain('No tabs found');
  });

  it('should escape markdown characters in titles', () => {
    const tabsWithSpecialChars: TabInfo[] = [
      { title: 'Title with [brackets]', url: 'https://example.com' },
      { title: 'Title with **bold**', url: 'https://example.com' },
    ];

    const result = formatTabsAsMarkdown(tabsWithSpecialChars);

    expect(result).toContain(
      '- [Title with \\[brackets\\]](https://example.com)'
    );
    expect(result).toContain(
      '- [Title with \\*\\*bold\\*\\*](https://example.com)'
    );
  });

  it('should handle tabs with missing titles', () => {
    const tabsWithEmptyTitle: TabInfo[] = [
      { title: '', url: 'https://example.com' },
      { title: 'Normal Title', url: 'https://github.com' },
    ];

    const result = formatTabsAsMarkdown(tabsWithEmptyTitle);

    expect(result).toContain('- [https://example.com](https://example.com)');
    expect(result).toContain('- [Normal Title](https://github.com)');
  });
});
