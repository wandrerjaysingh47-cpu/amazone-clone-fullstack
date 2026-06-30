function hello () {
    const token = localStorage.getItem('jwt-token');
    
    if (!token) {
        window.location.href = '/login.html';
    }
};
hello();



async function removeFromCartFunction(id) {

  const token = localStorage.getItem('jwt-token');

    if(!token){
        alert("You must login in perfrom this action")
        window.location.href = "login.html" ;
        return;
    }

    const response = await fetch(`http://localhost:8080/cart/delete/${id}`, {
        method: "DELETE",
         headers: {

        "Content-Type": "application/json",
         'Authorization' : `Bearer ${token}`
        },
        
    });



}


async function updateToCartFunction(id) {


    const token = localStorage.getItem('jwt-token');

    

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
        
    }else{
         window.alert("We Cannot Proccess Your Request try again later")
        
    }

}

const popup = document.getElementById("myPopup");
const totalMoney = document.getElementById("totalMoney")
function checkout(){
  totalMoney.textContent = total.textContent;
  popup.showModal();
}

function closePopup(){
    popup.close();
}
function placeOrder(){


  removeFromCartFunction();

    popup.innerHTML="";
   const confirmationTick =  document.createElement("p");
   const Orderplaced = document.createElement("p");
   const backButton = document.createElement("button");


   confirmationTick.textContent = "✔️";
   Orderplaced.textContent = "Order placed";
   backButton.textContent = "Back to home";
   
   backButton.onclick = () => {window.location.href = "index.html"};

   popup.appendChild(confirmationTick);
   popup.appendChild(Orderplaced);
   popup.appendChild(backButton);  

   

}



const total = document.createElement("p");
const checkoutButton = document.createElement("button");
const container = document.getElementById("container");
const subtotal = document.createElement("p");

let quantityIndex = 0;
let totalPrice = 0;
let cartQuantityy = 1;
const token = localStorage.getItem('jwt-token');

fetch(`http://localhost:8080/cart`, {
        method: "GET",
         headers: {

        "Content-Type": "application/json",
         'Authorization' : `Bearer ${token}`
        },
        
    }
)
.then(response => response.json())
.then(value => {

       for(let i = 0;i<value.length;i++){
             
          const cartCard = document.createElement("div")
          const cartProductName = document.createElement("p");
          const cartProductPrice = document.createElement("p");
          const cartImage = document.createElement("div");
          const cartProductCompany = document.createElement("p");
          const removeButton = document.createElement("button");
          const quantityCounter = document.createElement("p");
          const quantityPlusButton = document.createElement("p");
          
          
          cartProductName.textContent = value[i].product.productName;
          cartProductPrice.textContent = value[i].product.price * value[i].quantity;
          cartImage.style.backgroundImage = "url('" + value[i].product.productUrl + "')";
          totalPrice += value[i].product.price * value[i].quantity;
          cartProductCompany.textContent = value[i].product.companyName;
          removeButton.textContent = "Remove from cart";
          quantityCounter.textContent = value[i].quantity;
          quantityPlusButton.textContent = "+";

          cartCard.classList.add("cartCard");
          cartProductName.classList.add("cartProductName");
          cartProductPrice.classList.add("cartProductPrice");
          cartImage.classList.add("cartImage");
          cartProductCompany.classList.add("cartCompanyName");
         removeButton.classList.add("removeCartButton");
         quantityCounter.classList.add("cartQuantityCounter");
         quantityPlusButton.classList.add("quantityPlusButton");

         removeButton.id = value[i].id;
         removeButton.onclick = () => {removeFromCartFunction(value[i].id);window.location.reload()};
         quantityPlusButton.onclick = () => {updateToCartFunction(value[i].product.id);window.location.reload()};

         

          cartCard.appendChild(cartProductName);
          cartCard.appendChild(cartProductPrice);
          cartCard.appendChild(cartImage);
          cartCard.appendChild(cartProductCompany);
          cartCard.appendChild(removeButton);
          cartCard.appendChild(quantityCounter);
          cartCard.appendChild(quantityPlusButton);

          
       container.appendChild(cartCard);

       }

       
       total.textContent = "Subtotal " + "₹" + totalPrice ;
       total.classList.add("cartTotal");
       container.appendChild(total);
       
       checkoutButton.textContent = "Procced to checkout";
       checkoutButton.classList.add("checkoutButton");
       container.appendChild(checkoutButton);
       checkoutButton.onclick = () => checkout();

       subtotal.textContent = total.textContent;
       subtotal.classList.add("subTotal");
       container.appendChild(subtotal);


console.log(value);
});

