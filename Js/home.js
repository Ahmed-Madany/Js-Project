/* Set H1 content */

let headings = [
  'Studio Quality Audio',
  'Immersive Sound Experience',
  'Level Up With Powerful amp/DAC',
];
let heading = document.querySelector('.heading');

let index = 0;
let currentLetter = 0;
function setHeadingContent() {
  heading.innerHTML += headings[index][currentLetter];
  currentLetter += 1;
  if (currentLetter > headings[index].length) {
    index += 1;
    index = index == headings.length ? 0 : index;
    currentLetter = 0;
    heading.innerHTML = '';
  }
  setTimeout(setHeadingContent, 200);
}

setHeadingContent();
/* End  */

/* Set Image */
let imgIndex = 0;
function setImg() {
  let img = document.querySelector('.right img');
  imgIndex = imgIndex == 3 ? 0 : imgIndex;
  img.src = `../Images/hero-${imgIndex + 1}.webp`;
  imgIndex++;
  setTimeout(setImg, 2000);
}
setImg();
/* End */

let container = document.querySelector('.products-container .products');
let url = '../data.json';
function fetchData(url) {
  const xhr = new XMLHttpRequest();
  // if data is already fetched
  xhr.onreadystatechange = function () {
    if (xhr.readyState == 4 && xhr.status == 200) {
      const data = JSON.parse(xhr.responseText).slice(0, 4);
      displayData(data);
    } 
  };
  xhr.open('GET', url);
  xhr.send();
}

fetchData(url);

function displayData(data) {
  // let myData = JSON.parse(localStorage.getItem('products'));
  // myData = myData.length > 0 ? myData : data;
  let myCard = data.map((ele, i) => {
    return `
        <div class="card">
          <img src=${ele.imgSource} alt="" />
          <h4>${ele.name}</h4>
          <div>
            <span>${ele.price} ${ele.currency}</span>
            <div class= "btns">
              <button class="btn" onclick = "handleProductDetails(${ele.id})" id="${ele.id}">
                <i class="fa-solid fa-eye"></i>
              </button>
              <button onclick = "addToCard(${ele.id})" id="${ele.id}" class="btn plus">
                <i class="fa-solid fa-plus" id="icon"></i>
              </button>
            </div>
          </div>
        </div>
        `;
  });
  container.innerHTML += myCard.join('');
}

/* Add to card  */

// function addToCard(id) {
//   let addedProduct = products.find(e => id == e.id);
//   addedProduct.quantity? addedProduct.quantity += 1 : addedProduct.quantity = 1
//   console.log(addedProduct);
//   let myCardData = JSON.parse(localStorage.getItem('shopping_cart_data')) || [];
//   localStorage.setItem('shopping_cart_data', JSON.stringify([...myCardData, addedProduct]));
//   let span = document.querySelector('.myCart span');
//   span.innerHTML = myCardData.length + 1;
  
//   // let isFind = myCardData.find((ele) => ele.id == id);
//   // if (!isFind) {
//   //   alert('New Product added to cart successfully');
//   // } else {
//   //   myCardData = products.map(p => ({
//   //     ...p,
//   //     quantity: 1,
//   //     priceValue: parseFloat(p.price)
//   //   }));
//   //   alert('This product is already exist in cart');
//   // }
// }
