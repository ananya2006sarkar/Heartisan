document.addEventListener("DOMContentLoaded", () => {
    const sellCheck = document.getElementById("sellCheck");
    const sellerBlock = document.getElementById("sellerBlock");
    const sellerType = document.getElementById("sellerType");
    const sellerExplain = document.getElementById("sellerTypeExplanation");
    const form = document.getElementById("accountForm");
  
    const explainMap = {
      fulltime: "Full-time Artisan — you run a primary business focused on handmade goods.",
      hobby: "Hobby Seller — you sell occasionally; this helps us show tips for casual sellers.",
      casual: "Casual Creator — you craft and sell sometimes, often one-off or seasonal items.",
      parttime: "Part-time Seller — you balance selling with other work; we can suggest pricing and packaging help.",
      independent: "Independent Creator — you operate independently but not necessarily as a full-scale business."
    };
  
    function setSellerOpen(open) {
      if (open) {
        sellerBlock.classList.add("open");
        sellerBlock.setAttribute("aria-hidden", "false");
        sellCheck.setAttribute("aria-expanded", "true");
  
        sellerType.required = false;
      } else {
        sellerBlock.classList.remove("open");
        sellerBlock.setAttribute("aria-hidden", "true");
        sellCheck.setAttribute("aria-expanded", "false");
      
        sellerType.value = "";
        sellerExplain.textContent = "";
      }
    }
    setSellerOpen(sellCheck.checked);
  
    sellCheck.addEventListener("change", (e) => {
      setSellerOpen(e.target.checked);
    });
  
    sellerType.addEventListener("change", (e) => {
      const val = e.target.value;
      if (val && explainMap[val]) {
        sellerExplain.textContent = explainMap[val];
      } else {
        sellerExplain.textContent = "";
      }
    });
  

    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const pass = document.getElementById("password").value;
  
      if (!name || !email || pass.length < 6) {
        alert("Please complete name, email, and choose a password of 6+ characters.");
        return;
      }
  
      if (sellCheck.checked) {

        const shop = document.getElementById("shopName").value.trim();
        const category = document.getElementById("productCategory").value.trim();
        if (!shop && !category) {
          const ok = confirm("You selected to sell but didn't provide a shop name or product category. Continue anyway?");
          if (!ok) return;
        }
      }
  

      alert("Account details ready — replace this with real submission logic.");
    });
  });
  