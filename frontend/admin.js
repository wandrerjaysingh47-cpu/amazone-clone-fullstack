async function addProduct() {
    const token = localStorage.getItem('jwt-token');

    const product = {
        productName: document.getElementById("name").value,
        companyName: document.getElementById("company").value,
        price: parseFloat(document.getElementById("price").value),
        quantity: parseInt(document.getElementById("quantity").value),
        image: document.getElementById("image").value,
        available: document.getElementById("available").checked,
        productUrl : document.getElementById("link").value

    };

    const response = await fetch("http://localhost:8080/add", {
        
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            'Authorization' : `Bearer ${token}`
        },
        body: JSON.stringify(product)
    });

    if(response.ok){
        document.getElementById("result").textContent =
            "Product Added Successfully";
    }
    else{
        document.getElementById("result").textContent =
            "Failed To Add Product";
    }
}

async function removeProduct() {

    const token = localStorage.getItem('jwt-token');


    const response = await fetch(`http://localhost:8080/delete/3`, {
        method: "DELETE",
        headers: {
        "Content-Type": "application/json",
        'Authorization' : `Bearer ${token}`
        },
        
    });


    if(response.ok){
        window.alert("Product Deleted")
    }else{
        window.alert("We Cannot Proccess Your Request try again later");

        
    }

}