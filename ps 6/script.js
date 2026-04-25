// JSON Data
const products = [
    {
        name: "Laptop",
        price: "₹50,000",
        image: "laptop.jpg"
    },
    {
        name: "Mobile",
        price: "₹20,000",
        image: "mobile.jpg"
    },
    {
        name: "Headphones",
        price: "₹2,000",
        image: "headphone.jpg"
    },
    {
        name: "Smartwatch",
        price: "₹5,000",
        image: "smartwatch.jpg"
    }
];

// Select container
const container = document.getElementById("product-container");

// Loop through JSON
products.forEach(product => {

    // Create card
    const card = document.createElement("div");
    card.classList.add("card");

    // Add content
    card.innerHTML = `
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>${product.price}</p>
        <button onclick="buyNow('${product.name}')">Buy Now</button>
    `;

    // Append to container
    container.appendChild(card);
});

// Buy Now function
function buyNow(productName) {
    alert(productName + " purchased!");
}