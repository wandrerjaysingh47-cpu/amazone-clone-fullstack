


  





async function loginButton(){

    const username = document.getElementById("usernameBox").value;
    const password = document.getElementById("passwordBox").value;


    const token = localStorage.getItem('jwt-token');

    if(token){
        alert("You are login already")
        return;
    }

    const response = await fetch(`http://localhost:8080/login`, {
        method: "POST",
        body: JSON.stringify({
            username : username,
            password : password

        }),
        headers: {
        "Content-Type": "application/json"
        },
        
    });

    if(response.ok){
      
        const generatedToken = await response.text();
        localStorage.setItem('jwt-token',generatedToken);
        window.alert("Login Succesful")
        window.location.href = "index.html";
    }else{
         window.alert("Failed To Login")
        
    }

}

const createAccount = document.getElementById("createAccountText");
createAccount.onclick = () => {window.location.href = "register.html"};

async function registerloginButton(){

    const username = document.getElementById("registerusernameBox").value;
    const password = document.getElementById("registerpasswordBox").value;


    const token = localStorage.getItem('jwt-token');

    if(token){
        alert("You are login already")
        return;
    }

    const response = await fetch(`http://localhost:8080/register`, {
        method: "POST",
        body: JSON.stringify({
            username : username,
            password : password

        }),
        headers: {
        "Content-Type": "application/json"
        },
        
    });

    if(response.ok){
         if(username == "jay"){
            const admin = document.getElementById("adminPageLandingButtonContainer");
            admin.style.visibility = "visible";
        }
        window.alert("Sign up success Please Login")
        window.location.href = "login.html";
       
    }else{
         window.alert("Failed To Signup")
        
    }

}
