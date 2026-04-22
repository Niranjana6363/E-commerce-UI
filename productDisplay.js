// var productHeading = document.getElementById("heading");
// productHeading.innerHTML = "<h1>PRODUCT LIST</h1>";

  async function getProducts() {
    const response = await fetch("https://fakestoreapi.com/products");
    console.log("Response:",response)
    const products = await response.json();
    console.log("Products:",products)
    var productCardList=document.getElementById("productCardContainer")
var productCards=" "

for(var p of products){

    productCards= productCards+ `

    <div class="productCard">
            <div class="productImage">
            <img src="${p.image}" alt="product" width="150px"></div>
            <div class="productInfo">
                <div class="title">${p.title}</div>
                <div class="productPrice">${p.price}</div>
            </div>
            </div>
            `
            
  }
  productCardList.innerHTML=productCards;
}

getProducts();

