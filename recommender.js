async function getRecommendations(userId) {
    const res = await fetch("./data/products.json");
    const products = await res.json();
  
    const userProfile = JSON.parse(localStorage.getItem("userProfile")) || {};
  
    const scored = products.map(p => {
      const score =
        (userProfile.category === p.category ? 0.6 : 0) +
        (userProfile.budget >= p.price ? 0.2 : 0) +
        (userProfile.artisanPreference === p.artisan ? 0.2 : 0);
  
      return { ...p, score };
    });
  
    return scored.sort((a, b) => b.score - a.score).slice(0, 5);
  }
  
  async function showRecommendations() {
    const recBox = document.getElementById("recommendation-box");
    const recs = await getRecommendations();
  
    recBox.innerHTML = recs
      .map(
        item => `
        <div class="recommend-item">
          <img src="${item.image}" width="100%" />
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
        </div>
      `
      )
      .join("");
  }
  
  document.addEventListener("DOMContentLoaded", showRecommendations);
  