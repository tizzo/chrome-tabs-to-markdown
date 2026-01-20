# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Chrome extension that exports all tabs from the current browser window as a clean markdown-formatted list. The extension provides multiple ways to access the functionality with reliable clipboard integration.

## Final Architecture

The extension uses a hybrid approach combining service worker background functionality with a popup interface:

- **src/background.ts** - Service worker for context menus and keyboard shortcuts (source only)
- **src/tabExtractor.ts** - Chrome tabs API functionality (source only)
- **src/markdownFormatter.ts** - Markdown formatting logic (source only)
- **src/types.ts** - TypeScript interfaces (source only)
- **dist/background.js** - Bundled service worker for production
- **dist/popup.html/popup.js** - Popup interface with reliable clipboard access
- **dist/offscreen.html/offscreen.js** - Offscreen document for clipboard (fallback)

## Development Commands

- `npm test` - Run Jest test suite with comprehensive coverage (22 tests)
- `npm run test:watch` - Run tests in watch mode during development
- `npm run build` - Currently builds TypeScript sources, manual bundling for dist/
- `npm run lint` - Type check without compilation
- `npm run format` - Format all code with Prettier

## Production Build Process

The extension uses a manual bundling approach for Chrome compatibility:

1. **Source code** (src/) - Modular TypeScript with full test coverage
2. **Production build** (dist/) - Hand-crafted JavaScript bundle compatible with Chrome Extensions Manifest V3

Key files in dist/:

- `background.js` - Self-contained service worker with all functionality
- `popup.html/popup.js` - Primary user interface with reliable clipboard access
- `manifest.json` - Extension manifest with offscreen permissions

## Chrome Extension Loading

1. Ensure dist/ folder contains: background.js, popup.html, popup.js, manifest.json
2. Open Chrome → chrome://extensions/
3. Enable "Developer mode" (top right toggle)
4. Click "Load unpacked" and select the `dist/` directory
5. Extension loads with popup interface as primary interaction method

## Usage Methods

- **Primary**: Click extension icon → popup shows markdown → click "Copy to Clipboard"
- **Context menu**: Right-click extension icon → "Export tabs as markdown"
- **Keyboard**: Cmd+Shift+E (Mac) or Ctrl+Shift+E (others)
- **Output format**: Clean markdown list without headers: `- [Title](URL)`

## Technical Notes

- **Clipboard challenges**: Service workers don't have clipboard access, solved with popup interface
- **Chrome API compatibility**: Manifest V3 requires specific patterns for tab access and clipboard
- **Testing approach**: Source code has full test coverage; production bundle is manually verified
- **Permissions**: Uses `tabs`, `contextMenus`, and `offscreen` permissions only

## Code Style

- Strict TypeScript in source files with comprehensive type checking
- Production JavaScript is clean and functional without TypeScript overhead
- Prettier formatting with consistent style rules
- No comments in code unless explicitly requested
- Clear, descriptive function and variable names
- Minimal but effective error handling and logging

## Development Workflow Requirements

**CRITICAL: Before reporting any task as complete, you MUST:**

1. **Run all tests**: Execute `npm test` and ensure all tests pass
2. **Build the project**: Execute `npm run build` and ensure the build succeeds without errors
3. **Verify both steps**: Only after both tests and build succeed can you report completion

**TypeScript Configuration Requirements:**

- TypeScript MUST be configured with maximally strict settings at all times
- The tsconfig.json already includes all recommended strict flags
- Never relax TypeScript strictness settings
- Use `skipLibCheck: true` to avoid external dependency type errors
- All source code must pass strict type checking
