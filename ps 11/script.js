let products = {
  A: { price: 100, qty: 1 },
  B: { price: 200, qty: 1 }
};

function changeQty(product, change) {
  let item = products[product];

  item.qty += change;

  // Prevent negative quantity
  if (item.qty < 1) item.qty = 1;

  // Update UI
  document.getElementById("qty-" + product).innerText = item.qty;

  updateTotal();
}

function updateTotal() {
  let total = 0;

  for (let key in products) {
    total += products[key].price * products[key].qty;
  }

  document.getElementById("total").innerText = total;
}