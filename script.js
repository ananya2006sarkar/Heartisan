const menuBtn = document.getElementById("menuBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

menuBtn.addEventListener("click", () => {
  dropdownMenu.style.display =
    dropdownMenu.style.display === "block" ? "none" : "block";
});


document.addEventListener("click", (e) => {
  if (!menuBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.style.display = "none";
  }
});
(function(){
    const carousel = document.getElementById('carousel1');
    const viewport = carousel.querySelector('.carousel__viewport');
    const track = carousel.querySelector('.carousel__track');
    const slides = Array.from(track.children);
    const leftBtn = carousel.querySelector('.carousel__arrow--left');
    const rightBtn = carousel.querySelector('.carousel__arrow--right');
    const dotsContainer = carousel.querySelector('.carousel__dots');
  
    let slideCount = slides.length;
    const AUTOPLAY_DELAY = 3500;
    let autoplayTimer = null;
    let isPlaying = true;
  
    const firstClone = slides[0].cloneNode(true);
    const lastClone = slides[slides.length - 1].cloneNode(true);
    track.appendChild(firstClone);
    track.insertBefore(lastClone, track.firstChild);
  
    const trackSlides = Array.from(track.children);
    let index = 1;
    const total = trackSlides.length;
  
    function updateTrackPosition(animate = true){
      track.style.transition = animate ? '' : 'none';
      const offset = -index * 100;
      track.style.transform = `translateX(${offset}%)`;
      if (!animate)
        requestAnimationFrame(()=> requestAnimationFrame(()=> track.style.transition = 'transform 600ms cubic-bezier(.22,.9,.34,1)'));
      updateDots();
    }
  
    const dotButtons = [];
    for (let i = 0; i < slideCount; i++){
      const btn = document.createElement('button');
      btn.className = 'carousel__dot';
      btn.dataset.slide = i+1;
      btn.addEventListener('click', ()=> {
        goToSlide(parseInt(btn.dataset.slide,10));
        restartAutoplay();
      });
      dotsContainer.appendChild(btn);
      dotButtons.push(btn);
    }
  
    function updateDots(){
      let logicalIndex = (index - 1 + slideCount) % slideCount;
      dotButtons.forEach((b, i) =>
        b.setAttribute('aria-current', i === logicalIndex ? 'true' : 'false')
      );
    }
  
    function goToSlide(targetIndex, animate = true){
      index = targetIndex;
      updateTrackPosition(animate);
    }
  
    function nextSlide(){
      index++;
      updateTrackPosition(true);
      if (index === total - 1)
        track.addEventListener('transitionend', jumpToFirst, { once: true });
    }
  
    function prevSlide(){
      index--;
      updateTrackPosition(true);
      if (index === 0)
        track.addEventListener('transitionend', jumpToLast, { once: true });
    }
  
    function jumpToFirst(){ index = 1; updateTrackPosition(false); }
    function jumpToLast(){ index = slideCount; updateTrackPosition(false); }
  
    rightBtn.addEventListener('click', ()=> { nextSlide(); restartAutoplay(); });
    leftBtn.addEventListener('click', ()=> { prevSlide(); restartAutoplay(); });
  
    function startAutoplay(){
      clearInterval(autoplayTimer);
      autoplayTimer = setInterval(()=> { if(isPlaying) nextSlide(); }, AUTOPLAY_DELAY);
    }
    function stopAutoplay(){ clearInterval(autoplayTimer); }
    function restartAutoplay(){ isPlaying = true; stopAutoplay(); startAutoplay(); }
  
    carousel.addEventListener('mouseenter', ()=> isPlaying = false);
    carousel.addEventListener('mouseleave', ()=> isPlaying = true);
  
    updateTrackPosition(false);
    startAutoplay();
  })()

function updateUserProfile(category) {
  let profile = JSON.parse(localStorage.getItem("userProfile")) || {};
  profile.category = category;
  localStorage.setItem("userProfile", JSON.stringify(profile));
}
// CATEGORY CLICK → SCROLL TO SECTION
const categoryMap = {
  "JEWELRY & ACCESSORIES": "jewelry",
  "CROCHETS": "crochets",
  "GIFTS & CRAFTS": "gifts",
  "CLOTHINGS": "clothings",
  "POTTERY & CERAMICS": "pottery"
};
document.querySelectorAll(".productcategory li a").forEach(item => {
  item.addEventListener("click", () => {
    const targetId = categoryMap[item.innerText.trim()];
    if (targetId) {
      document.getElementById(targetId).scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

let cart = JSON.parse(localStorage.getItem("heartisanCart")) || [];

// Click heart → add to cart
document.addEventListener("click", function(e) {
    if (e.target.classList.contains("heart-icon")) {

        let card = e.target.closest(".product-card");

        let product = {
            id: card.getAttribute("data-id"),
            name: card.getAttribute("data-name"),
            price: card.getAttribute("data-price")
        };

        // Check if already in cart
        let exists = cart.some(item => item.id === product.id);

        if (!exists) {
            cart.push(product);
            localStorage.setItem("heartisanCart", JSON.stringify(cart));

            // update UI
            e.target.classList.add("active");

            alert(product.name + " added to cart!");
        } else {
            alert("Already in cart!");
        }
    }
});
// Keep hearts red on page load if already added
window.addEventListener("DOMContentLoaded", () => {
  let cart = JSON.parse(localStorage.getItem("heartisanCart")) || [];

  document.querySelectorAll(".product-card").forEach(card => {
      let id = card.getAttribute("data-id");
      if (cart.some(item => item.id === id)) {
          card.querySelector(".heart-icon").classList.add("active");
      }
  });
});
function loadUserUploadedProducts() {
  let products = JSON.parse(localStorage.getItem("heartisanProducts")) || [];
  let container = document.getElementById("product-container");

  products.forEach(p => {
      container.innerHTML += `
          <div class="product-card" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}">
              <div class="heart-icon">♡</div>
              <img src="${p.image}">
              <h4>${p.name}</h4>
              <p>₹${p.price}</p>
          </div>
      `;
  });
}

loadUserUploadedProducts();
