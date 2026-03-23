console.log("✅ content.js loaded");

document.addEventListener("mouseup", () => {
  let selectedText = window.getSelection().toString();
  if (selectedText) {
    console.log("📋 Selected text:", selectedText);
    chrome.runtime.sendMessage({
      type: "TEXT_SELECTED",
      text: selectedText,
      url: window.location.href
    });
  }
});
