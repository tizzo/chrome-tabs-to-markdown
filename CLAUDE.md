# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Chrome extension that exports all tabs from the current browser window as a markdown-formatted list. Users can trigger the export via context menu (right-click extension icon) or keyboard shortcut (Cmd+Option+Shift+C on Mac, Ctrl+Shift+Alt+C on other platforms).

## Architecture

The extension follows a clean, modular architecture with strict TypeScript typing:

- **src/background.ts** - Main extension service worker handling Chrome APIs
- **src/tabExtractor.ts** - Handles Chrome tabs API queries and filtering
- **src/markdownFormatter.ts** - Converts tab data to markdown format
- **src/types.ts** - TypeScript interfaces for type safety
- **src/manifest.json** - Chrome extension manifest with permissions

## Development Commands

- `npm test` - Run Jest test suite with comprehensive coverage
- `npm run test:watch` - Run tests in watch mode during development
- `npm run build` - Compile TypeScript and prepare dist/ for loading in Chrome
- `npm run lint` - Type check without compilation
- `npm run format` - Format all code with Prettier

## Testing

This project follows TDD (Test-Driven Development) with 100% test coverage:

- All business logic is thoroughly tested with Jest
- Chrome API interactions are mocked in tests
- Edge cases and error conditions are covered

## Chrome Extension Loading

1. Run `npm run build` to compile the extension
2. Open Chrome and navigate to chrome://extensions/
3. Enable "Developer mode" (top right toggle)
4. Click "Load unpacked" and select the `dist/` directory
5. The extension icon will appear in the toolbar

## Usage

- **Context menu**: Right-click the extension icon → "Export tabs as markdown"
- **Keyboard**: Cmd+Option+Shift+C (Mac) or Ctrl+Shift+Alt+C (others)
- Output is automatically copied to clipboard

## Code Style

- Strict TypeScript with comprehensive type checking enabled
- Prettier formatting with consistent style rules
- No comments in code unless explicitly requested
- Clear, descriptive function and variable names
- Comprehensive error handling with proper logging
