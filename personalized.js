// Personalized request page logic

document.addEventListener("DOMContentLoaded", () => {
    if (!readFromLS("heartisan_logged_in")) {
      alert("You must be logged in to request a personalized product.");
      window.location.href = "login.html";
    }
  
    document.getElementById("sendRequestBtn").addEventListener("click", sendPersonalizedRequest);
  });
  
  async function sendPersonalizedRequest() {
    const sellerName = document.getElementById("sellerName").value.trim();
    const sellerUsername = document.getElementById("sellerUsername").value.trim();
    const requestMsg = document.getElementById("requestMsg").value.trim();
    const imageFile = document.getElementById("inspImage").files[0];
  
    if (!sellerName || !sellerUsername || !requestMsg) {
      alert("Fill all fields except image (optional).");
      return;
    }
  
    let base64 = "";
    if (imageFile) base64 = await fileToBase64(imageFile);
  
    const currentUser = getCurrentUser();
  
    const request = {
      id: "R" + Date.now(),
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      sellerName,
      sellerUsername,
      requestMsg,
      inspirationImage: base64,
      time: new Date().toLocaleString()
    };
  
    // save to localStorage (replace with backend POST later)
    const existing = readFromLS("heartisan_custom_requests", []);
    existing.push(request);
    saveToLS("heartisan_custom_requests", existing);
  
    document.getElementById("reqStatus").textContent = "✅ Your request has been sent!";
    setTimeout(() => {
      window.location.href = "account.html";
    }, 1500);
  }
  function renderPersonalizedRequests() {
    const container = document.getElementById("customRequests");
    if (!container) return;
  
    const user = getCurrentUser();
    const reqs = readFromLS("heartisan_custom_requests", [])
                  .filter(r => r.buyerId === user.id);
  
    if (reqs.length === 0) {
      container.innerHTML = "<p>No personalized requests yet.</p>";
      return;
    }
  
    container.innerHTML = reqs.map(req => `
      <div class="product-card">
        <h4>To: ${req.sellerName} (${req.sellerUsername})</h4>
        <p>${req.requestMsg}</p>
        ${req.inspirationImage ? `<img src="${req.inspirationImage}">` : ""}
        <p class="muted">Sent: ${req.time}</p>
      </div>
    `).join('');
  }
  