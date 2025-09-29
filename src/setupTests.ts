// Global test setup for Chrome extension APIs
global.chrome = {
  tabs: {
    query: jest.fn(),
  },
  contextMenus: {
    create: jest.fn(),
    onClicked: {
      addListener: jest.fn(),
    },
  },
  commands: {
    onCommand: {
      addListener: jest.fn(),
    },
  },
  runtime: {
    onInstalled: {
      addListener: jest.fn(),
    },
  },
} as any;

// Reset Chrome runtime error state before each test
beforeEach(() => {
  delete (global.chrome.runtime as any).lastError;
});
