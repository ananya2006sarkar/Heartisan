const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(btn => {
    btn.addEventListener("click", () => {

        tabs.forEach(b => b.classList.remove("active"));
        contents.forEach(c => c.classList.remove("active"));

    
        btn.classList.add("active");
        document.getElementById(btn.dataset.target).classList.add("active");
    });
});
document.getElementById("imgUpload").addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;
  
    const reader = new FileReader();
    reader.onload = function () {
      const img = document.getElementById("previewImg");
      img.src = reader.result;
      img.style.display = "block";
    };
  
    reader.readAsDataURL(file);
  });
  async function convertToBase64(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }
  
  document.getElementById("imgUpload").addEventListener("change", async function () {
    const file = this.files[0];
    const base64 = await convertToBase64(file);
  
    // Save in localStorage (frontend only)
    localStorage.setItem("uploadedImage", base64);
  
    document.getElementById("previewImg").src = base64;
    document.getElementById("previewImg").style.display = "block";
  });
    