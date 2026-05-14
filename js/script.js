const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const interest = document.getElementById("interest").value;
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || interest === "" || message === "") {
      formMessage.textContent = "Please fill out every field before submitting.";
      formMessage.style.color = "darkred";
    } else if (!email.includes("@")) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.style.color = "darkred";
    } else {
      formMessage.textContent = "Thank you! GreenTech Solutions will contact you soon.";
      formMessage.style.color = "darkgreen";
      contactForm.reset();
    }
  });
}

// Product search feature
const productSearch = document.getElementById("productSearch");

if (productSearch) {
  productSearch.addEventListener("keyup", function() {
    const searchText = productSearch.value.toLowerCase();
    const products = document.querySelectorAll(".product-card");
    const searchMessage = document.getElementById("searchMessage");
    let visibleCount = 0;

    products.forEach(function(product) {
      const productName = product.getAttribute("data-name");

      if (productName.includes(searchText)) {
        product.style.display = "block";
        visibleCount++;
      } else {
        product.style.display = "none";
      }
    });

    if (visibleCount === 0) {
      searchMessage.textContent = "No products matched your search.";
    } else {
      searchMessage.textContent = "";
    }
  });
}