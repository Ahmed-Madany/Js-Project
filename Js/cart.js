    const STORAGE_KEY = "shopping_cart_data";
    const deliveryCost = 20;
    let cartData = [];
    function saveCart() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartData));
    }
    function loadProducts() {
      const savedCart = localStorage.getItem(STORAGE_KEY);
      if (savedCart) {
        cartData = JSON.parse(savedCart);
        renderCart();
        updateSummary();
        return;
      }
    }
    function renderCart() {
      const tbody = document.getElementById("cart-body");
      tbody.innerHTML = "";
      cartData.forEach((item, index) => {
        console.log(item);
        
        const row = document.createElement("tr");
        row.innerHTML = `
          <td class="product-info">
            <img src="${item.imgSource}" alt="${item.name}" />
            <div>
              <strong>${item.name}</strong><br>
            </div>
          </td>
          <td>${item.category}</td>
          <td class="quantity">
            <button onclick="changeQty(${index}, -1)">-</button>
            <span id="qty-${index}">${item.quantity}</span>
            <button onclick="changeQty(${index}, 1)">+</button>
          </td>
          <td id="price-${index}">
            ${(item.price * item.quantity).toFixed(2)} EGP
            <br><button class="remove-btn" onclick="removeItem(${index})">Remove</button>
          </td>
        `;
        tbody.appendChild(row);
      });
    }
    function changeQty(index, delta) {
      let item = cartData[index];
      item.quantity += delta;
      if (item.quantity < 1) item.quantity = 1;
      document.getElementById(`qty-${index}`).textContent = item.quantity;
      document.getElementById(`price-${index}`).innerHTML = `
        ${(item.price * item.quantity).toFixed(2)} EGP
        <br><button class="remove-btn" onclick="removeItem(${index})">Remove</button>
      `;
      updateSummary();
      saveCart();
    }
    function removeItem(index) {
      if (confirm("Are you sure you want to remove this item?")) {
        cartData.splice(index, 1);
        renderCart();
        updateSummary();
        saveCart();
      }
    }
    function updateSummary() {
      let subtotal = 0; 
      cartData.forEach(item => {
        subtotal += item.price * item.quantity;
      });
      document.getElementById("cart-summary").innerHTML = `
        <div>
          <p><strong>Discount:</strong> 0.00 EGP</p>
          <p><strong>Delivery:</strong> ${deliveryCost.toFixed(2)} EGP</p>
        </div>
        <div>
          <p><strong>Subtotal:</strong> ${subtotal.toFixed(2)} EGP</p>
          <p><strong>Total:</strong> ${(subtotal + deliveryCost).toFixed(2)} EGP</p>
        </div>
      `;
    }
    loadProducts();
