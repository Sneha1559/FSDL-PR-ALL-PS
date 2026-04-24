const products = [
  { name: "Laptop", category: "electronics", image: "https://via.placeholder.com/200" },
  { name: "T-Shirt", category: "clothing", image: "https://via.placeholder.com/200" },
  { name: "Shoes", category: "shoes", image: "https://via.placeholder.com/200" },
  { name: "Mobile", category: "electronics", image: "https://via.placeholder.com/200" },
  { name: "Jeans", category: "clothing", image: "https://via.placeholder.com/200" },
  { name: "Sneakers", category: "shoes", image: "https://via.placeholder.com/200" }
];

const container = document.getElementById("productContainer");

// Display Products
function displayProducts(items) {
  container.innerHTML = "";

  items.forEach(product => {
    container.innerHTML += `
      <div class="card">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
      </div>
    `;
  });
}

// Filter Function
function filterProducts(category) {
  if (category === "all") {
    displayProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    displayProducts(filtered);
  }
}

// Initial Load
displayProducts(products);