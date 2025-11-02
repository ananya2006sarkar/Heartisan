function addProduct() {
    let name = document.getElementById("pname").value;
    let price = document.getElementById("pprice").value;
    let category = document.getElementById("pcategory").value;
    let image = document.getElementById("pimage").files[0];

    if (!image) return alert("Upload an image!");

    let reader = new FileReader();
    reader.onloadend = function () {
        let product = {
            id: Date.now(),
            name,
            price,
            category,
            image: reader.result // base64 image
        };

        let products = JSON.parse(localStorage.getItem("heartisanProducts")) || [];
        products.push(product);
        localStorage.setItem("heartisanProducts", JSON.stringify(products));

        alert("Product added!");
        window.location.href = "index.html";
    };
    reader.readAsDataURL(image);
}
