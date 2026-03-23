document.addEventListener("DOMContentLoaded", () => {
    chrome.storage.local.get('isLoggedIn', (data) => {
      if (!data.isLoggedIn) {
        // Redirect to login page if not logged in
        window.location.href = 'auth.html';
      } else {
        // User is logged in, continue with existing popup.js logic
        initPopup();
      }
    });
  
    // Add logout button listener only if logoutBtn exists in this page
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        try {
          await firebase.auth().signOut();
          chrome.storage.local.set({ isLoggedIn: false }, () => {
            window.location.href = 'auth.html';
          });
        } catch (error) {
          console.error("Logout failed:", error);
          alert("Logout failed: " + error.message);
        }
      });
    }
    
  });
  
  function initPopup() {
    chrome.runtime.sendMessage({ type: "GET_SELECTED_DATA" }, (response) => {
      document.getElementById("textField").value = response.text || "";
      document.getElementById("urlField").value = response.url || "";
    });
  
    document.getElementById('saveBtn').addEventListener('click', async () => {
      const content = document.getElementById('textField').value.trim();
      const pageUrl = document.getElementById('urlField').value.trim();
      const category = document.getElementById('category').value;
      const access = document.getElementById('visibility').value;
      const group = document.getElementById('group').value;
  
      if (!content || !pageUrl) {
        alert('Please make sure both text and URL fields are filled.');
        return;
      }
  
      const groupValue = (group === "none") ? null : group;
  
      firebase.auth().onAuthStateChanged((user) => {
        if (user) {
          const userId = user.uid;
          try {
             db.collection('snippets').add({
              content,
              pageUrl,
              category,
              access,
              group: groupValue,
              createdBy: userId,
              createdAt: new Date()
            });
            alert("Snippet saved!");
          } catch (error) {
            console.error("Error saving to Firebase:", error);
            alert("Error saving snippet.");
          }
        } else {
          alert("User not logged in!");
        }
      });
      
    
    });
  }
  