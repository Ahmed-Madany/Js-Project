// // document.getElementById("searchInput").addEventListener("keyup", function() {
// //   let filter = this.value.toLowerCase();
// //   let dropdown = document.getElementById("myDropdown");
// //   let options = dropdown.options;

// //   for (let i = 0; i < options.length; i++) {
// //     let text = options[i].text.toLowerCase();
// //     if (text.includes(filter)) {
// //       options[i].style.display = "";
// //     } else {
// //       options[i].style.display = "none";
// //     }
// //   }
// // });
// // const cartCountEl = document.getElementById('cart-count');
// //     const toast = document.getElementById('toast');
// //     let cartCount = 0;

// //     function showToast(text){
// //       toast.textContent = text;
// //       toast.classList.add('show');
// //       clearTimeout(window._toastTimer);
// //       window._toastTimer = setTimeout(()=> toast.classList.remove('show'), 1400);
// //     }

// //     document.querySelectorAll('.add-btn').forEach(btn => {
// //       btn.addEventListener('click', (e) => {
// //         const card = e.target.closest('.card');
// //         const title = card.dataset.title;
// //         const price = card.dataset.price;
// //         cartCount++;
// //         cartCountEl.textContent = cartCount;
// //         showToast(`${title} — added ($${parseFloat(price).toFixed(2)})`);
// //       });
// //     });

    
// // let count = 0;
// // document.querySelectorAll(".add-to-cart").forEach(btn => {
// //   btn.addEventListener("click", () => {
// //     count++;
// //     document.getElementById("cart-count").textContent = count;
// //   });
// // });
// // let products = document.getElementsByClassName("card")
// // let db_products = JSON.parse(localStorage.getItem("db_products"))
// // let xhr = new XMLHttpRequest;
// // xhr.open("Get" , "../data.json");
// // xhr.onreadystatechange = ()=> {
// //   if(xhr.readyState == 4 && xhr.status == 200){
// //     let response = JSON.parse(xhr.responseText)
// //     localStorage.setItem("db_products", xhr.responseText)
// //     handleData(response);
// //   }
// // }
// // xhr.send();
// // const handleData = (data) =>{
// //   products.innerHTML = data.map(product =>
// //     `<div class="card">
// //       <div class="image">
// //         <span class="badge">15% OFF</span>
// //         <img src="${product.imgSource}" alt ="${product.name}">
// //       </div>
// //       <div class="info">
// //         <div><span class="price">${product.price} ${product.currency}</span></div>
// //         <br>
// //         <button id=${product.id}>Add to cart</button>
// //       </div>`
// //   ).join('');
// // };
// let productsContainer = document.getElementById("products");
// let db =JSON.parse(localStorage.getItem("p"))
// let xhr = new XMLHttpRequest();
// xhr.open("GET", "../data.json");
// xhr.onreadystatechange = () => {
//   if (xhr.readyState === 4 && xhr.status === 200) {
//     let response = JSON.parse(xhr.responseText);
//     localStorage.setItem('db', xhr.responseText);
//     handleData(response);
//   }
// };
// xhr.send();

// const handleData = (data) => {
//   productsContainer.innerHTML = data.map(product =>
//     `<div class="card">
//       <div class="image">
//         <img src="${product.imgSource}" alt ="${product.name}">
//         <p>${product.name}</p>
//       </div>
//       <div class="info">
//         <div><span class="price">${product.price}</span></div>
//         <br>
//         <button id="${product.id}">Add to cart</button>
//       </div>
//     </div>`
//   ).join('');
// };
// let xhr1 = new XMLHttpRequest();
// xhr1.open("GET", "../data.json");
// xhr1.onreadystatechange = function () {
//     if (xhr1.readyState == 4 && xhr1.status == 200) {
//         let response = JSON.parse(xhr1.responseText);
//         let dropdown = document.getElementById("productDropdown");

//         response.data.forEach(product => {
//             let option = document.createElement("option");
//             option.value = product.id;
//             option.textContent = `${product.first_name} ${product.last_name}`;
//             dropdown.appendChild(option);
//         });
//         let output = "";
//         response.data.forEach(product => {
//             output += `
//             <div class="card">
//                   <div class="image">
//                     <img src="${product.imgSource}" alt ="${product.name}">
//                     <p>${product.name}</p>
//                   </div>
//                   <div class="info">
//                     <div><span class="price">${product.price}</span></div>
//                     <br>
//                     <button id="${product.id}">Add to cart</button>
//                   </div>
//               </div>`
//         });
//         document.getElementById('allProducts').innerHTML = output;
//     }
// }
// const productsContainer = document.getElementById("products");
// // const searchInput = document.getElementById("searchInput");
// // const dropdownList = document.getElementById("dropdownList");
// const categorySelect = document.getElementById("categorySelect");
// let allProducts = [];
// const xhr = new XMLHttpRequest();
// xhr.open("GET", "../data (1).json");
// xhr.onreadystatechange = () => {
//   if (xhr.readyState === 4 && xhr.status === 200) {
//     allProducts = JSON.parse(xhr.responseText);

//     localStorage.setItem("productsDB", JSON.stringify(allProducts));

//     // renderProducts(allProducts);

//     // updateDropdown(allProducts);
//   }
// };
// xhr.send();
//  let categories = [];
//     allProducts.forEach(product => {
//       if (!categories.includes(product.category)) {
//         categories.push(product.category);
//       }
//     });

