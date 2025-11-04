let product_details = JSON.parse(localStorage.getItem("product_details")) ;
let product_image = document.getElementById("product_image").src = product_details.imgSource;
let product_name = document.getElementById("p_name").innerHTML = product_details.name;
let product_price = document.getElementById("p_price").innerHTML = `${product_details.price} ${product_details.currency}`;
let product_desc = document.getElementById("p_desc").innerHTML = product_details.description;
let p_quantity  = 1; 

let sel_quantity = document.getElementById("p_quantity");
sel_quantity.addEventListener("change",(e)=>{
  p_quantity = parseInt(e.target.value) ;
})

let isOpen = false;
let btns = document.querySelectorAll('#plus');
let btn = document.getElementById('plus');
btn.parentElement.lastElementChild
console.log(btns);
for(let ele of btns) {
  ele.addEventListener("click",function(){
    let more = this.parentElement.parentElement.lastElementChild;
    console.log(isOpen);
    if(!isOpen){
      more.style.height = "120px"
      this.tra
      isOpen = true
    }
    else {
      more.style.height = "0"
      isOpen = false
    }
  })
}

let add_to_cart_btn = document.getElementById("add-to-cart")
add_to_cart_btn.onclick = function () {
  addToCard(product_details.id,p_quantity)
}

let allProduct = document.getElementById('all-products');
let url = '../data.json';
let data = JSON.parse(localStorage.getItem("products")).slice(0,5)
const handleData = (data) => {
  allProduct.innerHTML = data.map( product => 
    `
    <div class="product-container">
      <img src="${product.imgSource}" alt="${product.name}" class="pro-img">
      <p class = "p-name">${product.name}</p>
      <div class="price-container">
        <p class="price">${product.price} ${product.currency}</p>
        <div class = "btns">
          <button onclick = "handleProductDetails(${product.id})" id="${product.id}">
            <i class="fa-solid fa-eye"></i>
          </button>
          <button onclick = "addToCard(${product.id},${p_quantity})" id="${product.id}">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
    `
  ).join('');
};
handleData(data)
