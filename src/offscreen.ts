chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'COPY_TO_CLIPBOARD') {
    copyToClipboard(message.text)
      .then(() => {
        console.log('Successfully copied to clipboard via offscreen');
        sendResponse({ success: true });
      })
      .catch((error: Error) => {
        console.error('Failed to copy via offscreen:', error);
        sendResponse({ success: false, error: error.message });
      });
    return true;
  }
});

async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
  }
}