//     categories.forEach(cat => {
//       let option = document.createElement("option");
//       option.value = cat;
//       option.textContent = cat;
//       categorySelect.appendChild(option);
//     });
//     renderProducts(allProducts);
// xhr.send();
// function renderProducts(data) {
//   productsContainer.innerHTML = data.map(product => `
//     <div class="card">
//       <div class="image">
//         <img src="${product.imgSource}" alt="${product.name}">
//         <p>${product.name}</p>
//       </div>
//       <div class="info">
//         <div><span class="price">${product.price} ${product.currency}</span></div>
//         <br>
//         <button id="${product.id}" class="add-btn">Add to cart</button>
//       </div>
//     </div>
//   `).join('');
// }

// function updateDropdown(data) {
//   dropdownList.innerHTML = "";
//   if (data.length === 0) {
//     dropdownList.innerHTML = `<div>No products found</div>`;
//     return;
//   }
//   data.forEach(product => {
//     const item = document.createElement("div");
//     item.textContent = product.name;
//     item.onclick = () => {
//       searchInput.value = product.name;
//       dropdownList.style.display = "none";
      
//       const found = allProducts.filter(p => p.name === product.name);
//       if (found.length > 0) {
//         renderProducts([found[0]]);
//       }
//     };
//     dropdownList.appendChild(item);
//   });
// }

// searchInput.addEventListener("input", () => {
//   const filter = searchInput.value.toLowerCase();
//   const filtered = allProducts.filter(p => p.name.toLowerCase().includes(filter));
//   updateDropdown(filtered);
//   dropdownList.style.display = "block";
// });
// document.addEventListener("click", (e) => {
//   if (!e.target.closest(".dropdown") && e.target !== searchInput) {
//     dropdownList.style.display = "none";
//     renderProducts(allProducts);
//   }
// });

// searchInput.addEventListener("focus", () => {
//   updateDropdown(allProducts);
//   dropdownList.style.display = "block";
// });

// document.addEventListener("click", (e) => {
//   if (!e.target.closest(".dropdown")) {
//     dropdownList.style.display = "none";
//   }
// });

let productsContainer = document.getElementById("products");
let categorySelect = document.getElementById("categorySelect");
// let allProducts =  [];

// let xhr = new XMLHttpRequest();
// xhr.open("GET", "../data.json");
// xhr.onreadystatechange = () => {
//   if (xhr.readyState === 4 && xhr.status === 200) {
//     allProducts = JSON.parse(xhr.responseText);
//     localStorage.setItem("products", JSON.stringify(allProducts));
//     updateCategories(allProducts);
//     renderProducts(allProducts);
//   }
// };
// xhr.send();


let filteredProducts = JSON.parse(localStorage.getItem("filteredProducts"));
if (filteredProducts && filteredProducts.length > 0) {
  renderProducts(filteredProducts);
  localStorage.removeItem("filteredProducts");
} else {
  let xhr = new XMLHttpRequest();
  xhr.open("GET", "../data.json");
  xhr.onreadystatechange = () => {
    if (xhr.readyState === 4 && xhr.status === 200) {
      allProducts = JSON.parse(xhr.responseText);
      localStorage.setItem("products", JSON.stringify(allProducts));
      updateCategories(allProducts);
      renderProducts(allProducts);
    }
  };
  xhr.send();
}


function updateCategories(data) {
  categorySelect.innerHTML = ""; 

  let allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "All";
  categorySelect.appendChild(allOption);

  let categories = [];
  data.forEach(product => {
    if (!categories.includes(product.category)) {
      categories.push(product.category);
    }
  });

  categories.forEach(cat => {
    let option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });
}

categorySelect.addEventListener("change", () => {
  let selectedCategory = categorySelect.value;
  if (selectedCategory === "all") {
    renderProducts(allProducts);
  } else {
    let filtered = allProducts.filter(p => p.category === selectedCategory);
    renderProducts(filtered);
  }
});

function renderProducts(data) {
  productsContainer.innerHTML = data.map(product => `
    <div class="card">
      <div class="image">
        <img src="${product.imgSource}" alt="${product.name}">
        <p>${product.name}</p>
      </div>
      <div class="info">
        <div><span class="price">${product.price} ${product.currency}</span></div>
        <div class= "btns">
          <button class="btn" onclick = "handleProductDetails(${product.id})" id="${product.id}">
            <i class="fa-solid fa-eye"></i>
          </button>
          <button onclick = "addToCard(${product.id})" id="${product.id}" class="btn plus">
            <i class="fa-solid fa-plus" id="icon"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// function addToCard(productID) {
//   let myCardData = JSON.parse(localStorage.getItem('shopping_cart_data')) || [];
//   let addedProduct = allProducts.find(e => productID == e.id);
//   console.log(addedProduct);
//   if(myCardData.find(e=>productID == e.id)){
//     myCardData.map(pro => ({
//       ...pro,
//       quantity:pro.quantity+=1
//     }))
//     localStorage.setItem("shopping_cart_data",JSON.stringify(myCardData))
//   }
//   else{
//     addedProduct.quantity = 1
//     localStorage.setItem("shopping_cart_data",JSON.stringify([...myCardData, addedProduct]))
//   }
// }

// function handleProductDetails(id) {
//   let product = allProducts.find(e => id == e.id);
//   localStorage.setItem("product_details",JSON.stringify(product))
// }


