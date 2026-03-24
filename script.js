let products = [];
let filteredProducts = [];

async function loadProducts() {
  const res = await fetch("products.json");
  products = await res.json();
  filteredProducts = [...products];
  displayProducts(filteredProducts);
}

function displayProducts(items) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  items.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <div class="card-content">
          <h3>${p.name}</h3>
          <p class="price">₹${p.price}</p>
          <p>⭐ ${p.rating}</p>
          <button onclick="addToCart()">Add to Cart</button>
        </div>
      </div>
    `;
  });
}

function addToCart() {
  alert("Added to cart!");
}

/* CATEGORY FILTER */
document.getElementById("categoryFilter")
.addEventListener("change", e => {

  const value = e.target.value;

  filteredProducts =
    value === "all"
      ? [...products]
      : products.filter(p => p.category === value);

  displayProducts(filteredProducts);
});

/* SEARCH */
document.getElementById("search")
.addEventListener("input", e => {

  const text = e.target.value.toLowerCase();

  filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(text)
  );

  displayProducts(filteredProducts);
});

/* SORTING */
document.getElementById("sortOption")
.addEventListener("change", e => {

  const value = e.target.value;

  if (value === "priceLow")
    filteredProducts.sort((a,b)=>a.price-b.price);

  if (value === "priceHigh")
    filteredProducts.sort((a,b)=>b.price-a.price);

  if (value === "rating")
    filteredProducts.sort((a,b)=>b.rating-a.rating);

  displayProducts(filteredProducts);
});

loadProducts();