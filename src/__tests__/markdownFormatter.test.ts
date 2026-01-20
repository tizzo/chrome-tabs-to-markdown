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

  describe('Notion notification prefix handling', () => {
    it('should remove notification prefix with plus sign from Notion titles', () => {
      const notionTabs: TabInfo[] = [
        { title: '(9+) My Notion Page', url: 'https://www.notion.so/page-123' },
      ];

      const result = formatTabsAsMarkdown(notionTabs);

      expect(result).toBe('- [My Notion Page](https://www.notion.so/page-123)');
    });

    it('should remove notification prefix without plus sign from Notion titles', () => {
      const notionTabs: TabInfo[] = [
        { title: '(5) Important Notes', url: 'https://www.notion.so/notes-456' },
      ];

      const result = formatTabsAsMarkdown(notionTabs);

      expect(result).toBe('- [Important Notes](https://www.notion.so/notes-456)');
    });

    it('should handle large notification numbers', () => {
      const notionTabs: TabInfo[] = [
        { title: '(99+) Todo List', url: 'https://www.notion.so/todos' },
        { title: '(150) Projects', url: 'https://www.notion.so/projects' },
      ];

      const result = formatTabsAsMarkdown(notionTabs);

      expect(result).toBe(
        '- [Todo List](https://www.notion.so/todos)\n- [Projects](https://www.notion.so/projects)'
      );
    });

    it('should handle Notion titles without notification prefix', () => {
      const notionTabs: TabInfo[] = [
        { title: 'Regular Notion Page', url: 'https://www.notion.so/regular' },
      ];

      const result = formatTabsAsMarkdown(notionTabs);

      expect(result).toBe('- [Regular Notion Page](https://www.notion.so/regular)');
    });

    it('should not affect non-Notion URLs with similar patterns', () => {
      const nonNotionTabs: TabInfo[] = [
        { title: '(5+) GitHub Issues', url: 'https://github.com/issues' },
        { title: '(10) Gmail', url: 'https://mail.google.com' },
      ];

      const result = formatTabsAsMarkdown(nonNotionTabs);

      expect(result).toBe(
        '- [(5+) GitHub Issues](https://github.com/issues)\n- [(10) Gmail](https://mail.google.com)'
      );
    });

    it('should handle notification prefix with multiple spaces', () => {
      const notionTabs: TabInfo[] = [
        { title: '(3+)  Page with extra spaces', url: 'https://www.notion.so/page' },
      ];

      const result = formatTabsAsMarkdown(notionTabs);

      expect(result).toBe('- [Page with extra spaces](https://www.notion.so/page)');
    });

    it('should handle parentheses in middle of Notion title', () => {
      const notionTabs: TabInfo[] = [
        { title: 'Title with (notes) in middle', url: 'https://www.notion.so/page' },
      ];

      const result = formatTabsAsMarkdown(notionTabs);

      expect(result).toBe('- [Title with (notes) in middle](https://www.notion.so/page)');
    });

    it('should handle combination of notification prefix removal and markdown escaping', () => {
      const notionTabs: TabInfo[] = [
        { title: '(5+) Page with [brackets]', url: 'https://www.notion.so/page' },
        { title: '(10) **Bold** Title', url: 'https://www.notion.so/bold' },
      ];

      const result = formatTabsAsMarkdown(notionTabs);

      expect(result).toBe(
        '- [Page with \\[brackets\\]](https://www.notion.so/page)\n- [\\*\\*Bold\\*\\* Title](https://www.notion.so/bold)'
      );
    });

    it('should handle mixed Notion and non-Notion tabs', () => {
      const mixedTabs: TabInfo[] = [
        { title: '(9+) Notion Workspace', url: 'https://www.notion.so/workspace' },
        { title: 'GitHub Repo', url: 'https://github.com/repo' },
        { title: '(3) Another Notion Page', url: 'https://www.notion.so/another' },
        { title: '(5+) Gmail', url: 'https://mail.google.com' },
      ];

      const result = formatTabsAsMarkdown(mixedTabs);

      expect(result).toBe(
        '- [Notion Workspace](https://www.notion.so/workspace)\n' +
        '- [GitHub Repo](https://github.com/repo)\n' +
        '- [Another Notion Page](https://www.notion.so/another)\n' +
        '- [(5+) Gmail](https://mail.google.com)'
      );
    });

    it('should handle zero in notification prefix', () => {
      const notionTabs: TabInfo[] = [
        { title: '(0) Empty Notifications', url: 'https://www.notion.so/empty' },
      ];

      const result = formatTabsAsMarkdown(notionTabs);

      expect(result).toBe('- [Empty Notifications](https://www.notion.so/empty)');
    });

    it('should handle Notion subdomains and paths', () => {
      const notionTabs: TabInfo[] = [
        { title: '(15+) Team Workspace', url: 'https://www.notion.so/team/workspace-abc123' },
        { title: '(2) Personal Notes', url: 'https://www.notion.so/username/notes' },
      ];

      const result = formatTabsAsMarkdown(notionTabs);

      expect(result).toBe(
        '- [Team Workspace](https://www.notion.so/team/workspace-abc123)\n' +
        '- [Personal Notes](https://www.notion.so/username/notes)'
      );
    });
  });
});
