const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", () => navMenu.classList.toggle("open"));
document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});
let cartCount = 0;
document.querySelectorAll(".add-cart").forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    document.getElementById("cartCount").textContent = cartCount;
    button.textContent = "✓ Added";
    setTimeout(() => button.textContent = "🛒 Add to Cart", 1000);
  });
});
document.querySelectorAll(".heart").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("liked");
    button.textContent = button.classList.contains("liked") ? "♥" : "♡";
    button.style.color = button.classList.contains("liked") ? "#d82d68" : "#21131a";
  });
});
document.getElementById("subscribeForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("subscribeMessage").textContent = "Thank you for subscribing!";
  event.target.reset();
});
document.getElementById("year").textContent = new Date().getFullYear();
