document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;
  
    if (email === "" || password === "") {
      alert("Please fill out all fields");
      return;
    }
    alert("Login successful!");
    window.location.href = "index.html";
  });
  localStorage.setItem("heartisan_logged_in", JSON.stringify({
    id: Date.now(),
    name: usernameValue,
    email: emailValue,
    type: "buyer",   // or "seller"
    joinedOn: "2025"
}));
