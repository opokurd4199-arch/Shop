const product = [
  { id: 1, name: "Laptop", price: 999.99, image: "images/laptop.jpg" },
  { id: 2, name: "Smartphone", price: 499.99, image: "images/smartphone.jpg" },
  { id: 3, name: "Tablet", price: 299.99, image: "images/tablet.jpg" },
];
// Array to hold product data
const cart = []; // Array to hold cart items

function renderProducts() {
  const productContainer = document.getElementById("product");
  productContainer.innerHTML = "";
  product.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";
    productCard.innerHTML = `
            <img src="${product.image}" alt="${
      product.name
    }" class="product-image"/>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <button class="add-to-cart-btn" data-id="${
              product.id
            }">Add to Cart</button>
        `;
    productContainer.appendChild(productCard);
  });
}
renderProducts();
