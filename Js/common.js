let products = JSON.parse(localStorage.getItem("products")) || []
let isLogin = localStorage.getItem("isLogin");
function addToCard(productID,sel_quantity) {
  let myCardData = JSON.parse(localStorage.getItem('shopping_cart_data')) || [];
  let addedProduct = products.find(e => productID == e.id);
  const foundedProduct = myCardData.find(e => productID == e.id);
  if (foundedProduct) {
    foundedProduct.quantity += sel_quantity ? sel_quantity : 1;
  } else {
    addedProduct.quantity = sel_quantity ? sel_quantity : 1;
    myCardData.push(addedProduct);
  }  
  localStorage.setItem("shopping_cart_data", JSON.stringify(myCardData));
  alert("Product added successfully")
}

function handleProductDetails(id) {
  let product = products.find(e => id == e.id);
  localStorage.setItem("product_details",JSON.stringify(product))
  window.location.href = '../Pages/productDetails.html'
}

function handleSorting (type) {
  filtered_products = products.filter((e)=> e.category == type)
  localStorage.setItem("filteredProducts",JSON.stringify(filtered_products))
  window.location.href = '../Pages/products.html'
}

function logout() {
  localStorage.removeItem("user_data")
  localStorage.removeItem("isLogin")
  window.location.reload()
}

let login_popup = document.getElementById("login-popup");
let user_data = JSON.parse(localStorage.getItem("user_data"));
if(isLogin) {
  login_popup.innerHTML = 
  `
    <p>${user_data.fullname}</p>
    <button onclick = "logout()">Logout</button>
  `
}else{
  `
    <a href="./login.html"> Sign In </a>
    <a href="./Register.html"> Create Account</a>
  `
}
const navLinks = document.querySelectorAll(".navAnchor");

const currentPath = window.location.pathname.split("/").pop(); 
console.log(currentPath);

navLinks.forEach(link => {
  const anchorHref = link.getAttribute("href").split("/").pop();
  if (anchorHref === currentPath ) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});
