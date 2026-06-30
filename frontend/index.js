
document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get('token');

    if (tokenFromUrl) {
       
        localStorage.setItem('jwt-token', tokenFromUrl);
    
        window.history.replaceState({}, document.title, window.location.pathname);
        
        window.alert("Google Login Successful!");
    }
});







function processLogout() {

    
    const token = localStorage.getItem('jwt-token');

    if(!token){
        alert("You are not logined ")
        return;
    }
  
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    
    if (confirmLogout) {
       
        localStorage.removeItem('jwt-token'); 
        
       
        window.alert("You have been logged out successfully.");
        
        
        window.location.href = "login.html";
    }
}


async function addToCartFunction(id) {


    const token = localStorage.getItem('jwt-token');

    if(!token){
        alert("You must login in to add item to your cart")
        window.location.href = "login.html" ;
        return;
    }

    const response = await fetch(`http://localhost:8080/cart/add`, {
        method: "POST",
        body: JSON.stringify({
            product_id : id,
            quantity : 1

        }),
        headers: {
        "Content-Type": "application/json",
        'Authorization' : `Bearer ${token}`
        },
        
    });

    if(response.ok){
        window.alert("Product Added To Cart")
    }else{
         window.alert("We Cannot Proccess Your Request try again later")
        
    }

}




const mode = document.getElementById("nightmodebutton");



function nightModeEmojiChanger(){

    if(mode.textContent == "☀️"){
        mode.textContent = "🌙";
          document.body.style.backgroundColor = "black";
    }else{
        mode.textContent = "☀️";
        document.body.style.backgroundColor = "white";
    }
   
}

   

 const searchbox = document.getElementById("searchbox");
  searchbox.addEventListener("input",() => { 

    
   const searchValuee = searchbox.value;
   const searchResult = document.getElementById("searchResultBox");


   searchResult.innerHTML = "";
   
   if(searchValuee == ""){
    searchResult.visibility = "hidden";
   }


   fetch(`http://localhost:8080/products/search`, {
        method: "POST",
        body: JSON.stringify({
           searchValue : searchValuee

        }),
        headers: {
        "Content-Type": "application/json",
        },
        
    }).then(response => response.json()).
       then(value => {

        
         if(value.length == 0 || searchValuee == ""){
            searchResult.style.visibility = "hidden";
         }else{
            searchResult.style.visibility = "visible";
         }

        for(let i = 0;i<value.length;i++){
            const productsearchname = document.createElement("p");
            productsearchname.textContent = value[i].companyName;
            searchResult.appendChild(productsearchname);
        }
       });

       


    
       

  });


      

const productPrice = document.getElementById("productPrice");
const products = document.getElementById("products");




const disable = false;

fetch("http://localhost:8080/products")
.then(response => response.json())
.then(value => { 

    if(disable == false){
    for(let i = 0; i < value.length; i++){
        const div = document.createElement("div");
        const pCompanyName = document.createElement("p");
        const pProductName = document.createElement("p");
        const pStockInfo = document.createElement("p");
        const pProductPrice = document.createElement("p");
        const buttonAddToCart = document.createElement("button");
        const divImage = document.createElement("div");
        
        pProductName.textContent = value[i].productName;
        pCompanyName.textContent = value[i].companyName;
        
        
        pStockInfo.textContent = value[i].available === true ? "In stock" : "Out of stock";
        if (value[i].available === false) {
            pStockInfo.style.color = "red";
        }
        
        pProductPrice.textContent = "₹" + value[i].price;
        buttonAddToCart.textContent = "Add To Cart";
        divImage.style.backgroundImage = "url('" + value[i].productUrl + "')";
        
        div.classList.add("card");
        pCompanyName.classList.add("productCompany");
        pProductName.classList.add("productName");
        pProductPrice.classList.add("productPrice");
        pStockInfo.classList.add("stockInfo");
        buttonAddToCart.classList.add("addToCart");
        
        buttonAddToCart.id = value[i].id;
        buttonAddToCart.onclick = () => {
            if(value[i].available){
                addToCartFunction(value[i].id);
            } else {
                window.alert("Product Out Of stock");
            }
        };
        
        divImage.classList.add("image");
        
        div.appendChild(pCompanyName);
        div.appendChild(pProductName);
        div.appendChild(pProductPrice);
        div.appendChild(pStockInfo);
        div.appendChild(buttonAddToCart);
        div.appendChild(divImage);
        
        products.appendChild(div);
    }}
}).catch(error => {
    console.error("Error loading products:", error);

});

function searchProduct(){
    
  
   const searchValuee = searchbox.value;
    products.innerHTML = "";
   
   const button = document.createElement("button");
   button.style.zIndex = 9999;

fetch("http://localhost:8080/products/search", {
        method: "POST",
        body: JSON.stringify({
           searchValue : searchValuee

        }),
        headers: {
        "Content-Type": "application/json",
        },
        
    }).then(response => response.json())
.then(value => { 

    if(disable == false){
    for(let i = 0; i < value.length; i++){
        const div = document.createElement("div");
        const pCompanyName = document.createElement("p");
        const pProductName = document.createElement("p");
        const pStockInfo = document.createElement("p");
        const pProductPrice = document.createElement("p");
        const buttonAddToCart = document.createElement("button");
        const divImage = document.createElement("div");
        
        pProductName.textContent = value[i].productName;
        pCompanyName.textContent = value[i].companyName;
        
        
        pStockInfo.textContent = value[i].available === true ? "In stock" : "Out of stock";
        if (value[i].available === false) {
            pStockInfo.style.color = "red";
        }
        
        pProductPrice.textContent = "₹" + value[i].price;
        buttonAddToCart.textContent = "Add To Cart";
        divImage.style.backgroundImage = "url('" + value[i].productUrl + "')";
        
        div.classList.add("card");
        pCompanyName.classList.add("productCompany");
        pProductName.classList.add("productName");
        pProductPrice.classList.add("productPrice");
        pStockInfo.classList.add("stockInfo");
        buttonAddToCart.classList.add("addToCart");
        
        buttonAddToCart.id = value[i].id;
        buttonAddToCart.onclick = () => {
            if(value[i].available){
                addToCartFunction(value[i].id);
            } else {
                window.alert("Product Out Of stock");
            }
        };
        
        divImage.classList.add("image");
        
        div.appendChild(pCompanyName);
        div.appendChild(pProductName);
        div.appendChild(pProductPrice);
        div.appendChild(pStockInfo);
        div.appendChild(buttonAddToCart);
        div.appendChild(divImage);
        
        products.appendChild(div);
    }}
}).catch(error => {
    console.error("Error loading products:", error);

});
}

      
