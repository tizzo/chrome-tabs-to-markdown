# Get Tab Links - Chrome Extension

A simple Chrome extension that exports all tabs from your current browser window as a clean markdown-formatted list.

## Features

- **Clean Markdown Output**: Exports tabs as simple `- [Title](URL)` format
- **Multiple Access Methods**: Popup interface, context menu, and keyboard shortcut
- **Smart Filtering**: Automatically excludes Chrome internal pages and extension pages
- **Reliable Clipboard**: Works consistently across different Chrome configurations
- **No Clutter**: No headers, dates, or extra formatting - just the links you need

## Installation

### From Source (Development)

1. **Download or clone this repository**
2. **Open Chrome and navigate to** `chrome://extensions/`
3. **Enable "Developer mode"** (toggle in top-right corner)
4. **Click "Load unpacked"** and select the `dist/` folder
5. **Pin the extension** by clicking the puzzle piece icon and pinning "Get Tab Links"

## How to Use

### Method 1: Popup Interface (Recommended)

1. Click the "Get Tab Links" extension icon in your toolbar
2. A popup will show your tabs formatted as markdown
3. Click "Copy to Clipboard" to copy the markdown list
4. Paste anywhere you need it!

### Method 2: Context Menu

1. Right-click the extension icon
2. Select "Export tabs as markdown"
3. The markdown is copied directly to your clipboard

### Method 3: Keyboard Shortcut

- **Mac**: `Cmd+Shift+E`
- **Windows/Linux**: `Ctrl+Shift+E`

## Example Output

When you have tabs open for Google, GitHub, and Stack Overflow, the extension outputs:

```markdown
- [Google](https://www.google.com)
- [GitHub](https://github.com)
- [Stack Overflow](https://stackoverflow.com)
```

## Why This Extension?

- **No Account Required**: Works completely offline
- **Privacy Focused**: No data collection or external servers
- **Lightweight**: Minimal permissions and resource usage
- **Developer Friendly**: Perfect for documentation, notes, and sharing research
- **Clean Output**: No extra formatting or metadata cluttering your markdown

## Technical Details

- **Permissions**: Only requests access to tabs, context menus, and clipboard
- **Compatibility**: Chrome Extensions Manifest V3
- **Privacy**: All processing happens locally on your machine
- **Source Code**: Available in this repository with full test coverage

## Development

This extension is built with:

- TypeScript with strict typing
- Jest for comprehensive testing (22 tests, 100% coverage)
- TDD (Test-Driven Development) methodology
- Prettier for consistent code formatting

See `CLAUDE.md` for detailed development information.

## Support

If you encounter any issues:

1. Check that you're using a recent version of Chrome
2. Make sure the extension has the necessary permissions
3. Try reloading the extension at `chrome://extensions/`

For bugs or feature requests, please create an issue in this repository.

## License

This project is open source. Feel free to modify and distribute as needed.
