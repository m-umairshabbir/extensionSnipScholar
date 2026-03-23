document.getElementById('loginBtn').addEventListener('click', async () => {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = "";
  
    if (!email || !password) {
      errorDiv.textContent = "Please enter email and password";
      return;
    }
  
    try {
    firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL);
      const userCredential = await firebase.auth().signInWithEmailAndPassword(email, password);
      // Save logged in state
      chrome.storage.local.set({ isLoggedIn: true, userEmail: userCredential.user.email }, () => {
        // Redirect to popup page after login success
        window.location.href = 'popup.html';
      });
    } catch (error) {
      errorDiv.textContent = "Login failed: " + error.message;
    }
  });
  