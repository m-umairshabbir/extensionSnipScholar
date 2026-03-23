let lastSelected = {
    text: "",
    url: ""
  };
  
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "TEXT_SELECTED") {
      lastSelected.text = message.text;
      lastSelected.url = message.url;
    }
  
    if (message.type === "GET_SELECTED_DATA") {
      sendResponse(lastSelected);
    }
  });
  